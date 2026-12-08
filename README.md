# Blogify – Blogging Platform

Blogify is a dynamic blogging platform where users can create, publish, read, and interact with blogs. It provides user authentication, blog management, image uploads, and a commenting system.

## Features

- User Registration and Login
- Secure Authentication using JWT
- Password Hashing using bcrypt
- Cookie-based Authentication
- Create and Publish Blogs
- Read and Explore Blogs
- Blog Categories
- Comment on Blog Posts
- User Profile Image Upload
- Admin Role and Access Control
- Responsive User Interface

## Tech Stack

**Frontend**
- HTML5
- CSS3
- Bootstrap
- EJS

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Authentication & Security**
- JSON Web Token (JWT)
- bcrypt
- Cookie Parser

**Development Tools**
- Git & GitHub
- VS Code
- Postman
- Nodemon

## Project Structure

```text
Blogify/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── services/
├── views/
├── public/
├── .env.example
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd Blogify
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory using `.env.example` as a reference.

Add your MongoDB connection string and JWT secret.

### 5. Start the application

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

Open your browser at:

```text
http://localhost:1600
```

## Environment Variables

| Variable | Description |
|---|---|
| PORT | Server port |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | JWT signing secret |

## Future Improvements

- Like and Unlike Blogs
- Search and Filter Blogs
- Pagination
- Rich Text Editor
- Email Verification
- Forgot Password Functionality
- Improved Admin Dashboard

## Author

**Prakash Kumar**

- GitHub: https://github.com/debugwithprakash
- LinkedIn: https://linkedin.com/in/prakashkumar19/

## License

This project is licensed under the MIT License.