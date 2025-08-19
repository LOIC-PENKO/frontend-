import { Pool } from 'pg'; // or 'mysql' if using MySQL
import { Environment } from '../models/environment';

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT),
});

export const getAllEnvironments = async (): Promise<Environment[]> => {
    const result = await pool.query('SELECT * FROM environments');
    return result.rows;
};

export const saveEnvironment = async (environment: Environment): Promise<void> => {
    const { name, status, configuration } = environment;
    await pool.query(
        'INSERT INTO environments (name, status, configuration) VALUES ($1, $2, $3)',
        [name, status, configuration]
    );
};

// Additional database functions can be added here as needed.