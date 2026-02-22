# College Fest Management System

A complete web application for managing college festivals, events, and registrations.

## Features

- **User Side:**
  - View Events & Schedule
  - Register for events
  - QR Code generation for entry
  - Responsive UI with Animations

- **Admin Side:**
  - Secure Login
  - Dashboard with Statistics
  - Manage Events (Add/Edit/Delete)
  - Manage Registrations (Approve/Reject)

## Tech Stack

- **Frontend:** HTML5, Bootstrap 5, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Security:** JWT Authentication, Helmet, CORS

## Installation

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Environment Setup**
    -   A `.env` file is included. Ensure `MONGO_URI` points to your running MongoDB instance.

3.  **Seed Database (Optional)**
    -   Populate with initial Admin and Events:
    ```bash
    node backend/seed.js -i
    ```
    -   **Admin Credentials:**
        -   Email: `admin@technova.edu`
        -   Password: `password123`

4.  **Run Server**
    ```bash
    npm run dev
    # or
    npm start
    ```

5.  **Access Application**
    -   User Portal: `http://localhost:5000`
    -   Admin Panel: `http://localhost:5000/admin/login.html`

## Folder Structure

-   `backend/`: API logic (Controllers, Models, Routes)
-   `public/`: Frontend static files (HTML, CSS, JS)
-   `server.js`: Main entry point
..............................................................................


  3. Install Dependencies
  Open a terminal (Command Prompt, PowerShell, or Terminal) in the project root directory and run:
   1 npm install
  This will install all the required libraries listed in package.json (Express, Sequelize, SQLite3, JWT, etc.).

  4. Configure Environment Variables
  Check the .env file in the root directory. It should look like this:


   1 PORT=5000
   2 JWT_SECRET=your_secret_key
   3 JWT_EXPIRE=30d
   * PORT: The port the server will run on (default is 5000).
   * JWT_SECRET: A secret key for security. You can leave it as is for local testing.


  5. (Optional) Reset/Seed the Database
  If you want to start with a fresh database (deleting all existing data and creating an admin user), run:
   1 npm run seed
  This will create an admin user with the following credentials (as defined in backend/seed.js):
   * Email: admin@technova.edu
   * Password: password123

  6. Start the Server
  To start the application, run:
   1 npm start
  If you are developing and want the server to restart automatically when you make changes, use:


   1 npm run dev


  7. Accessing the Application
  Once the server is running, you can access the frontend in any web browser by visiting:
   * Frontend: http://localhost:5000/
   * Admin Dashboard: http://localhost:5000/admin/dashboard.html