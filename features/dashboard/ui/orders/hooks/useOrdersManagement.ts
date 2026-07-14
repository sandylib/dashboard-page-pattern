'use client';

import { useOrders, type OrderDto } from '@/domains/orders';

export function useOrdersManagement() {
  const { data, isLoading, refetch } = useOrders();

  const handleEdit = (row: OrderDto) => {
    console.log('Edit order:', row.id);
  };

  const handleDelete = (row: OrderDto) => {
    console.log('Delete order:', row.id);
  };

  return {
    data,
    isLoading,
    refetch,
    handleEdit,
    handleDelete,
  };
}
