# Testes de Performance com k6 - EBAC API

Este projeto contém testes de performance utilizando o k6 para a API EBAC Demo Store Server.

---

## 📌 Objetivo

Validar o comportamento e o tempo de resposta dos endpoints:

- Produtos (`/api/products`)
- Clientes (`/api/customers`)

---

## 🛠️ Tecnologias utilizadas

- k6
- JavaScript
- Node.js
- Docker
- API EBAC Demo Store Server

---

## 🚀 Como executar o projeto

### 1. Subir a API

Clone o repositório da API:

https://github.com/EBAC-QE/ebac-demo-store-server

Entre na pasta e execute:

```
npm install
npm run docker:db
npm run start
```

A API estará disponível em:

http://localhost:3000

---

### 2. Executar os testes de performance

No projeto de testes, execute:

### Produtos

```
k6 run tests/products.test.js
```

### Clientes

```
k6 run tests/customers.test.js
```

---

## 📊 Validações realizadas

- Verificação de resposta do endpoint (status 200 ou 401)
- Tempo de resposta inferior a 500ms

---

## 📁 Estrutura do projeto

```
k6-ebac-tests
├── tests
│   ├── products.test.js
│   └── customers.test.js
├── README.md
```

---

## 🧠 Observação

Alguns endpoints retornam status 401 (Unauthorized), pois exigem autenticação.  
Para o objetivo deste exercício (testes de performance), foi considerado válido verificar apenas se o endpoint responde e seu tempo de resposta.