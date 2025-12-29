# Digital Chief System Backend

## Setup

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Database Configuration**:
    -   Ensure you have a MySQL server running.
    -   Create a database named `agszzs` (or update `.env`).
    -   Update `.env` with your database credentials.

    ```env
    DB_NAME=agszzs
    DB_USER=agszzs
    DB_PASSWORD=2FX5pxcTwRaTmai6
    DB_HOST=127.0.0.1
    ```

3.  **Initialize Database**:
    Run the seed script to create tables and populate default data.
    ```bash
    npm run seed
    ```
    *Note: This will clear existing data in the database.*

4.  **Start Server**:
    ```bash
    npm start
    ```
    The server will run on `http://localhost:3000`.

## API Endpoints

-   `POST /api/auth/login`: Login
-   `GET /api/users/me`: Get current user info
-   `GET /api/tools`: Get available tools

## Default Users

-   **Admin**: `agszzs` / `123456` (or `2FX5pxcTwRaTmai6` if using the provided password, but seed script uses `123456` for others and hashed `2FX5pxcTwRaTmai6` for admin)
    *Correction*: The seed script sets the password for `agszzs` to `2FX5pxcTwRaTmai6` and others to `123456`.
-   **User**: `zhangong` / `123456`
