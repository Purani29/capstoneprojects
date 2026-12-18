# Women Support and Awareness Portal

## 1. Project Overview

The **Women Support and Awareness Portal** is a web-based application developed to provide women with information about their rights, government schemes, emergency helplines and support organizations.

The portal helps women easily access useful resources, understand their legal rights and find the appropriate support services.

## 2. Technology Stack

**Frontend:**
- React.js
- HTML
- CSS
- JavaScript
- Axios
- React Router DOM

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose

## 3. Project Features

### User Features
- View all available resources.
- Browse resources by category.
- Search resources by title.
- View detailed resource information.
- Access helpline contact numbers.
- Visit official resource websites.

### Admin Features
- Admin login.
- View all resources.
- Add new resources.
- Update existing resources.
- Delete resources.
- Manage women's rights information.
- Manage government schemes.
- Manage helplines.
- Manage support organizations.

## 4. Resource Categories

The application contains four main categories:

1. Women's Rights
2. Government Schemes
3. Helplines
4. Support Organizations

## 5. Project Structure

```text
Women_Support_Awareness_Portal/
│
├── client/
│   └── women_support_awareness_portal/
│       ├── public/
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   ├── services/
│       │   │   └── api.js
│       │   ├── App.js
│       │   ├── App.css
│       │   └── index.js
│       └── package.json
│
├── backend/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## 6. Database Configuration

**Database Name:** WomenResourceDB

**MongoDB Connection:**

```text
mongodb://127.0.0.1:27017/WomenResourceDB
```

**Collections:**
- resources
- admins

## 7. Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Check server status |
| POST | /admin/login | Admin login |
| POST | /admin/logout | Admin logout |
| GET | /resources | Get all resources |
| GET | /resources/:id | Get resource by ID |
| GET | /resources/category/:category | Filter by category |
| GET | /resources/search/:title | Search resources |
| POST | /resources | Add a resource |
| PUT | /resources/:id | Update a resource |
| DELETE | /resources/:id | Delete a resource |

## 8. Installation and Execution

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Start Backend Server

```bash
node server.js
```

Backend runs at:

```text
http://localhost:5000
```

### Step 4: Install Frontend Dependencies

Open another terminal:

```bash
cd client/women_support_awareness_portal
npm install
```

### Step 5: Start Frontend

```bash
npm start
```

Frontend runs at:

```text
http://localhost:3000
```

## 9. Admin Login

**Default Admin Credentials:**

```text
Username: admin
Email: admin@gmail.com
Password: Admin@123
```

## 10. Future Enhancements

- User registration and login.
- Multilingual support (Tamil and English).
- Location-based support services.
- Online complaint submission.
- Improved admin security.
- Mobile-friendly interface.

## 11. Conclusion

The Women Support and Awareness Portal provides a centralized platform for accessing information about women's rights, government welfare schemes, emergency helplines and support organizations. It aims to improve awareness and make important support resources easier to access.
