# Backend Development Environment Management Platform

This project provides a web platform for developers to create, visualize, and delete development environments through a user-friendly web interface. The backend is built using Node.js with Express, and it integrates with Terraform for resource provisioning, Docker for application deployment, and a SQL database for state management.

## Table of Contents

- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Folder Structure](#folder-structure)
- [Technologies Used](#technologies-used)

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd devops-web-platform/backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up the database:
   - Ensure you have PostgreSQL or MySQL installed and running.
   - Update the database configuration in `src/services/dbService.ts`.

4. Run database migrations:
   - Navigate to the `database` directory and run the migration scripts.

5. Start the backend server:
   ```
   npm start
   ```

## Usage

Once the server is running, you can interact with the API to manage development environments. Use tools like Postman or cURL to send requests to the endpoints defined in the API.

## API Endpoints

- `POST /environments` - Create a new development environment.
- `GET /environments` - Retrieve a list of all development environments.
- `DELETE /environments/:id` - Delete a specific development environment.
- `PUT /environments/:id` - Update a specific development environment.

## Folder Structure

```
backend
├── src
│   ├── app.ts
│   ├── controllers
│   ├── routes
│   ├── services
│   ├── models
│   └── types
├── package.json
└── tsconfig.json
```

## Technologies Used

- Node.js
- Express
- TypeScript
- PostgreSQL/MySQL
- Docker
- Terraform

This README provides a comprehensive overview of the backend setup and usage. For more detailed documentation, refer to the API documentation and other relevant files in the `docs` directory.