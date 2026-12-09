# Spare.ly

Spare.ly is a web platform for buying and selling used car parts, developed as a university team project at VILNIUS TECH.

## Features

- User registration and login
- Browse and search car parts
- Filter listings by car make, model, engine and category
- Create, edit and delete listings
- Upload listing images
- Manage personal listings
- Administration panel

## Technologies

- React
- Vite
- JavaScript
- HTML and CSS
- PHP
- MySQL / MariaDB

## Project structure

- `src/` - React frontend
- `public/` - Static assets
- `backend/` - PHP API
- `database/` - SQL database structure and reference data

## Installation

1. Install Node.js and XAMPP.
2. Install frontend dependencies:

   ```bash
   npm install
   ```

3. Start Apache and MySQL in XAMPP.
4. Create a database named `sparely` in phpMyAdmin.
5. Import `database/sparely.sql`.
6. Copy the backend files to the XAMPP htdocs directory,
   using the API path expected by the frontend.
7. Rename `db.example.php` to `db.php` and configure
   the database connection.
8. Start the frontend:

   ```bash
   npm run dev
   ```

## About the project

This project was created as part of the Multimedia and
Computer Design study programme at VILNIUS TECH.