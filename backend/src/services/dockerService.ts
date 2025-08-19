import { exec } from 'child_process';
import { promisify } from 'util';

const execPromise = promisify(exec);

export const deployApplication = async (imageName: string, containerName: string) => {
    try {
        await execPromise(`docker run -d --name ${containerName} ${imageName}`);
        return { success: true, message: `Application ${containerName} deployed successfully.` };
    } catch (error) {
        return { success: false, message: `Error deploying application: ${error.message}` };
    }
};

export const removeApplication = async (containerName: string) => {
    try {
        await execPromise(`docker rm -f ${containerName}`);
        return { success: true, message: `Application ${containerName} removed successfully.` };
    } catch (error) {
        return { success: false, message: `Error removing application: ${error.message}` };
    }
};