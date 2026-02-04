import axios from 'axios';

const API_URL = 'http://localhost:8080/api';
const API_URL1 = 'http://localhost:8080/responses';



const axiosInstance = axios.create({
  baseURL: API_URL.startsWith('http') ? API_URL : undefined,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

axiosInstance.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.baseURL || ''}${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

export const formAPI = {
  // Forms
  getAllForms: async () => {
    const response = await axios.get(`${API_URL}/forms`);
    return response.data;
  },

  getForm: async (id) => {
    const response = await axios.get(`${API_URL}/forms/${id}`);
    return response.data;
  },

  createForm: async (formData) => {
    const response = await axios.post(`${API_URL}/create-forms`, formData);
    return response.data;
  },

  updateForm: async (id, formData) => {
    const response = await axios.put(`${API_URL}/update-forms/${id}`, formData);
    return response.data;
  },

  deleteForm: async (id) => {
    const response = await axios.delete(`${API_URL}/delete-forms/${id}`);
    return response.data;
  },

  // Responses
  submitResponse: async (responseData) => {
    const response = await axios.post(`${API_URL}/responses`, responseData);
    return response.data;
  },

  getResponses: async (formId) => {
    const response = await axios.get(`${API_URL1}/responses/${formId}`);
    return response.data;
  }
};
