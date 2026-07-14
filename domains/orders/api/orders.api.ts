import type { OrderDto } from '../types/orders.types';

const MOCK_ORDERS: OrderDto[] = [
  { id: 'ORD-001', customer: 'Alice Johnson', status: 'delivered', total: 249.99, items: 3, date: '2025-06-01' },
  { id: 'ORD-002', customer: 'Bob Chen', status: 'shipped', total: 89.50, items: 1, date: '2025-06-03' },
  { id: 'ORD-003', customer: 'Carol Martinez', status: 'processing', total: 1340.00, items: 7, date: '2025-06-05' },
  { id: 'ORD-004', customer: 'David Kim', status: 'pending', total: 59.99, items: 2, date: '2025-06-07' },
  { id: 'ORD-005', customer: 'Emma Wilson', status: 'delivered', total: 475.00, items: 4, date: '2025-06-08' },
  { id: 'ORD-006', customer: 'Frank Garcia', status: 'cancelled', total: 120.00, items: 1, date: '2025-06-09' },
  { id: 'ORD-007', customer: 'Grace Lee', status: 'shipped', total: 899.99, items: 5, date: '2025-06-10' },
  { id: 'ORD-008', customer: 'Henry Patel', status: 'delivered', total: 35.00, items: 1, date: '2025-06-11' },
  { id: 'ORD-009', customer: 'Ivy Thompson', status: 'processing', total: 2100.50, items: 12, date: '2025-06-12' },
  { id: 'ORD-010', customer: 'Jack Robinson', status: 'pending', total: 199.99, items: 2, date: '2025-06-13' },
  { id: 'ORD-011', customer: 'Karen Nguyen', status: 'delivered', total: 550.00, items: 3, date: '2025-06-14' },
  { id: 'ORD-012', customer: 'Leo Brown', status: 'shipped', total: 79.99, items: 1, date: '2025-06-15' },
  { id: 'ORD-013', customer: 'Mia Taylor', status: 'processing', total: 320.00, items: 4, date: '2025-06-16' },
  { id: 'ORD-014', customer: 'Nathan Davis', status: 'cancelled', total: 45.00, items: 1, date: '2025-06-17' },
  { id: 'ORD-015', customer: 'Olivia White', status: 'delivered', total: 1250.00, items: 8, date: '2025-06-18' },
  { id: 'ORD-016', customer: 'Paul Anderson', status: 'pending', total: 399.99, items: 3, date: '2025-06-19' },
  { id: 'ORD-017', customer: 'Quinn Harris', status: 'shipped', total: 165.00, items: 2, date: '2025-06-20' },
  { id: 'ORD-018', customer: 'Rachel Scott', status: 'delivered', total: 88.50, items: 1, date: '2025-06-21' },
];

export const ordersApi = {
  getAll: async (): Promise<OrderDto[]> => MOCK_ORDERS,
};
