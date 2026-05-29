# BHH Easy Deploy — GitHub Pages แบบไม่ใช้ GitHub Actions

วิธีนี้ใช้ GitHub Pages แบบ `Deploy from a branch` และเสิร์ฟไฟล์จากโฟลเดอร์ `/docs`

## 1) ตั้งค่า Backend URL

หลัง deploy Google Apps Script Web App แล้ว ให้เปิดไฟล์นี้ใน GitHub:

```text
docs/config.js
```

แก้บรรทัดนี้:

```js
GAS_WEB_APP_URL: 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE'
```

เป็น URL ของ Apps Script เช่น:

```js
GAS_WEB_APP_URL: 'https://script.google.com/macros/s/xxxxxxxxxxxxxxxx/exec'
```

## 2) เปิด GitHub Pages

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

กด Save แล้วรอ GitHub Pages publish

## 3) เปิดเว็บ

URL จะอยู่รูปแบบนี้:

```text
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

## 4) Login เริ่มต้น

หลัง run setup.install ใน Apps Script แล้ว login ได้ด้วย:

```text
Email: admin@bhh.local
Password: Admin123!
```

ควรเปลี่ยนรหัสผ่านก่อนใช้งานจริง

## หมายเหตุสำคัญ

- ไม่ต้องใช้ GitHub Actions
- ไม่ต้องใช้ Git command
- ไม่ต้องใส่ GitHub Secret
- ถ้าแก้ source code ต้อง build ใหม่แล้วเอาไฟล์ build ไปแทนใน `/docs`
- ถ้าแค่เปลี่ยน Apps Script URL ให้แก้เฉพาะ `docs/config.js`
