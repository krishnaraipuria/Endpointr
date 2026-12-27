<div align="center">

# Endpointr

An open-source API development and testing platform for building, executing, organizing, and debugging HTTP requests.

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)
[![Contributions Welcome](https://img.shields.io/badge/Contributions-Welcome-brightgreen?style=for-the-badge)](../../pulls)

**[Live Demo](https://endpointr.onrender.com/) · [Report a Bug](../../issues) · [Request a Feature](../../issues)**

</div>

---

## Overview

Endpointr is a full-stack API development and testing platform inspired by Postman. Built with a backend-first approach, it provides a unified platform for reusable API workflows, request authentication, environment management, automatic cookie handling, and Postman-compatible collection import and export.

<p align="center">
  <img src="assets/screenshots/landing-page.png" width="100%" alt="Endpointr Landing Page">
</p>

## Key Features

- **User Authentication:** Registration, login, JWT access and refresh tokens, and HTTP-only cookie-based authentication.
- **Google OAuth:** Sign in with Google through [Passport.js](https://www.passportjs.org/packages/passport-google-oauth20/).
- **API Request Builder:** Create and execute HTTP requests with configurable methods, URLs, headers, query parameters, and JSON request bodies.
- **Collections & Folders:** Organize API requests into collections and recursively nested folders.
- **Saved Requests:** Create, edit, duplicate, move, and reuse API requests.
- **Request History:** Track previous API executions with response details, execution time, and historical assertion results.
- **Cookie Manager:** Automatically extract, encrypt, store, and forward cookies with domain matching, path matching, and expiry handling.
- **Environment Variables:** Manage reusable variables with AES-256-GCM encryption, sensitive value masking, environment switching, and runtime placeholder resolution.
- **Response Viewer:** Inspect HTTP response status, headers, body, size, and response time.
- **Request Authentication:** Support Bearer Token, Basic Auth, API Keys, and No Auth with encrypted credential storage.
- **Import & Export:** Import and export collections using [Postman Collection v2.1 JSON](https://schema.getpostman.com/json/collection/v2.1.0/collection.json) format.
- **Automated API Testing:** Rule-based assertions with 10 comparison operators for status codes, response times, headers, and nested JSON fields.
- **Test Results & Saved Assertions:** Automatic pass/fail results, quick test presets, reusable assertions, and historical test results.
## Screenshots

### API Workspace

<p align="center">
  <img src="assets/screenshots/api-workspace.png" width="100%" alt="API Workspace">
</p>

<table>
  <tr>
    <th width="50%">Cookie Manager</th>
    <th width="50%">Collection Import</th>
  </tr>
  <tr>
    <td align="center">
      <img src="assets/screenshots/cookie-manager.png" width="100%" alt="Cookie Manager">
    </td>
    <td align="center">
      <img src="assets/screenshots/collection-import.png" width="100%" alt="Collection Import">
    </td>
  </tr>
</table>

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt, Passport.js, Google OAuth 2.0 |
| Encryption | AES-256-GCM, Node.js Crypto |
| Cookie Management | Tough-Cookie |
| Deployment | Render |
| Version Control | Git, GitHub |

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB or MongoDB Atlas
- Git
- Google OAuth credentials

### Installation

1. Fork and clone the repository.
2. Navigate to the project directory.
3. Install the frontend and backend dependencies.
4. Configure the required environment variables.
5. Start the backend and frontend development servers.

Never commit sensitive credentials, encryption keys, OAuth secrets, or environment files to the repository.

## Usage

1. Create an account or sign in using Google.
2. Select an HTTP method and enter an API endpoint.
3. Configure headers, parameters, authentication, and request body.
4. Send the request and inspect the response.
5. Save and organize requests using collections, folders, and environments.

## Roadmap

Endpointr is actively maintained, with ongoing improvements focused on functionality, security, performance, and developer experience.

See the [open issues](../../issues) for proposed features, planned improvements, and known bugs.

## Contributing

Contributions are welcome and greatly appreciated. Whether through bug fixes, new features, documentation, or testing, every contribution helps improve Endpointr.

1. Fork the repository.
2. Create your feature branch:
   ```bash
   git checkout -b feature/new-feature
   ```
3. Commit your changes:
   ```bash
   git commit -m "feat: add new feature"
   ```
4. Push to the branch:
   ```bash
   git push origin feature/new-feature
   ```
5. Open a pull request.

Please follow the existing project architecture and coding conventions, and ensure your changes are tested before submitting a pull request.

## Security

If you discover a security vulnerability, please report it privately to the maintainer rather than opening a public issue.

## License

Distributed under the [MIT License](LICENSE).

## Acknowledgements

- Inspired by Postman.
- Built using technologies and libraries maintained by the open-source community.
- Thanks to everyone who contributes to Endpointr.

---

<div align="center">

If you find Endpointr useful, consider giving the repository a ⭐.

</div>