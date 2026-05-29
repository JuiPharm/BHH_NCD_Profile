# BHH Chronic Care Platform — No GitHub Actions Deploy

ชุดนี้เป็นเวอร์ชัน deploy ง่ายสำหรับ GitHub Pages แบบไม่ใช้ GitHub Actions

## โฟลเดอร์สำคัญ

```text
docs/                 เว็บที่ build แล้ว เอาไปเปิด GitHub Pages ได้เลย
apps-script/Code.gs   Backend สำหรับ Google Apps Script
src/                  Source code React เผื่อแก้ต่อภายหลัง
setup-docs/           Schema และ API examples
```

## วิธี Deploy GitHub Pages แบบไม่ใช้ Actions

### 1) Upload โปรเจกต์ขึ้น GitHub

สร้าง GitHub repository ใหม่ แล้ว upload ไฟล์ทั้งหมดในโฟลเดอร์นี้ขึ้น GitHub ผ่านหน้าเว็บ

### 2) แก้ Apps Script URL

เปิดไฟล์นี้ใน GitHub:

```text
docs/config.js
```

แก้จาก:

```js
GAS_WEB_APP_URL: 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE'
```

เป็น URL ของ Google Apps Script Web App:

```js
GAS_WEB_APP_URL: 'https://script.google.com/macros/s/xxxxxxxxxxxxxxxx/exec'
```

### 3) เปิด GitHub Pages

ไปที่:

```text
Settings > Pages
```

ตั้งค่า:

```text
Source: Deploy from a branch
Branch: main
Folder: /docs
```

กด Save

### 4) เปิดเว็บ

URL จะเป็นประมาณนี้:

```text
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

## Google Apps Script Setup

1. สร้าง Google Sheet ใหม่
2. สร้าง Google Apps Script ใหม่
3. คัดลอก `apps-script/Code.gs` ไปวาง
4. ตั้ง Script Properties:

```text
SHEET_ID=Google Sheet ID
SETUP_KEY=รหัสสำหรับ setup
```

5. Deploy เป็น Web App:

```text
Execute as: Me
Who has access: Anyone with the link
```

6. Run setup:

```bash
curl -X POST "YOUR_GAS_WEB_APP_URL" \
  -H "Content-Type: text/plain" \
  -d '{"action":"setup.install","payload":{"setup_key":"YOUR_SETUP_KEY"}}'
```

## Login เริ่มต้น

```text
Email: admin@bhh.local
Password: Admin123!
```

## HN Format

ระบบบังคับ HN เป็น Text และเป็นรูปแบบนี้เสมอ:

```text
07-XX-XXXXXX
```

ตัวอย่าง:

```text
07-12-345678
```

ถ้ากรอก `0712345678` ระบบจะแปลงเป็น `07-12-345678` ก่อนบันทึก

## Visualization

มีกราฟจากข้อมูลจริงใน Google Sheet:

- BP Trend
- Weight Trend
- HbA1c Trend
- LDL Trend

ข้อมูลมาจาก tab `observations`
