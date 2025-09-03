import axios from 'axios';

// Configuration de base
export const api = axios.create({
    baseUrl: 'https://jsonplaceholder.typicode.com/',
    timeout: 10000, 
    headers: {
        'content-Type': 'application/json'
    }
})