import axios from 'axios';

const API = axios.create({ baseURL: 'https://fakestoreapi.com' });

export const fetchAllProducts = async () => {
  const { data } = await API.get('/products');
  return data;
};

export const fetchProductById = async (id) => {
  const { data } = await API.get(`/products/${id}`);
  return data;
};

export const fetchCategories = async () => {
  const { data } = await API.get('/products/categories');
  return data;
};
