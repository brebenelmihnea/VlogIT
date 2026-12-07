# VlogIT

## Descrierea proiectului
Aplicatie web cu functionalitati de blog si retea sociala. Se pot publica propriile vlog-uri impreuna cu media (foto, video), in plus, se poate
da like la blogurile preferate. Aplicatia realizeaza un top 3 al acestora.

## Tehnologii folosite

- **Backend:** Node.js, Express 4, MongoDB Atlas, Mongoose, Multer, JWT
- **Frontend:** React, Vite 8, oxlint

## Structura

```text
VlogIT/
├── README.md
├── backend/
│   ├── package.json
│   ├── uploads/
│   └── src/
│       ├── server.js
│       ├── app.js
│       ├── config/
│       │   └── db.js
│       ├── middleware/
│       │   ├── auth.js
│       │   └── upload.js
│       ├── models/
│       │   ├── User.js
│       │   └── Vlog.js
│       ├── routes/
│       │   ├── auth.routes.js
│       │   ├── users.routes.js
│       │   └── vlogs.routes.js
│       └── scripts/
│           └── seedAdmin.js
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── .env.example
    ├── public/
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── App.css
        ├── index.css
        ├── api/
        │   └── client.js
        ├── context/
        │   ├── AppContext.jsx
        │   └── useApp.js
        ├── data/
        │   └── mockData.js
        ├── components/
        │   ├── Navbar.jsx
        │   ├── Footer.jsx
        │   ├── BackgroundArt.jsx
        │   ├── Icons.jsx
        │   ├── FilterMenu.jsx
        │   ├── AddVlogModal.jsx
        │   ├── ManageVlogModal.jsx
        │   └── VlogDetailModal.jsx
        └── pages/
            ├── HomePage.jsx
            ├── VlogsPage.jsx
            ├── ProfilePage.jsx
            ├── LoginPage.jsx
            ├── RegisterPage.jsx
            └── ForgotPasswordPage.jsx
```

## Imagini proiect

![Pagina principala](Prezentare/image.png)

![Vlogs](Prezentare/image-1.png)

![Profil](Prezentare/image-2.png)

## Concluzii

Personal, mi-a placut mai mult partea de backend pentru ca am cunostinte din zona retelisticii(porturi, protocoale, metode). Mi-a placut sa gandesc zona de API. Mai greu mi-a fost la frontend, cunostintele mele in materie de javascript erau mici.  Totodata, organizare css-ului a fost o durere de cap, ma pierdeam in atatea denumiri si coduri, de nu mai stiam care-i care. In plus, a trebuit sa lucrez cu un framework de care nici nu auzisem :)). Frontend-ul mi se pare mai haotic, mereu apare o tehnologie noua, un framework nou care imbunatateste ceva. In schimb, zona de backend se bazeaza pe aceeleasi principii si teorie, fiind mai putin volatila.

Ce m-a suprins a fost lipsa utilizarii php-ului. In trecut mai avusesem putina experienta cu acesta, in special cu framework-ul laravel. Am invatat ca tehnologiile se bazeaza tot mai mult pe javascript, atat la frontend cat si la backend.

Cu siguranta mi-ar face placere sa am oportunitatea sa studiez si explorez in continuare!!