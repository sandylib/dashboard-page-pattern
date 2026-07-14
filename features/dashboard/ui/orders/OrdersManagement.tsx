'use client';

import { DataTable } from '@sandylib27/react-ag-datatable';
import type { OrderDto } from '@/domains/orders';
import { useOrdersManagement } from './hooks/useOrdersManagement';
import { useOrderColumns } from './table/useOrderColumns';

export function OrdersManagement() {
  const { data, isLoading, handleEdit, handleDelete } = useOrdersManagement();
  const columns = useOrderColumns({ onEdit: handleEdit, onDelete: handleDelete });

  if (isLoading) {
    return <div className="p-8 text-muted">Loading orders...</div>;
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Orders</h1>
        <p className="text-sm text-muted">Manage customer orders, track status, and review order history.</p>
      </div>
      <DataTable<OrderDto>
        data={data}
        columns={columns}
        enableSorting
        enableColumnFilter
        enableColumnMenu
        enableExport
        exportFileName="orders"
        pagination
        pageSize={10}
        hoverable
        bordered
      />
    </div>
  );
}
