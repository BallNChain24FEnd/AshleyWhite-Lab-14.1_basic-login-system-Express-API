# Lab 14.1 - Basic Login System

## Project Overview

This project is a basic authentication API built with Node.js,
Express, MongoDB, and Mongoose.

Users can register with a username, email, and password.
Passwords are securely hashed using bcrypt before being
saved to MongoDB.

Registered users can log in with their email and password.
Successful authentication returns a JSON Web Token (JWT).

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcrypt
- JSON Web Token (jsonwebtoken)
- dotenv
- Postman

## Features

1. **User Registration:** Creates user accounts with a
   username, email, and password.

2. **Password Security:** Hashes passwords using bcrypt
   and prevents duplicate email registrations.

3. **User Login:** Verifies registered users' credentials
   and generates signed JWTs.

4. **Error Handling:** Returns appropriate HTTP responses
   for successful requests, invalid credentials,
   duplicate accounts, and server errors.

## Installation and Setup

1. Clone the repository:

   git clone https://github.com/BallNChain24FEnd/AshleyWhite-Lab-14.1_basic-login-system-Express-API.git

2. Navigate into the project folder.

3. Install dependencies:

   npm install

4. Create a `.env` file using `.env.example`
   as a reference.

5. Configure these environment variables:

   PORT=3018
   MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
   JWT_SECRET=YOUR_SECRET_KEY

6. Start the server:

   npm start

The server runs at:

http://localhost:3018

## API Endpoints

### Register User

POST /api/users/register

Example JSON request:

    {
      "username": "testuser14",
      "email": "testuser14@example.com",
      "password": "SecurePass123!"
    }

Successful response: 201 Created

The response includes the registered user's ID,
username, and email without exposing the password.

### Login User

POST /api/users/login

Example JSON request:

    {
      "email": "testuser14@example.com",
      "password": "SecurePass123!"
    }

Successful response: 200 OK

The response includes a signed JWT and safe user
information without exposing the password.

## Testing

The API was tested using Postman.

Completed tests:

- Successful user registration: 201 Created
- Duplicate email registration: 400 Bad Request
- Password hashing verified in MongoDB Atlas
- Successful login with JWT: 200 OK
- Incorrect password: 400 Bad Request
- Unregistered email: 400 Bad Request

Postman collection:

Lab 14.1 - Basic Login System

## Security

- Passwords are hashed using bcrypt.
- Login credentials are validated before issuing JWTs.
- JWTs expire after one hour.
- Passwords are excluded from API responses.
- Environment variables are stored in a local `.env`
  file that is excluded from Git.

## Reflection

This lab helped me understand how authentication works
in a backend application.

I practiced creating Express routes, connecting
Mongoose models to MongoDB, hashing passwords with
bcrypt, and verifying login credentials.

I also learned how JSON Web Tokens can be used
to represent successful authentication without
including sensitive information in the token.

Testing the registration and login endpoints in
Postman helped me verify successful requests and
understand how an API handles invalid credentials.
