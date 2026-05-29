# API Examples

ทุก request ใช้ `POST` และ `Content-Type: text/plain` เพื่อลดปัญหา CORS/preflight กับ Apps Script

```bash
GAS_URL="https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec"
```

## Setup database

```bash
curl -X POST "$GAS_URL" \
  -H "Content-Type: text/plain" \
  -d '{"action":"setup.install","payload":{"setup_key":"YOUR_SETUP_KEY"}}'
```

## Login

```bash
curl -X POST "$GAS_URL" \
  -H "Content-Type: text/plain" \
  -d '{"action":"auth.login","payload":{"email":"admin@bhh.local","password":"Admin123!"}}'
```

## Create patient

HN จะถูก backend normalize และ validate ก่อนบันทึก ถ้าส่ง `0712345678` จะถูกเก็บเป็น `07-12-345678`

```bash
curl -X POST "$GAS_URL" \
  -H "Content-Type: text/plain" \
  -d '{"action":"patients.create","token":"TOKEN_FROM_LOGIN","payload":{"hn":"0712345678","first_name":"Somchai","last_name":"Test","dob":"1970-01-01","gender":"Male","phone":"0812345678","address":"Bangkok","primary_physician":"Dr A"}}'
```

## Create BP observation

```bash
curl -X POST "$GAS_URL" \
  -H "Content-Type: text/plain" \
  -d '{"action":"observations.create","token":"TOKEN_FROM_LOGIN","payload":{"patient_id":"PATIENT_ID","observation_type":"Blood Pressure","systolic":"145","diastolic":"92","observation_date":"2026-05-29","notes":"clinic"}}'
```

## Create Weight observation

```bash
curl -X POST "$GAS_URL" \
  -H "Content-Type: text/plain" \
  -d '{"action":"observations.create","token":"TOKEN_FROM_LOGIN","payload":{"patient_id":"PATIENT_ID","observation_type":"Weight","value":"72.5","unit":"kg","observation_date":"2026-05-29"}}'
```
