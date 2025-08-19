# Usage of the DevOps Web Platform

## Overview
The DevOps Web Platform allows developers to create, visualize, and manage development environments through a user-friendly web interface. This document outlines how to use the platform effectively.

## Features
- **Create Development Environments**: Easily provision new environments with customizable configurations.
- **Visualize Environments**: View the status and details of all your development environments in a clear and intuitive manner.
- **Delete Environments**: Remove environments that are no longer needed, freeing up resources.

## Getting Started
1. **Access the Application**: Open your web browser and navigate to the application URL.
2. **Login**: Use your credentials to log in to the platform. If you do not have an account, please register first.
3. **Dashboard**: Once logged in, you will be directed to the dashboard where you can see an overview of your environments.

## Creating an Environment
1. Click on the "Create Environment" button.
2. Fill out the form with the required details:
   - **Name**: A unique name for your environment.
   - **Configuration**: Specify any necessary configurations.
3. Click "Submit" to provision the environment. The system will automatically handle resource provisioning using Terraform.

## Visualizing Environments
- Navigate to the "Environments" section from the sidebar.
- Here, you will see a list of all your environments along with their current status (e.g., running, stopped).
- Click on any environment to view detailed information and logs.

## Deleting an Environment
1. In the "Environments" section, locate the environment you wish to delete.
2. Click on the "Delete" button next to the environment.
3. Confirm the deletion in the prompt that appears. The system will handle the removal of resources automatically.

## Troubleshooting
- If you encounter issues while creating or deleting environments, check the logs for error messages.
- Ensure that your configurations are correct and that you have the necessary permissions.

## Support
For further assistance, please refer to the [API documentation](api.md) or contact the support team through the application.