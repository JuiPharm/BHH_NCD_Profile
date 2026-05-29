# Google Sheets Schema

กด `setup.install` ครั้งเดียว แล้ว Apps Script จะสร้าง tab เหล่านี้อัตโนมัติ

## patients

| column | note |
|---|---|
| id | text uuid |
| hn | **Plain Text**, required format `07-XX-XXXXXX` |
| first_name | text |
| last_name | text |
| dob | yyyy-mm-dd |
| gender | text |
| phone | text |
| address | text |
| primary_physician | text |
| created_at | ISO datetime |
| updated_at | ISO datetime |

## observations

| column | note |
|---|---|
| id | text uuid |
| patient_id | patient id |
| observation_type | Blood Pressure, Weight, BMI, HbA1c, LDL, Glucose, Uric Acid |
| value | เช่น 120/80 หรือ 72.5 |
| unit | mmHg, kg, %, mg/dL |
| systolic | ใช้กับ Blood Pressure |
| diastolic | ใช้กับ Blood Pressure |
| observation_date | yyyy-mm-dd |
| notes | text |
| created_at | ISO datetime |

## users

| column | note |
|---|---|
| id | text uuid |
| email | login email |
| name | display name |
| password_hash | SHA-256 hash |
| role | admin, doctor, nurse, viewer |
| active | TRUE/FALSE |
| created_at | ISO datetime |

## audit_logs

บันทึก action สำคัญ เช่น login, create patient, update patient, create observation
