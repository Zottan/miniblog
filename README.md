# MiniBlog – Webalkalmazás fejlesztése projekt

## Projekt bemutatása

A projekt célja egy egyszerű blogplatform jellegű webalkalmazás fejlesztése volt modern webes technológiák alkalmazásával. Az alkalmazás lehetővé teszi blogbejegyzések megjelenítését, kommentek kezelését, valamint felhasználói autentikációt JWT token alapú megoldással.

A projekt frontend és backend komponensekből áll, REST API kommunikációval és SQLite adatbázissal.

---

# Használt technológiák

## Backend

- Node.js
- Express.js
- Prisma ORM
- SQLite
- JWT autentikáció
- bcrypt jelszó titkosítás

## Frontend

- HTML5
- CSS3
- JavaScript (Fetch API)

## Tesztelés

- Jest
- Supertest

## Verziókezelés

- Git
- GitHub

## Konténerizáció

- Docker
- Docker Compose

---

# Projekt struktúra

```text
miniblog/
│
├── backend/
│   ├── prisma/
│   ├── tests/
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

# Funkciók

## Megvalósított alapfunkciók

- Blogbejegyzések listázása
- Kommentek kezelése
- REST API kommunikáció
- SQLite adatbázis használata
- Reszponzív frontend

## Extra funkciók

- JWT alapú autentikáció
- Docker támogatás
- Automatikus API tesztek

---

# Backend működése

A backend Node.js és Express alapokon készült.

Az API végpontok REST elven működnek.

## Fontosabb végpontok

### GET /posts

Lekéri az összes blogbejegyzést és a hozzájuk tartozó kommenteket.

### POST /comments

Új komment hozzáadása.

### POST /register

Új felhasználó regisztrációja.

### POST /login

Felhasználó bejelentkezése JWT tokennel.

---

# Adatbázis

Az adatbázis SQLite alapú, a Prisma ORM kezeli az adatkapcsolatot.

## Főbb modellek

### Post

- id
- title
- content

### Comment

- id
- text
- postId

### User

- id
- username
- password

---

# Frontend működése

A frontend HTML, CSS és JavaScript segítségével készült.

A kliensoldal Fetch API használatával kommunikál a backenddel.

## Frontend funkciók

- Bejegyzések megjelenítése
- Kommentek listázása
- Komment küldése
- Reszponzív megjelenés

---

# JWT autentikáció

A rendszer JWT token alapú hitelesítést használ.

## Működés

1. A felhasználó bejelentkezik.
2. A backend JWT tokent generál.
3. A frontend eltárolja a tokent.
4. A token később az API kérésekhez használható.

A jelszavak bcrypt segítségével titkosítva kerülnek tárolásra.

---

# Docker támogatás

A projekt Docker konténerben is futtatható.

## Indítás

```bash
docker compose up
```

A Docker segítségével a fejlesztői környezet egyszerűen reprodukálható.

---

# Tesztelés

A projekt automatikus API teszteket tartalmaz Jest és Supertest használatával.

## Tesztek futtatása

```bash
npm test
```

## Megvalósított tesztek

- GET / működésének tesztje
- GET /posts működésének tesztje

---

# Telepítés

## 1. Repository klónozása

```bash
git clone SAJAT_REPOSITORY_URL
```

---

## 2. Backend dependency-k telepítése

```bash
cd backend
npm install
```

---

## 3. Prisma migráció

```bash
npx prisma migrate dev
```

---

## 4. Backend indítása

```bash
node server.js
```

---

## 5. Frontend indítása

Nyisd meg:

```text
frontend/index.html
```

böngészőben.

---

# Fejlesztés során felmerült problémák

A fejlesztés során több technikai probléma is felmerült.

## Prisma kompatibilitási problémák

A Prisma és a Node.js verziók között kompatibilitási problémák jelentkeztek, amelyeket stabil Prisma és Node verziók használatával sikerült megoldani.

## Tesztelési problémák

A Jest tesztelés során külön kellett választani az Express alkalmazás exportálását és a szerver indítását.

## Docker konfiguráció

A Docker Desktop és a Docker Engine megfelelő működésének biztosítása szintén kihívást jelentett.

---

# Összegzés

A projekt során sikerült egy működőképes modern webalkalmazást készíteni frontend–backend architektúrával, adatbázis kapcsolattal, autentikációval, automatikus tesztekkel és Docker támogatással.

A projekt jó gyakorlati tapasztalatot adott:

- REST API fejlesztésből
- backend programozásból
- frontend fejlesztésből
- adatbázis kezelésből
- autentikációból
- konténerizációból
- automatizált tesztelésből
- Git alapú verziókezelésből