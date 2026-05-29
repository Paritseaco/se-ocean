# SE Ocean — Admin Operations Setup

> สำหรับ founder/admin (Parit) — วิธีตั้งค่า EmDash admin login, notifications, และ access to bookings + payment slips
> หากอะไรพังในอนาคต ให้กลับมาอ่านไฟล์นี้ก่อน

---

## 1. EmDash admin login (ปัจจุบัน: ไม่ทำงานผ่าน GitHub)

### Root cause

EmDash CMS ใช้ `@emdash-cms/auth` รองรับ OAuth 2 ตัว: **GitHub** กับ **Google**
ต้องการ secrets ตามนี้:

```
EMDASH_AUTH_SECRET                  # random ≥32 char string
EMDASH_<PROVIDER>_CLIENT_ID
EMDASH_<PROVIDER>_CLIENT_SECRET
```

ถ้า login GitHub ใช้งานไม่ได้ มักเป็นเพราะ:

1. OAuth app ไม่ได้สร้าง / secrets ไม่ได้ set
2. Callback URL บน GitHub ไม่ตรง — ต้องเป็น
   `https://seocean.co.th/_emdash/auth/github/callback`
3. Account ที่ใช้ login ไม่อยู่ใน allowlist (ถ้ามีตั้งไว้)

### Option A (แนะนำ) — เปลี่ยนเป็น Google OAuth

ใช้ Gmail ส่วนตัวง่ายกว่าและ stable กว่าสำหรับ admin คนเดียว

```bash
# 1. ไปที่ console.cloud.google.com
#    → APIs & Services → Credentials → Create OAuth client ID
#    Application type: Web application
#    Authorized redirect URIs: https://seocean.co.th/_emdash/auth/google/callback
#    บันทึก client ID + client secret

# 2. Set secrets ใน Cloudflare Workers
wrangler secret put EMDASH_AUTH_SECRET            # paste random 32+ char
wrangler secret put EMDASH_GOOGLE_CLIENT_ID       # paste from Google Console
wrangler secret put EMDASH_GOOGLE_CLIENT_SECRET   # paste from Google Console

# 3. Deploy
wrangler deploy

# 4. ลองเข้า https://seocean.co.th/_emdash/admin → ควรเห็น Google login
```

### Option B — แก้ GitHub OAuth ที่มีอยู่

```bash
# 1. github.com/settings/developers → OAuth Apps → เปิด app ของ SE Ocean
#    Homepage URL: https://seocean.co.th
#    Authorization callback URL: https://seocean.co.th/_emdash/auth/github/callback
#    บันทึก client ID และ generate new client secret

# 2. Set secrets
wrangler secret put EMDASH_AUTH_SECRET
wrangler secret put EMDASH_GITHUB_CLIENT_ID
wrangler secret put EMDASH_GITHUB_CLIENT_SECRET

# 3. Deploy
wrangler deploy
```

### ดูว่า secrets ติดตั้งครบไหม

```bash
wrangler secret list
# ควรเห็น (อย่างน้อย):
# - EMDASH_AUTH_SECRET
# - EMDASH_<PROVIDER>_CLIENT_ID
# - EMDASH_<PROVIDER>_CLIENT_SECRET
# - TELEGRAM_BOT_TOKEN
# - TELEGRAM_CHAT_ID
```

---

## 2. Booking notifications

### Telegram (ปัจจุบัน, ฟรี)

ใช้ bot เดิม — secrets ที่ติดตั้งแล้ว: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`

- เมื่อมี booking ใหม่ (`/api/booking/create`): bot จะส่งสรุป (ref, service, slot, customer)
- เมื่อมี slip upload (`/api/slip-upload`): bot จะส่งรูป slip ทันที พร้อม caption (ref + customer info)
- **คุณค้นหาในประวัติแชทได้** — pin bot's chat ไว้ ค้นด้วย ref เพื่อหา booking ใด ๆ ย้อนหลัง

หาก bot ไม่ทำงาน:
```bash
# ดู secrets
wrangler secret list

# ทดสอบ bot manual
curl -X POST "https://api.telegram.org/bot<TOKEN>/sendMessage" \
  -H "Content-Type: application/json" \
  -d '{"chat_id":"<CHAT_ID>","text":"test"}'
