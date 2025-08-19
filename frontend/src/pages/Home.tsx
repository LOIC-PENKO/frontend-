import React from 'react';
import EnvironmentList from '../components/EnvironmentList';
import EnvironmentForm from '../components/EnvironmentForm';
import Visualizer from '../components/Visualizer';

const Home: React.FC = () => {
    return (
        <div>
            <h1>Development Environments</h1>
            <EnvironmentForm />
            <Visualizer />
            <EnvironmentList />
        </div>
    );
};

export default Home;