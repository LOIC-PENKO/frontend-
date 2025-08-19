# API Documentation

## Base URL
The base URL for all API endpoints is `http://localhost:3000/api`.

## Endpoints

### Create Environment
- **POST** `/environments`
- **Description**: Creates a new development environment.
- **Request Body**:
  ```json
  {
    "name": "string",
    "configuration": "object"
  }
  ```
- **Response**:
  - **201 Created**: Returns the created environment object.
  - **400 Bad Request**: If the request body is invalid.

### Get Environments
- **GET** `/environments`
- **Description**: Retrieves a list of all development environments.
- **Response**:
  - **200 OK**: Returns an array of environment objects.

### Delete Environment
- **DELETE** `/environments/:id`
- **Description**: Deletes a specific development environment by ID.
- **Parameters**:
  - `id` (path parameter): The ID of the environment to delete.
- **Response**:
  - **204 No Content**: If the environment was successfully deleted.
  - **404 Not Found**: If the environment with the specified ID does not exist.

### Update Environment
- **PUT** `/environments/:id`
- **Description**: Updates an existing development environment by ID.
- **Parameters**:
  - `id` (path parameter): The ID of the environment to update.
- **Request Body**:
  ```json
  {
    "name": "string",
    "configuration": "object"
  }
  ```
- **Response**:
  - **200 OK**: Returns the updated environment object.
  - **400 Bad Request**: If the request body is invalid.
  - **404 Not Found**: If the environment with the specified ID does not exist.

## Error Handling
All responses include an error message in the following format:
```json
{
  "error": "string"
}
```

## Example Requests

### Create Environment Example
```bash
curl -X POST http://localhost:3000/api/environments -H "Content-Type: application/json" -d '{"name": "Test Environment", "configuration": {}}'
```

### Get Environments Example
```bash
curl -X GET http://localhost:3000/api/environments
```

### Delete Environment Example
```bash
curl -X DELETE http://localhost:3000/api/environments/1
```

### Update Environment Example
```bash
curl -X PUT http://localhost:3000/api/environments/1 -H "Content-Type: application/json" -d '{"name": "Updated Environment", "configuration": {}}'
```

## Conclusion
This document provides an overview of the API endpoints available in the DevOps Web Platform. For further details, please refer to the source code and additional documentation.