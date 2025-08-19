import React, { useEffect, useState } from 'react';
import { fetchEnvironments, deleteEnvironment } from '../services/api';
import { Environment } from '../types';

const EnvironmentList: React.FC = () => {
    const [environments, setEnvironments] = useState<Environment[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadEnvironments = async () => {
            try {
                const data = await fetchEnvironments();
                setEnvironments(data);
                setError(null); // Reset error on success
            } catch (err) {
                setError('Failed to fetch environments');
            } finally {
                setLoading(false);
            }
        };

        loadEnvironments();
    }, []);

    const handleDelete = async (id: string) => {
        setLoading(true);
        try {
            await deleteEnvironment(id);
            setEnvironments(prev => prev.filter(env => env.id !== id));
            setError(null); // Reset error on success
        } catch (err) {
            setError('Failed to delete environment');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h2>Development Environments</h2>
            {error && <div style={{ color: 'red' }}>{error}</div>}
            <ul>
                {environments.length === 0 ? (
                    <li>No environments found.</li>
                ) : (
                    environments.map(env => (
                        <li key={env.id}>
                            {env.name} - {env.status}
                            <button onClick={() => handleDelete(env.id)} style={{ marginLeft: '10px' }}>
                                Delete
                            </button>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
};

export default EnvironmentList;