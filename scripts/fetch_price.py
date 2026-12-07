"""
공식 제품 페이지에서 가격을 읽어 assets/price.json 에 저장합니다.
GitHub Actions(.github/workflows/pages.yml)가 배포 직전에 매일 실행합니다.

- 페이지의 구조화 데이터(JSON-LD)나 원화 표기(₩ 0,000,000)에서 가격을 찾습니다.
- 읽기에 실패하면(차단·구조 변경 등) 기존 price.json 은 그대로 두고, 마지막 시도 결과만 기록합니다.
  → 사이트에는 직전에 성공한 가격(있다면)과 확인 날짜가 계속 표시됩니다.
"""
import json, re, sys, urllib.request, datetime, pathlib

URL = "https://kr.louisvuitton.com/kor-kr/products/mini-pochette-accessoires-monogram-001025/M58009"
OUT = pathlib.Path(__file__).resolve().parent.parent / "assets" / "price.json"


def find_price(html):
    # 1) JSON-LD offers.price
    for block in re.findall(r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>', html, re.S):
        try:
            data = json.loads(block)
        except ValueError:
            continue
        stack = [data]
        while stack:
            d = stack.pop()
            if isinstance(d, list):
                stack.extend(d)
            elif isinstance(d, dict):
                offers = d.get("offers")
                if offers:
                    for o in offers if isinstance(offers, list) else [offers]:
                        if isinstance(o, dict) and o.get("price") not in (None, ""):
                            return int(float(str(o["price"]).replace(",", "")))
                stack.extend(d.values())
    # 2) 메타 태그
    m = re.search(r'(?:product:price:amount|og:price:amount)"\s+content="([\d.,]+)"', html)
    if m:
        return int(float(m.group(1).replace(",", "")))
    # 3) 화면 표기 ₩ 1,234,000
    m = re.search(r'₩\s?([\d]{1,3}(?:,\d{3})+)', html)
    if m:
        return int(m.group(1).replace(",", ""))
    return None


def main():
    now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime("%Y-%m-%d %H:%M KST")
    current = {}
    if OUT.exists():
        try:
            current = json.loads(OUT.read_text(encoding="utf-8"))
        except ValueError:
            current = {}

    try:
        req = urllib.request.Request(URL, headers={"User-Agent": "P-board price check (GitHub Actions)", "Accept-Language": "ko-KR"})
        with urllib.request.urlopen(req, timeout=30) as r:
            html = r.read().decode("utf-8", "replace")
        price = find_price(html)
        status = "ok" if price else "not-found"
    except Exception as e:  # 403 차단, 타임아웃 등
        price, status = None, f"error: {e}"

    result = dict(current, source=URL, last_attempt=now, last_status=status)
    if price:
        result.update(price=price, currency="KRW", display=f"₩{price:,}", checked_at=now)
    OUT.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"[price] {status} -> {result.get('display', '가격 없음')}")


if __name__ == "__main__":
    sys.exit(main())
