import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 8000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

export type ApiError = {
  message: string;
  status?: number;
};

export const extractApiError = (unknownError: unknown): ApiError => {
  if (axios.isAxiosError(unknownError)) {
    const status = unknownError.response?.status;
    const message =
      typeof unknownError.response?.data === 'object' && unknownError.response?.data !== null
        ? JSON.stringify(unknownError.response.data)
        : unknownError.message;
    return {
      message,
      status,
    };
  }

  return {
    message: 'Une erreur imprevue est survenue.',
  };
};
