# Lost & Found System

A modern web application for reporting **lost and found items**.  
Users can register lost or found items, search through reports, and contact the person who posted the item.

This project is built with **React + Vite for the frontend** and **PHP + MySQL for the backend**.


|  |  |
|--------|--------|
| <img src="https://github.com/user-attachments/assets/fc56834f-30dc-4fcc-94bb-d9b98c737c8b" width="300"/> | <img src="https://github.com/user-attachments/assets/032a216b-b2d5-454e-a405-f8c52c2ac651" width="300"/> |

|  |  |
|--------|--------|
| <img src="https://github.com/user-attachments/assets/45a148a8-0066-4ddc-8e42-4f62dfcae01e" width="300"/> | <img src="https://github.com/user-attachments/assets/9a06dcc1-65ac-4dc8-85d8-f8d5c9107ac8" width="300"/> |


---

## Features

- Register lost or found items
- Upload item images
- Search items by title
- Filter by location
- Filter by item type (Lost / Found)
- View detailed item information
- Contact information for item owner
- Responsive modern UI

---

## Tech Stack

Frontend
- React
- Vite
- React Router
- CSS

Backend
- PHP
- MySQL
- REST API

Other Tools
- Git
- GitHub
- XAMPP

---

## Project Structure

```
lost-and-found
│
├── client
│   ├── public
│   ├── src
│   │   ├── components
│   │   │   └── Navbar
│   │   ├── pages
│   │   │   ├── Home
│   │   │   ├── AddItem
│   │   │   └── ItemDetails
│   │   ├── routes
│   │   │   └── AppRoutes.jsx
│   │   ├── services
│   │   │   └── api.js
│   │   └── styles
│   └── package.json
│
└── server
    ├── db.php
    ├── add_item.php
    ├── get_items.php
    ├── get_item.php
    └── uploads
```

---

## Installation

### 1️⃣ Clone the repository

```
git clone https://github.com/Armin-Abdollahi/lost-and-found.git
```

---

### 2️⃣ Start XAMPP

Run:

- Apache
- MySQL

---

### 3️⃣ Setup Database

Create a database:

```
lost_found
```

Example table:

```
CREATE TABLE items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    description TEXT,
    location VARCHAR(255),
    contact VARCHAR(255),
    type ENUM('lost','found'),
    image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

### 4️⃣ Run Backend

Place the project in:

```
xampp/htdocs/
```

API will run on:

```
http://localhost/lost-and-found/server
```

---

### 5️⃣ Run Frontend

```
cd client
npm install
npm run dev
```

Frontend will run on:

```
http://localhost:5173
```

---

## API Endpoints

Get all items

```
GET /server/get_items.php
```

Get single item

```
GET /server/get_item.php?id=1
```

Add item

```
POST /server/add_item.php
```

---

![alt text](Screenshot_26-4-2026_122416_localhost.jpeg)

![alt text](Screenshot_26-4-2026_122510_localhost.jpeg)

![alt text](Screenshot_26-4-2026_122520_localhost.jpeg)

---

## Future Improvements

- Admin panel
- User authentication
- Claim item feature
- Notification system
- Mobile optimization
- Deployment

---

## 🧑🏻‍💻 Authors

- Armin Abdollahi
- Sarina Kasaiyan
