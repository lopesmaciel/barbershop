# API BARBEARIA

Backend para sistema de agendamento.

---

# Tecnologias utilizadas

- Node.js
- Express
- MongoDB Atlas
- JWT
- Mongoose

# COMO INSTALAR

## 1. Instalar dependências

npm install

# COMO EXECUTAR

npm run dev

OU

npm start

OU

node server.js

---

# ENDPOINTS

## REGISTRO

POST:

/api/auth/register

BODY:

JSON

{
  "username": "aeverton",
  "email": "aeverton@email.com",
  "password": "123456"
}

---

## LOGIN

POST:

/api/auth/login

BODY:

JSON

{
  "email": "aeverton@email.com",
  "password": "123456"
}

---

## CRIAR AGENDAMENTO

POST:

/api/appointments

HEADER:

Authorization: Bearer TOKEN

BODY:

JSON (Escolha entre "Corte de cabelo", "Barba" ou "Corte + Barba" o sistema é case-sensitive)

{
  "serviceType": "Corte",
  "dateTime": "2026-05-20T15:00:00"
}

---

## LISTAR AGENDAMENTOS

GET:

/api/appointments

---

## ATUALIZAR AGENDAMENTO

PUT:

/api/appointments/id

JSON

{
  "serviceType": "Barba",
  "status": "completed"
}

---

## REMOVER AGENDAMENTO

DELETE:

/api/appointments/id

---

## RELATÓRIOS

GET:

/api/reports/analytics
