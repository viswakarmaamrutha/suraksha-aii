# Suraksha AI — Citizen Safety Portal

Responsive frontend starter built with HTML, CSS, JavaScript and Bootstrap 5.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser, or serve the folder with a local web server.
3. Register a demo citizen, sign in, submit a complaint, then track it using the generated reference.

## Included modules
- Home / service overview
- Citizen registration
- Citizen login
- Digital complaint submission
- Complaint tracking
- Citizen profile and local complaint history
- Java backend integration points

## Java backend integration
Open `js/app.js`:
- Set `API_BASE` to your backend base URL, e.g. `http://localhost:8080/api`.
- Set `USE_DEMO_STORAGE = false`.
- Adjust endpoint paths and request/response mapping to match your Spring Boot controllers.

The starter assumes these example endpoints:
- `POST /citizens/register`
- `POST /auth/login`
- `POST /complaints`
- `GET /complaints/{reference}`

These are integration examples, not existing backend routes.

## Important production notes
- Demo mode stores sample accounts and complaints in browser `localStorage`; it is not secure authentication and must not be used for real citizen data.
- Implement password hashing, authorization, validation, rate limiting, audit logging, secure file upload, HTTPS, and server-side access controls in the Java backend.
- Do not expose sensitive complaint information publicly. Restrict evidence access and validate uploads on the server.
- Connect password recovery and any emergency workflows to verified official services. This demo is not an emergency response service.
