'use client';

import { useState, useEffect, useCallback } from 'react';

export interface ProductsDto {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: 'active' | 'draft' | 'archived';
}

const MOCK_DATA: ProductsDto[] = [
  { id: 'PRD-001', name: 'Wireless Mouse', sku: 'WM-100', category: 'Electronics', price: 29.99, stock: 150, status: 'active' },
  { id: 'PRD-002', name: 'Mechanical Keyboard', sku: 'MK-200', category: 'Electronics', price: 89.99, stock: 75, status: 'active' },
  { id: 'PRD-003', name: 'USB-C Hub', sku: 'UH-300', category: 'Accessories', price: 45.00, stock: 200, status: 'active' },
  { id: 'PRD-004', name: 'Monitor Stand', sku: 'MS-400', category: 'Furniture', price: 65.00, stock: 30, status: 'active' },
  { id: 'PRD-005', name: 'Webcam HD', sku: 'WC-500', category: 'Electronics', price: 79.99, stock: 0, status: 'archived' },
  { id: 'PRD-006', name: 'Desk Lamp', sku: 'DL-600', category: 'Furniture', price: 39.99, stock: 120, status: 'active' },
  { id: 'PRD-007', name: 'Cable Management Kit', sku: 'CM-700', category: 'Accessories', price: 15.99, stock: 300, status: 'active' },
  { id: 'PRD-008', name: 'Ergonomic Chair', sku: 'EC-800', category: 'Furniture', price: 549.00, stock: 12, status: 'active' },
  { id: 'PRD-009', name: 'Noise Cancelling Headphones', sku: 'NH-900', category: 'Electronics', price: 199.99, stock: 45, status: 'active' },
  { id: 'PRD-010', name: 'Laptop Sleeve', sku: 'LS-010', category: 'Accessories', price: 24.99, stock: 180, status: 'active' },
  { id: 'PRD-011', name: 'Standing Desk Converter', sku: 'SD-011', category: 'Furniture', price: 299.00, stock: 8, status: 'draft' },
  { id: 'PRD-012', name: 'Portable Charger', sku: 'PC-012', category: 'Electronics', price: 35.00, stock: 95, status: 'active' },
  { id: 'PRD-013', name: 'Screen Protector Pack', sku: 'SP-013', category: 'Accessories', price: 12.99, stock: 500, status: 'active' },
  { id: 'PRD-014', name: 'Smart Speaker', sku: 'SS-014', category: 'Electronics', price: 149.00, stock: 0, status: 'archived' },
  { id: 'PRD-015', name: 'Whiteboard Markers Set', sku: 'WM-015', category: 'Office Supplies', price: 8.99, stock: 400, status: 'active' },
];

export function useProducts() {
  const [data, setData] = useState<ProductsDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 300));
    setData(MOCK_DATA);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, isLoading, refetch: fetchData };
}
