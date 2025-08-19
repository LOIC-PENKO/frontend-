# Setup Instructions for DevOps Web Platform

## Prerequisites

Before you begin, ensure you have the following installed on your machine:

- Node.js (version 14 or higher)
- npm (Node Package Manager)
- Docker
- Terraform
- PostgreSQL or MySQL

## Project Structure

The project is organized into several directories:

- **backend**: Contains the Node.js backend application.
- **frontend**: Contains the React frontend application.
- **infrastructure**: Contains Terraform configurations for resource provisioning.
- **database**: Contains SQL scripts for database setup and migrations.
- **docs**: Contains documentation for the project.

## Backend Setup

1. Navigate to the backend directory:

   ```
   cd backend
   ```

2. Install the backend dependencies:

   ```
   npm install
   ```

3. Configure the database connection in the `src/config.ts` file (create this file if it doesn't exist):

   ```typescript
   export const dbConfig = {
       host: 'localhost',
       port: 5432, // or 3306 for MySQL
       user: 'your_db_user',
       password: 'your_db_password',
       database: 'your_db_name',
   };
   ```

4. Run the database migrations:

   For PostgreSQL:

   ```
   psql -U your_db_user -d your_db_name -f ../database/migrations/init.sql
   ```

   For MySQL:

   ```
   mysql -u your_db_user -p your_db_name < ../database/migrations/init.sql
   ```

5. Start the backend server:

   ```
   npm start
   ```

## Frontend Setup

1. Navigate to the frontend directory:

   ```
   cd frontend
   ```

2. Install the frontend dependencies:

   ```
   npm install
   ```

3. Start the frontend application:

   ```
   npm start
   ```

## Infrastructure Setup

1. Navigate to the infrastructure directory:

   ```
   cd infrastructure/terraform
   ```

2. Initialize Terraform:

   ```
   terraform init
   ```

3. Plan the infrastructure:

   ```
   terraform plan
   ```

4. Apply the infrastructure changes:

   ```
   terraform apply
   ```

## Usage

Once both the backend and frontend applications are running, you can access the web platform at `http://localhost:3000`. You can create, visualize, and delete development environments through the web interface.

## Troubleshooting

- Ensure all services (backend, frontend, database) are running.
- Check the console for any error messages and resolve them accordingly.
- Verify that Docker is running if you are using Docker for application deployment.

## Conclusion

You are now set up to use the DevOps Web Platform. For further details on usage and API endpoints, refer to the `usage.md` and `api.md` documentation files in the `docs` directory.