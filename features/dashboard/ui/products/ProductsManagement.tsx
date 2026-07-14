'use client';

import { DataTable } from '@sandylib27/react-ag-datatable';
import type { ProductsDto } from '@/domains/products';
import { useProductsManagement } from './hooks/useProductsManagement';
import { useProductColumns } from './table/useProductColumns';

export function ProductsManagement() {
  const { data, isLoading, handleEdit, handleDelete } = useProductsManagement();
  const columns = useProductColumns({ onEdit: handleEdit, onDelete: handleDelete });

  if (isLoading) {
    return <div className="p-8 text-muted">Loading products...</div>;
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Products</h1>
        <p className="text-sm text-muted">Browse inventory, manage stock levels, and update product details.</p>
      </div>
      <DataTable<ProductsDto>
        data={data}
        columns={columns}
        enableSorting
        enableColumnFilter
        enableColumnMenu
        enableExport
        exportFileName="products"
        pagination
        pageSize={10}
        hoverable
        bordered
      />
    </div>
  );
}