```

### Email ลูกค้า (MailChannels, ฟรี, ไม่มี API key)

ใช้ผ่าน Cloudflare Workers native — ไม่ต้อง signup, ไม่ต้องเก็บ API key

**ต้องเพิ่ม SPF record ครั้งเดียว:**

```
Type:  TXT
Name:  @  (หรือ seocean.co.th)
Value: v=spf1 include:relay.mailchannels.net ~all
TTL:   Auto
```

ตั้งใน Cloudflare → DNS → Records → Add record

หลังจากนั้น `/api/booking/create` จะส่งเมล receipt ให้ลูกค้าอัตโนมัติ
และเมื่อ admin confirm booking ใน /_emdash/admin จะมีปุ่ม "Send meeting link" ที่ส่ง email พร้อม link

---

## 3. Payment slip storage (R2 — ฟรี, sustainable)

### Bucket info
- **Binding**: `MEDIA`
- **Bucket name**: `se-ocean-media`
- **Path pattern**: `slips/<yyyy>/<mm>/<ref>.<ext>`
  ตัวอย่าง: `slips/2026/05/slip_lx9b2k_a4r3p.jpg`

### Cost reality (May 2026 pricing)
- 10 GB free / month → ~5,000–50,000 slips → ปีกว่า ๆ
- Egress: ฟรี (R2 ไม่คิด egress unlike S3)
- Class A ops (writes): 1M ฟรี / เดือน — overkill สำหรับ traffic ของเรา

### 3 วิธี access slip

#### 1. Telegram (ง่ายสุด — ทำได้ทันที)
Bot ส่งรูปมาในแชทพร้อม caption ที่มี ref + ข้อมูลลูกค้า
**Pin bot's chat** + ค้นหาด้วย ref

#### 2. Cloudflare R2 dashboard (browser)
- ไปที่ dash.cloudflare.com → R2 → `se-ocean-media`
- เปิด folder `slips/<year>/<month>/`
- คลิกไฟล์ → preview / download

#### 3. EmDash admin (เมื่อ login ทำงาน)
- เข้า `/_emdash/admin` → collection "Bookings"
- ทุก record มี field `slip_url` link ไปที่ R2

### ดู / generate signed URL (สำหรับเปิดในเบราว์เซอร์)
```bash
# List slips ของเดือนนี้
wrangler r2 object list se-ocean-media --prefix "slips/2026/05/"

# Get a slip
wrangler r2 object get se-ocean-media slips/2026/05/<ref>.jpg --file local.jpg
```

---

## 4. ดู bookings ทั้งหมด

### เมื่อ EmDash admin ใช้ได้
- `/_emdash/admin` → Bookings → จะเห็น list มี status filter, search by ref
- กด record ใด ๆ จะเห็น customer details, slot, slip_url
- กดปุ่ม "Mark confirmed" → status เปลี่ยน + (อนาคต) ส่ง meeting link email อัตโนมัติ

### เมื่อ admin ใช้ไม่ได้ — query D1 ตรง ๆ
```bash
# Bookings ที่รอ confirm
wrangler d1 execute se-ocean-site --command \
  "SELECT ref, service_name, customer_name, slot_start_utc, status FROM bookings WHERE status='payment_submitted' ORDER BY created_at DESC LIMIT 20;"

# Today's bookings (Bangkok 13:00–22:00 = 06:00–15:00 UTC)
wrangler d1 execute se-ocean-site --command \
  "SELECT * FROM bookings WHERE date(slot_start_utc) = date('now');"
```

---

## 5. ถ้าทุกอย่างพัง — fallback manual flow

แม้ระบบมี issue สมัครได้ payment slip จะลงใน:
- R2 bucket — เปิดที่ Cloudflare dashboard ได้เสมอ
- Telegram — มาในแชทของ bot ตามปกติ

ลูกค้ายังได้ booking ref กลับไป และจ่ายผ่าน slip upload — ที่ขาดไปคือคุณ confirm/manage ใน admin UI เท่านั้น

ใน emergency คุณ:
1. ดู slip จาก Telegram
2. โอนเข้าบัญชี (ลูกค้าทำแล้ว — แค่ check)
3. Email ลูกค้าตรง ๆ ด้วย meeting link
4. Mark booking เป็น `confirmed` เมื่อ admin UI ใช้ได้

---

## 6. Secrets ทั้งหมดที่ต้องมี

ตรวจสอบด้วย `wrangler secret list`:

| Secret name | ใช้ทำอะไร | ต้องมีไหม |
|---|---|---|
| `EMDASH_AUTH_SECRET` | EmDash session signing | ใช่ — admin login |
| `EMDASH_GOOGLE_CLIENT_ID` | Google OAuth | ถ้าใช้ Google login |
| `EMDASH_GOOGLE_CLIENT_SECRET` | Google OAuth | ถ้าใช้ Google login |
| `EMDASH_GITHUB_CLIENT_ID` | GitHub OAuth | ถ้าใช้ GitHub login |
| `EMDASH_GITHUB_CLIENT_SECRET` | GitHub OAuth | ถ้าใช้ GitHub login |
| `TELEGRAM_BOT_TOKEN` | Bot notify | ใช่ |
| `TELEGRAM_CHAT_ID` | Bot target chat | ใช่ |

ไม่ต้องมี:
- Email API keys (MailChannels ใช้ Workers native ไม่มี key)
- R2 keys (เข้าผ่าน binding `MEDIA` ใน `wrangler.jsonc`)
- D1 keys (เข้าผ่าน binding `DB`)
