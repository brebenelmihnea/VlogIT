# Vlog IT

Platformă full-stack de tip vlog dedicată comunității IT, construită cu **React (Vite)**, **Node.js**, **Express** și **MongoDB Atlas**. Aplicația permite autentificarea utilizatorilor, publicarea și administrarea vlogurilor cu imagini încărcate local, votarea persistentă (like/unlike), afișarea unui clasament dinamic (**THE BEST VLOGS**) și filtrarea postărilor pe bază de tag-uri.

---

## Arhitectura Sistemului

Aplicația urmează o arhitectură **Client–Server decuplată (SPA + REST API)**, cu separare clară între interfața grafică, logica de business și stratul de persistență:

```text
+--------------------------+        HTTP / JSON & FormData        +---------------------------+
|   Frontend (React+Vite)  |  <-------------------------------->  |  Backend (Node + Express) |
|  - React Router (SPA)    |        Bearer JWT Authorization      |  - REST API (/api/*)      |
|  - AuthContext           |                                      |  - Auth (JWT & bcryptjs)  |
|  - Fetch Wrapper (api.js)|                                      |  - Multer (/uploads/*)    |
+--------------------------+                                      +-------------+-------------+
                                                                                |
                                                                       Mongoose ODM (TLS)
                                                                                |
                                                                  +-------------v-------------+
                                                                  |       MongoDB Atlas       |
                                                                  |  Collections:             |
                                                                  |  users | vlogs | tags     |
                                                                  +---------------------------+
```

### Structura Proiectului

```text
VlogIT/
├── backend/
│   ├── config/
│   │   └── db.js                 # Conexiunea la MongoDB Atlas prin Mongoose
│   ├── middleware/
│   │   ├── auth.js               # Verificare JWT (requireAuth) și RBAC (requireAdmin)
│   │   └── upload.js             # Configurare Multer (validare MIME, limită 5 MB, diskStorage)
│   ├── models/
│   │   ├── User.js               # Schema utilizatorilor
│   │   ├── Vlog.js               # Schema vlogurilor (media, views, tags, likes, likesCount)
│   │   └── Tag.js                # Catalog dedicat pentru căutarea și indexarea tag-urilor
│   ├── routes/
│   │   ├── auth.js               # Register și Login
│   │   ├── users.js              # Profilul utilizatorului curent și postările sale
│   │   ├── vlogs.js              # Feed, Leaderboard, Detalii, CRUD, Like toggle
│   │   └── tags.js               # Listare și căutare tag-uri
│   ├── uploads/                  # Imagini încărcate local (ignorat în Git)
│   └── server.js                 # Entry point Express, CORS, static serving, error handler
│
└── frontend/
    └── src/
        ├── components/
        │   ├── Navbar.jsx        # Navigare adaptivă în funcție de starea autentificării
        │   ├── Footer.jsx        # Subsol global
        │   ├── ProtectedRoute.jsx# Guard pentru rutele care necesită autentificare
        │   ├── PostVlogModal.jsx # Modal creare/editare vlog cu drag-and-drop imagine
        │   ├── Leaderboard.jsx   # Podium Top 3 (THE BEST VLOGS)
        │   ├── VlogCard.jsx      # Card reutilizabil pentru feed
        │   └── FilterMenu.jsx    # Meniu dropdown cu SearchBar și selecție multiplă de tag-uri
        ├── context/
        │   └── AuthContext.jsx   # Stare globală de autentificare sincronizată cu localStorage
        ├── pages/
        │   ├── Home.jsx          # Pagina principală
        │   ├── Vlogs.jsx         # Leaderboard + Feed IT Vlogs + Filtrare OR
        │   ├── VlogDetail.jsx    # Vizualizare detaliată a unui vlog + incrementare views
        │   ├── Profile.jsx       # Date personale + gestionare vloguri proprii (CRUD)
        │   ├── Login.jsx         # Autentificare
        │   └── Register.jsx      # Înregistrare cont nou
        ├── services/
        │   └── api.js            # Wrapper peste Fetch API (injectare JWT, suport FormData)
        ├── App.jsx               # Configurare rute React Router
        └── index.css             # Stilizare responsive (grid desktop / galerie mobil / podium)
```

---

## Cum Funcționează Aplicația

### 1. Autentificare și Autorizare
* **Înregistrare și Login**: Parolele sunt criptate cu `bcryptjs` (salt factor `10`) înainte de salvare. La autentificare, serverul emite un **JWT** semnat cu `JWT_SECRET` (valabil 7 zile) care conține `{ id, role }`.
* **Sesiune pe Client**: `AuthContext` păstrează tokenul și metadatele utilizatorului în `localStorage`. Wrapper-ul `apiRequest` din `src/services/api.js` atașează automat header-ul `Authorization: Bearer <token>` la fiecare cerere.
* **Controlul Accesului (RBAC)**:
  * Rutele private din frontend (`/profile`) sunt protejate de `ProtectedRoute`.
  * Pe backend, `requireAuth` validează tokenul, editarea (`PUT`) verifică proprietatea (`vlog.creator === req.user.id`), iar ștergerea (`DELETE`) permite accesul atât autorului, cât și utilizatorilor cu rol `admin`.

