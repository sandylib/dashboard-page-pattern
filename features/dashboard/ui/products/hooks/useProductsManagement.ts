'use client';

import { useProducts, type ProductsDto } from '@/domains/products';

export function useProductsManagement() {
  const { data, isLoading, refetch } = useProducts();

  const handleEdit = (row: ProductsDto) => {
    console.log('Edit products:', row.id);
  };

  const handleDelete = (row: ProductsDto) => {
    console.log('Delete products:', row.id);
  };

  return {
    data,
    isLoading,
    refetch,
    handleEdit,
    handleDelete,
  };
}
