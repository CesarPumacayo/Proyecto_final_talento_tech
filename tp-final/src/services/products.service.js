import * as productsModel from '../models/products.model.js';

export const getAllProducts = async () => {
  return await productsModel.findAll();
};

export const getProductById = async (id) => {
  return await productsModel.findById(id);
};

export const createProduct = async (productData) => {
  return await productsModel.create(productData);
};

export const deleteProduct = async (id) => {
  return await productsModel.remove(id);
};