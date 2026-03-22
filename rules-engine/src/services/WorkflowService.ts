import type { AddUserType } from '../types/AddWorkflowInterface';
import api from './base/BaseService';

export const fetchUsers = async (input: AddUserType): Promise<AddUserType[]> => {
  console.log(input);
  console.log('service ', import.meta.env.VITE_API_BASE_URL);
  const response = await api.get<AddUserType[]>('/users');
  return response.data;
};
