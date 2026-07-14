'use client';

import { useMemo } from 'react';
import type { ColDef } from '@sandylib27/react-ag-datatable';
import type { ProductsDto } from '@/domains/products';
import { ProductActionsMenu } from './ProductActionsMenu';

const STATUS_COLORS: Record<ProductsDto['status'], string> = {
  active: 'bg-green-100 text-green-800',
  draft: 'bg-yellow-100 text-yellow-800',
  archived: 'bg-gray-100 text-gray-600',
};

interface UseProductColumnsArgs {
  onEdit: (row: ProductsDto) => void;
  onDelete: (row: ProductsDto) => void;
}

export function useProductColumns({ onEdit, onDelete }: UseProductColumnsArgs) {
  return useMemo((): ColDef<ProductsDto>[] => [
    {
      field: 'name',
      headerName: 'Name',
      cellRenderer: (params: { value: string }) => (
        <span className="font-medium text-foreground">{params.value}</span>
      ),
    },
    {
      field: 'sku',
      headerName: 'SKU',
      maxWidth: 110,
    },
    {
      field: 'category',
      headerName: 'Category',
      maxWidth: 140,
    },
    {
      field: 'price',
      headerName: 'Price',
      type: 'numericColumn',
      maxWidth: 110,
      valueFormatter: (params) => `$${params.value?.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
    },
    {
      field: 'stock',
      headerName: 'Stock',
      type: 'numericColumn',
      maxWidth: 90,
      cellRenderer: (params: { value: number }) => (
        <span className={params.value === 0 ? 'text-destructive font-medium' : ''}>
          {params.value}
        </span>
      ),
    },
    {
      field: 'status',
      headerName: 'Status',
      maxWidth: 120,
      cellRenderer: (params: { value: ProductsDto['status'] }) => (
        <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium capitalize ${STATUS_COLORS[params.value] ?? ''}`}>
          {params.value}
        </span>
      ),
    },
    {
      colId: 'actions',
      headerName: '',
      sortable: false,
      filter: false,
      maxWidth: 60,
      cellStyle: { overflow: 'visible' },
      cellRenderer: (params: { data: ProductsDto }) => {
        if (!params.data) return null;
        return (
          <ProductActionsMenu
            row={params.data}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        );
      },
    },
  ], [onEdit, onDelete]);
}
