'use client';

import { useMemo } from 'react';
import type { ColDef } from '@sandylib27/react-ag-datatable';
import type { OrderDto } from '@/domains/orders';
import { OrderActionsMenu } from './OrderActionsMenu';

const STATUS_COLORS: Record<OrderDto['status'], string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

interface UseOrderColumnsArgs {
  onEdit: (row: OrderDto) => void;
  onDelete: (row: OrderDto) => void;
}

export function useOrderColumns({ onEdit, onDelete }: UseOrderColumnsArgs) {
  return useMemo((): ColDef<OrderDto>[] => [
    {
      field: 'id',
      headerName: 'Order ID',
      maxWidth: 120,
      cellRenderer: (params: { value: string }) => (
        <span className="font-medium text-foreground">{params.value}</span>
      ),
    },
    { field: 'customer', headerName: 'Customer' },
    {
      field: 'status',
      headerName: 'Status',
      maxWidth: 140,
      cellRenderer: (params: { value: OrderDto['status'] }) => (
        <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium capitalize ${STATUS_COLORS[params.value] ?? ''}`}>
          {params.value}
        </span>
      ),
    },
    {
      field: 'total',
      headerName: 'Total',
      type: 'numericColumn',
      maxWidth: 120,
      valueFormatter: (params) => `$${params.value?.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
    },
    {
      field: 'items',
      headerName: 'Items',
      type: 'numericColumn',
      maxWidth: 80,
    },
    {
      field: 'date',
      headerName: 'Date',
      maxWidth: 130,
    },
    {
      colId: 'actions',
      headerName: '',
      sortable: false,
      filter: false,
      maxWidth: 60,
      cellStyle: { overflow: 'visible' },
      cellRenderer: (params: { data: OrderDto }) => {
        if (!params.data) return null;
        return (
          <OrderActionsMenu
            row={params.data}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        );
      },
    },
  ], [onEdit, onDelete]);
}
