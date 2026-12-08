import axios from 'axios';
export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', withCredentials: true });
export function messageFrom(error) { return error.response?.data?.message || 'We could not complete that request. Please try again.'; }
