# Student Management System - React Frontend

A plain React (Vite) frontend for the Spring Boot Student Management backend.

## Pages
- Login / Register
- Dashboard (total students + recently added)
- Student List (search by name / email / department / city, pagination, edit, delete)
- Add Student
- Edit Student

## Important - backend change needed

The `StudentController.java` in the backend only returns HTML view names
(Thymeleaf), it does not return JSON. To make this React app work, add the
new file `StudentApiController.java` (included alongside this zip) into:

```
src/main/java/com/apigateway/example/controller/
```

This adds JSON endpoints under `/api/students/...` without touching your
existing controller. `AuthController` already returns JSON so login/register
work as-is.

## Setup

1. Start the Spring Boot backend first (default port 8080).
2. In this folder, install dependencies:
   ```
   npm install
   ```
3. Run the dev server:
   ```
   npm run dev
   ```
4. Open http://localhost:3000

The frontend calls the backend at `http://localhost:8080/api` (see
`src/api/api.js`). Change the `baseURL` there if your backend runs on a
different port.

## Notes
- Auth is basic: on login/register success we just store the returned user
  info in localStorage (no JWT/session token in the current backend), and use
  that to decide whether to show the app pages or redirect to /login.
- Passwords are stored/compared as plain text on the backend
  (see `UserService.loginUser`) - fine for a college project, not for
  production.
