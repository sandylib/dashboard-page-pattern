'use client';

import { useState, useEffect, useCallback } from 'react';
import { ordersApi } from '../api/orders.api';
import type { OrderDto } from '../types/orders.types';

export function useOrders() {
  const [data, setData] = useState<OrderDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    setIsLoading(true);
    try {
      const result = await ordersApi.getAll();
      setData(result);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return { data, isLoading, refetch: fetchOrders };
}
