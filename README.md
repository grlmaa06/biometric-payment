# TDB Face Pay

TDB Face Pay нь нүүр танилт, liveness detection болон PIN баталгаажуулалт ашиглан POS терминал дээр төлбөр хийх боломжтой биометрийн төлбөрийн системийн prototype юм.

## Үндсэн боломжууд

- Хэрэглэгч бүртгүүлэх, нэвтрэх
- Банкны апп интерфейс
- Face Pay идэвхжүүлэх
- Нүүрийг олон байрлалаас бүртгэх
- Liveness detection
- Face recognition
- 4 оронтой PIN баталгаажуулалт
- POS terminal
- Face Pay төлбөр
- Үлдэгдэл шалгах
- Гүйлгээний түүх
- Admin хэсэг
- MongoDB cloud database

## Системийн бүтэц

```text
User
 ↓
React + Vite Frontend
 ↓
Flask REST API
 ↓
Face Recognition / Liveness
 ↓
MongoDB Atlas
```

## Ашигласан технологи

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS

### Backend

- Python
- Flask
- Flask-CORS
- PyMongo

### AI / Face Recognition

- ONNX Runtime
- SCRFD face detector
- AdaFace
- Head Pose estimation
- Face quality estimation
- MiniFASNet liveness detection

### Database

- MongoDB
- MongoDB Atlas

## Face Pay бүртгэлийн үйл явц

```text
Хэрэглэгч нэвтрэх
↓
Face Pay тохируулах
↓
Камераар нүүрээ уншуулах
↓
Урагш харах
↓
Зүүн / баруун харах
↓
Дээш / доош харах
↓
Нүдээ анивчих
↓
Liveness шалгалт
↓
Face embedding үүсгэх
↓
4 оронтой PIN үүсгэх
↓
Face Pay идэвхжих
```

## Face Pay төлбөр

```text
POS terminal
↓
Бараа сонгох
↓
Нүүрээр төлөх
↓
Камер нүүр уншина
↓
Liveness detection
↓
Face recognition
↓
Хэрэглэгч танигдана
↓
PIN оруулна
↓
Үлдэгдэл шалгана
↓
Төлбөр баталгаажна
↓
Transaction MongoDB-д хадгалагдана
```

## Project structure

```text
ICSI440/
├── bank/
│   ├── src/
│   │   ├── components/
│   │   ├── face/
│   │   ├── pos/
│   │   └── screens/
│   └── package.json
│
├── biometric-payment/
│   ├── app.py
│   ├── db.py
│   ├── face_engine.py
│   ├── liveness.py
│   ├── security.py
│   ├── requirements.txt
│   └── templates/
│
└── README.md
```

## Local ажиллуулах

### 1. Backend

```bash
cd biometric-payment

python -m venv .venv
source .venv/bin/activate

pip install -r requirements.txt
python download_models.py
python app.py
```

Backend:

```text
http://127.0.0.1:5000
```

Health check:

```text
http://127.0.0.1:5000/api/health
```

### 2. Environment variables

`biometric-payment/.env`

```env
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/
MONGODB_DB=biometric_payment

HOST=0.0.0.0
PORT=5000

RECOGNIZER=adaface_ir50

MATCH_THRESHOLD=0.45
MATCH_MARGIN=0.08
LIVENESS_THRESHOLD=0.70
PIN_LENGTH=4
```

`.env` файлыг GitHub руу push хийхгүй.

## Frontend ажиллуулах

```bash
cd bank

npm install
npm run dev
```

Frontend:

```text
http://localhost:8443
```

## API

Үндсэн API endpoint-ууд:

```text
GET    /api/health

POST   /api/auth/register
POST   /api/auth/login

GET    /api/users
POST   /api/users
GET    /api/users/<name>

POST   /api/liveness/challenge

POST   /api/enroll/faces
POST   /api/enroll/pin

POST   /api/pay/identify
POST   /api/pay/confirm
POST   /api/pay/cancel

GET    /api/transactions
```

## Database collections

MongoDB collections:

```text
users
transactions
challenges
enrollments
payment_sessions
```

Нүүрний raw зураг database-д хадгалахгүй.

Face Pay-д шаардлагатай numerical embedding болон template мэдээлэл хадгална.

PIN болон login password нь plaintext хэлбэрээр хадгалагдахгүй.

## Security

Систем дараах хамгаалалтыг ашиглана:

1. Face recognition
2. Liveness detection
3. PIN authentication
4. Password hashing
5. Duplicate face detection
6. PIN retry limitation
7. Single-use payment sessions

## Demo

Demo хийх үндсэн дараалал:

```text
Register / Login
↓
Bank App
↓
Face Pay тохируулах
↓
Нүүрээ бүртгүүлэх
↓
PIN тохируулах
↓
POS terminal
↓
Бараа сонгох
↓
Нүүрээр төлөх
↓
PIN баталгаажуулах
↓
Payment successful
↓
Balance / transaction шалгах
```

## Deployment

### Frontend

Vercel

```text
Live Demo: https://facepay-snowy.vercel.app/
```

### Backend

CloudFlare

```text
https://half-review-record-illustrations.trycloudflare.com
```

### Database

MongoDB Atlas

## Project

ICSI440  
Human Computer Interaction Project  
TDB Face Pay — Biometric Payment Prototype