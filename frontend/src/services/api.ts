import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (email: string, password: string, first_name: string, last_name: string) =>
    api.post('/auth/register', { email, password, first_name, last_name }),
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  getCurrentUser: () => api.get('/auth/me'),
};

export const accountService = {
  getAccounts: () => api.get('/accounts'),
  getAccountDetails: (accountId: string) => api.get(`/accounts/${accountId}`),
  createAccount: (account_type: string) =>
    api.post('/accounts', { account_type }),
};

export const transactionService = {
  getTransactions: (accountId: string, limit?: number, offset?: number) =>
    api.get(`/transactions/${accountId}/transactions`, { params: { limit, offset } }),
  deposit: (accountId: string, amount: number, description?: string) =>
    api.post(`/transactions/${accountId}/deposit`, { amount, description }),
  withdraw: (accountId: string, amount: number, description?: string) =>
    api.post(`/transactions/${accountId}/withdraw`, { amount, description }),
  transfer: (accountId: string, toAccountId: string, amount: number, description?: string) =>
    api.post(`/transactions/${accountId}/transfer`, { toAccountId, amount, description }),
};

export const billService = {
  getBills: (accountId: string) => api.get(`/bills/${accountId}/bills`),
  createBill: (accountId: string, payee_name: string, amount: number, due_date: string) =>
    api.post(`/bills/${accountId}/bills`, { payee_name, amount, due_date }),
  payBill: (accountId: string, billId: string) =>
    api.post(`/bills/${accountId}/bills/${billId}/pay`),
  deleteBill: (accountId: string, billId: string) =>
    api.delete(`/bills/${accountId}/bills/${billId}`),
};

export const savingsGoalService = {
  getGoals: (accountId: string) => api.get(`/savings/${accountId}/goals`),
  createGoal: (accountId: string, goal_name: string, target_amount: number, deadline?: string) =>
    api.post(`/savings/${accountId}/goals`, { goal_name, target_amount, deadline }),
  contributeToGoal: (accountId: string, goalId: string, amount: number) =>
    api.post(`/savings/${accountId}/goals/${goalId}/contribute`, { amount }),
  deleteGoal: (accountId: string, goalId: string) =>
    api.delete(`/savings/${accountId}/goals/${goalId}`),
};

export default api;
