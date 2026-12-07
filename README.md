# Vlog IT - Proba Tehnica IT 2026

Webapp pentru publicarea, vizionarea, filtrarea si votarea vlogurilor departamentului de IT <3

## Arhitectura

- **Frontend:** React + Vite, React Router, Tailwind CSS, Fuse.js
- **Backend:** Node, ExpressJs, MongoDB (prin Mongoose), JWT
- **Infrastructura:** Docker & Docker Compose (`mongodb`, `backend`, `frontend` redirectionat prin Nginx) 
 
---
## Aplicatia se ruleaza folosind Docker Compose (din folderul principal)

```
docker compose up --build
``` 

- **Frontend:** `http://localhost:5173`
- **Backend API:** `http://localhost:5000/api `
	(healthcheck pe `/api/health`)
- **MongoDB:** `<docker container ip>:27017`

---

## Task-uri implementate 

#### Cateva functionalitati de baza
- **Homepage layout:** design responsive, navbar stateful (adica se afiseaza `Search`, `Login`, `Register` pentru useri nelogati si `Search`, `Profile`, `Logout` pentru utilizatorii autentificati, cu evidentierea rutei active) si footer cu link-urile LSAC
- **Register + Login:** validare form, parole hashuite cu `bcryptjs`, autentificare bazata pe JWT stocat in `localStorage` (numit `vlog_it_token`)
- **Autorizare:** rute protejate in frontend (`ProtectedRoute`) si middleware JWT in backend, cu verificare de ownership la modificarea/stergerea video-urilor
- **Profil:** afisarea datelor contului, editare profil cu upload avatar (prin `PATCH`), listarea vlogurilor proprii si modal pentru postare.
- **Adaugare vlog:** modal cu formular (`title`, `description`, `tags`) conectat la `/api/vlogs` 
- **Feed, Leaderboard si Likes:** lista de vloguri, sectiune *Leaderboard* (top 3 vloguri sortat dupa `likesCount`), sistem de like, contorizare unica a vizualizarilor per utilizator si comentarii
- **Filtrare si Cautare:** meniu de filtre cu SearchBar pentru tag-uri si filtrare cu fuzzy search (`Fuse.js`)

#### Bonusuri implementate
- **Forgot Password:** flux de resetare parola cu token temporar care normal ar fi trimis pe mail
- **Edit + Delete la vloguri proprii:** direct din pagina de profil prin `EditDeleteVlogModal`
- **Upload Video si Thumbnail:** incarcare locala de fisiere prin `multer` in `backend/uploads`

---

### Directory structure

- **Backend:** 
	- *models/* (`User`, `Vlog` cu subdocumente pentru comentarii si `likesCount` indexat)
	- *routes/* (`/api/auth`, `/api/vlogs`)
	- *controllers/*
	- *middleware/* (`authMiddleware.js` pentru verificarea JWT si `uploadMiddleware.js` cu `multer` pentru fisiere video/imagini)
- **Frontend :** 
	- *pages/*
	- *components/* (`layout/` si `ui/`) 
	- *features/* (`auth/` si `projects/`)
