import api from "./api";
import type { Product } from "../types/product";

interface ProductsResponse {
  products: Product[];
}

export async function getAllProducts(): Promise<Product[]> {
  const response = await api.get<ProductsResponse>("/products");
  return response.data.products;
}

export async function getProductById(id: number): Promise<Product> {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
}

export async function getCategories(): Promise<string[]> {
  const response = await api.get<string[]>("/products/category-list");
  return response.data;
}