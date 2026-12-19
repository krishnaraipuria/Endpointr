# Endpointr

**Status:** 🚧 Build in Progress

Endpointr is a full-stack API development and testing platform inspired by Postman, built with a backend-first approach using Node.js, Express.js, MongoDB, and modern web technologies.

It enables developers to create, organize, execute, test, and manage HTTP requests through an intuitive interface, with support for multiple HTTP methods, headers, query parameters, authentication, and different request body formats.

## Feature Overview

- **User Authentication:** Secure registration, login, JWT access and refresh tokens.
- **Google OAuth:** Secure registration and login using Google accounts through [Passport.js (Google OAuth 2.0)](https://www.passportjs.org/packages/passport-google-oauth20/).
- **API Request Builder:** Create and execute HTTP requests with configurable methods, URLs, headers, query parameters, and request bodies.
- **Collections & Folders:** Organize API requests into collections and nested folders.
- **Saved Requests:** Save, edit, duplicate, and reuse API requests.
- **Request History:** Track previous API executions with response details and execution time.
- **Cookie Manager:** Automatically extract, encrypt, store, and forward cookies across API requests with domain matching, path matching, and expiry handling.
- **Environment Variables:** Manage reusable environment variables with AES-256-GCM encryption, sensitive value masking, and runtime placeholder resolution.
- **Response Viewer:** Inspect response status, headers, body, and response time.
- **Authentication Support:** Configure API authentication such as Bearer Token, Basic Auth, and API Keys.
- **Workspaces:** Organize projects and collaborate with other developers.
- **API Documentation:** Generate and manage API documentation for collections.
- **Import & Export:** Import and export collections using only valid [Postman Collection v2.1 JSON](https://schema.getpostman.com/json/collection/v2.1.0/collection.json) format.
- **Request Testing:** Validate API responses and manage reusable test configurations.

## Tech Stack

**Backend:** Node.js, Express.js, MongoDB, Mongoose

**Frontend:** React, Vite, Tailwind CSS

**Additional Tools:** JWT, bcrypt, Redis, Zod, Docker, Git, and GitHub Actions (planned/in progress).

*The project is currently under active development. Features will be implemented progressively.*