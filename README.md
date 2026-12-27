# CRUD-Tasks-using-html-js-Nodejs-mysql-without-AI

## Run the app

The app expects a MySQL database named `crud_task` with a `users` table containing `FIRSTName`, `LASTNAME`, `emailID`, and `password` columns. Update the connection settings in `server.js` if your MySQL setup is different.

1. Start MySQL.
2. Run `npm install` once, then `npm start`.
3. Open `http://localhost:3000/` to register a user.
4. After a successful registration, the app opens the users list at `http://localhost:3000/users.html`.

The users page loads data from `GET /users`. The API returns first name, last name, and email; it does not return passwords.