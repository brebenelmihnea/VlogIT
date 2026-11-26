# VlogIT

## Descrierea proiectului
Aplicatie web cu functionalitati de blog si retea sociala. Se pot publica propriile vlog-uri impreuna cu media (foto, video), in plus, se poate
da like la blogurile preferate. Aplicatia realizeaza un top 3 al acestora.
## Structure proiectului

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

![Pagina principala](backend/uploads/image.png)

![Vlogs](backend/uploads/image-1.png)

![Profil](backend/uploads/image-2.png)
