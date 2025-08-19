import React, { useEffect, useState } from 'react';
import { fetchEnvironments } from '../services/api';

const Visualizer: React.FC = () => {
    const [environments, setEnvironments] = useState([]);

    useEffect(() => {
        const loadEnvironments = async () => {
            const data = await fetchEnvironments();
            setEnvironments(data);
        };

        loadEnvironments();
    }, []);

    return (
        <div>
            <h2>Development Environments</h2>
            <ul>
                {environments.map((env) => (
                    <li key={env.id}>
                        <h3>{env.name}</h3>
                        <p>Status: {env.status}</p>
                        <pre>{JSON.stringify(env.configuration, null, 2)}</pre>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Visualizer;