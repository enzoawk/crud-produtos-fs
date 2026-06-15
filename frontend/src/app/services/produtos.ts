import { api } from './api';

export type Produto = {
  id: number;
  nome: string;
  preco: string | number;
  quantidade: number;
  createdAt: string;
  updatedAt: string;
};

export type ProdutoFormData = {
  nome: string;
  preco: number;
  quantidade: number;
};

export async function listarProdutos() {
  const response = await api.get<Produto[]>('/produtos');
  return response.data;
}

export async function criarProduto(data: ProdutoFormData) {
  const response = await api.post<Produto>('/produtos', data);
  return response.data;
}

export async function atualizarProduto(id: number, data: ProdutoFormData) {
  const response = await api.put<Produto>(`/produtos/${id}`, data);
  return response.data;
}

export async function excluirProduto(id: number) {
  const response = await api.delete<{ message: string }>(`/produtos/${id}`);
  return response.data;
}