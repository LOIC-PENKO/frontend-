# Frontend Documentation for DevOps Web Platform

## Overview

This frontend application is part of the DevOps Web Platform project, which allows developers to create, visualize, and delete development environments through a user-friendly web interface. The frontend is built using React and communicates with a Node.js backend to manage development environments.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   ```

2. Navigate to the frontend directory:

   ```
   cd devops-web-platform/frontend
   ```

3. Install the dependencies:

   ```
   npm install
   ```

### Running the Application

To start the development server, run:

```
npm start
```

This will launch the application in your default web browser at `http://localhost:3000`.

### Building for Production

To create a production build of the application, run:

```
npm run build
```

This will generate a `build` directory containing the optimized application.

## Features

- **Environment Management**: Create, visualize, and delete development environments.
- **Real-time Updates**: Automatically fetch and display the latest environment data.
- **User-friendly Interface**: Intuitive forms and visualizations for managing environments.

## Folder Structure

- `src/`: Contains the source code for the application.
  - `components/`: Reusable components for the application.
  - `pages/`: Page components representing different views.
  - `services/`: API service for making requests to the backend.
  - `types/`: Type definitions used throughout the application.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.