### 2. Gestionarea Vlogurilor și Încărcarea Imaginilor
* Din pagina **Profile**, utilizatorul autentificat își vizualizează datele și lista propriilor vloguri (`GET /api/users/me`).
* Modalul `PostVlogModal` permite crearea și editarea vlogurilor cu titlu, descriere, tag-uri separate prin virgulă și o imagine thumbnail selectată prin click sau **drag-and-drop**.
* Cererea este trimisă ca `multipart/form-data`. Middleware-ul **Multer** validează tipul MIME (`JPEG`, `PNG`, `WEBP`, `GIF`) și dimensiunea maximă (`5 MB`), salvează fișierul în `backend/uploads/` cu un nume unic, iar serverul îl servește static la `/uploads/<filename>`.

### 3. Feed, Leaderboard, Like-uri Persistente și Filtrare OR
* **Leaderboard (`THE BEST VLOGS`)**: `GET /api/vlogs/leaderboard` returnează primele 3 vloguri ordonate descrescător după `likesCount` (cu `createdAt` drept criteriu de departajare). Pe desktop acestea sunt afișate în format podium (`#2` – `#1` ridicat – `#3`), iar pe mobil în ordine verticală `1 → 2 → 3`.
* **Like / Unlike Persistent**: `PATCH /api/vlogs/:id/like` verifică dacă ID-ul utilizatorului există deja în array-ul `vlog.likes`, îl adaugă sau îl elimină, recalculează `likesCount` și întoarce noua stare. Frontend-ul actualizează instant atât cardul din feed, cât și clasamentul podiumului.
* **Filtrare după Tag-uri (logică OR)**: Deschiderea meniului **Filters** interoghează `GET /api/tags?search=...` cu un debounce de `200ms`. Selectarea mai multor tag-uri trimite `GET /api/vlogs?tags=Tag1,Tag2`, unde MongoDB aplică operatorul `$in` pentru a returna postările care conțin **cel puțin unul** dintre tag-urile alese.
* **Contor de Vizualizări**: Accesarea paginii de detalii (`GET /api/vlogs/:id`) incrementează atomic câmpul `views` folosind `$inc: { views: 1 }`.

---

## Modelul de Date (MongoDB / Mongoose)

| Colecție    | Câmpuri Principale                                                                                                                                      | Rol                                                                     |
| :---------- | :------------------------------------------------------------------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------- |
| **`users`** | `_id`, `name`, `phone`, `email` *(unique)*, `password` *(hash)*, `role` *(`user` \| `admin`)*, `createdAt`                                              | Identitate, autentificare și autorizare                                 |
| **`vlogs`** | `_id`, `title`, `description`, `creator` *(ref `User`)*, `imageUrl`, `videoUrl`, `views`, `tags[]`, `likes[]` *(ref `User`)*, `likesCount`, `createdAt` | Conținutul postărilor, relația cu autorul și metricile de engagement    |
| **`tags`**  | `_id`, `name` *(unique)*                                                                                                                                | Index dedicat pentru căutarea rapidă a tag-urilor în meniul de filtrare |

---

## API Endpoints

| Metodă   | Endpoint                 | Acces         | Descriere                                                          |
| :------- | :----------------------- | :------------ | :----------------------------------------------------------------- |
| `POST`   | `/api/auth/register`     | Public        | Creează un cont nou cu parolă hash-uită                            |
| `POST`   | `/api/auth/login`        | Public        | Autentifică utilizatorul și returnează JWT + profil                |
| `GET`    | `/api/users/me`          | Auth          | Returnează profilul utilizatorului curent și vlogurile sale        |
| `GET`    | `/api/vlogs`             | Public        | Listează vlogurile; suportă filtrare OR prin `?tags=A,B`           |
| `GET`    | `/api/vlogs/leaderboard` | Public        | Returnează top 3 vloguri sortate descrescător după `likesCount`    |
| `GET`    | `/api/vlogs/:id`         | Public        | Returnează detaliile unui vlog și incrementează `views`            |
| `POST`   | `/api/vlogs`             | Auth          | Creează un vlog nou (suportă `multipart/form-data` pentru imagine) |
| `PUT`    | `/api/vlogs/:id`         | Owner         | Actualizează un vlog existent și/sau imaginea acestuia             |
| `DELETE` | `/api/vlogs/:id`         | Owner / Admin | Șterge un vlog                                                     |
| `PATCH`  | `/api/vlogs/:id/like`    | Auth          | Comută starea de like/unlike și actualizează `likesCount`          |
| `GET`    | `/api/tags`              | Public        | Listează tag-urile; suportă căutare prin `?search=termen`          |

---

## Instalare și Rulare Locală

### Cerințe
* **Node.js** (v18+) și **npm**
* Un cluster **MongoDB Atlas** (cu IP-ul curent sau `0.0.0.0/0` permis în Network Access)

### 1. Configurare Backend
```bash
cd backend
npm install
```

Creează fișierul `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/vlog-it?retryWrites=true&w=majority
JWT_SECRET=cheie_secreta_lunga_si_aleatoare
```

Pornește serverul API:
```bash
npm run dev
```

### 2. Configurare Frontend
Într-un terminal separat:
```bash
cd frontend
npm install
npm run dev
```

Aplicația va fi disponibilă la `http://localhost:5173`, iar API-ul la `http://localhost:5000`.