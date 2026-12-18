# Backend setup

1. Copy `.env.example` to `.env`. Set `MONGO_URI`, `CLIENT_ORIGIN`, and a private `JWT_SECRET` of at least 32 characters. Generate a secret with:

   ```sh
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

   Keep `.env` private; it is ignored by Git. `CLIENT_ORIGIN` must exactly match the frontend origin, including its scheme and port.

2. Install dependencies and create the first admin account:

   ```sh
   npm install
   npm run create-admin
   npm start
   ```

   Before `npm run create-admin`, provide `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` as environment variables (or temporarily in the untracked `.env`). Use a unique password of at least 12 characters. The script hashes the password and refuses to overwrite an existing current admin. If upgrading a database created by the previous server, use that legacy admin's email with the new name and password; the script upgrades that record instead of preserving its plaintext password. There is no public registration endpoint.

3. Admin login is `POST /admin/login` with JSON `{ "email": "...", "password": "..." }`. It returns a one-hour JWT. Send it as `Authorization: Bearer <token>` for resource `POST`, `PUT`, `PATCH`, and `DELETE` requests. Public resource `GET` requests do not need a token.

4. To test in Postman:
   - `POST http://localhost:5000/admin/login` with the admin JSON body; copy `token` from the response.
   - `GET http://localhost:5000/resources` without authorization should return resources.
   - `POST http://localhost:5000/resources` without a token should return `401`; repeat with Bearer Token authorization and a valid resource body to create one.
   - Test `PUT`/`PATCH`/`DELETE` against `/resources/:id` with and without the token. Mutations without it should return `401`.
   - `POST http://localhost:5000/admin/logout` with the token should return success and invalidate that token. Reusing it for a resource mutation should return `401`; log in again for a new token.
   - Repeated failed login attempts are rate limited. Do not share token or credential values when saving/exporting a Postman collection.
