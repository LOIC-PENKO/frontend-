import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/environments';

export const fetchEnvironments = async () => {
    const response = await axios.get(API_BASE_URL);
    return response.data;
};

export const createEnvironment = async (environmentData) => {
    const response = await axios.post(API_BASE_URL, environmentData);
    return response.data;
};

export const deleteEnvironment = async (id) => {
    const response = await axios.delete(`${API_BASE_URL}/${id}`);
    return response.data;
};