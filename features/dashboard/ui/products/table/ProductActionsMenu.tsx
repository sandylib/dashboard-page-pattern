'use client';

import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import type { ProductsDto } from '@/domains/products';

interface ProductActionsMenuProps {
  row: ProductsDto;
  onEdit: (row: ProductsDto) => void;
  onDelete: (row: ProductsDto) => void;
}

export function ProductActionsMenu({ row, onEdit, onDelete }: ProductActionsMenuProps) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };

    const updatePosition = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;

      setPosition({
        top: rect.bottom + 4,
        left: Math.min(rect.right - 144, window.innerWidth - 152),
      });
    };

    if (open) {
      updatePosition();
      document.addEventListener('mousedown', handleClickOutside);
      window.addEventListener('resize', updatePosition);
      window.addEventListener('scroll', updatePosition, true);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [open]);

  const handleToggle = () => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) {
      setPosition({
        top: rect.bottom + 4,
        left: Math.min(rect.right - 144, window.innerWidth - 152),
      });
    }
    setOpen((current) => !current);
  };

  const menu = open && position
    ? createPortal(
      <div
        ref={menuRef}
        className="fixed z-50 w-36 rounded-lg border border-border bg-background py-1 shadow-lg"
        style={{ top: position.top, left: position.left }}
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => { onEdit(row); setOpen(false); }}
          className="flex w-full items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-surface-hover"
        >
          <Pencil size={14} />
          Edit
        </button>
        <button
          onClick={() => { onDelete(row); setOpen(false); }}
          className="flex w-full items-center gap-2 px-3 py-2 text-sm text-destructive hover:bg-surface-hover"
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>,
      document.body,
    )
    : null;

  return (
    <div
      className="relative flex h-full items-center justify-end"
      onClick={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
    >
      <button
        ref={triggerRef}
        onClick={handleToggle}
        className="rounded p-1 text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
      >
        <MoreHorizontal size={16} />
      </button>

      {menu}
    </div>
  );
}
