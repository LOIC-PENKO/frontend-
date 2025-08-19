import React, { useState } from 'react';

type EnvironmentFormProps = {
    onSubmit: (data: { name: string; configuration: string }) => void;
    initialData?: { name: string; configuration: string };
};

const EnvironmentForm: React.FC<EnvironmentFormProps> = ({ onSubmit, initialData }) => {
    const [name, setName] = useState(initialData ? initialData.name : '');
    const [configuration, setConfiguration] = useState(initialData ? initialData.configuration : '');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit({ name, configuration });
        setName('');
        setConfiguration('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="name">Environment Name:</label>
                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="configuration">Configuration:</label>
                <textarea
                    id="configuration"
                    value={configuration}
                    onChange={(e) => setConfiguration(e.target.value)}
                    required
                />
            </div>
            <button type="submit">Submit</button>
        </form>
    );
};

export default EnvironmentForm;
