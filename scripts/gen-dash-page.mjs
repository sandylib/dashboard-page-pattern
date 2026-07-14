#!/usr/bin/env node

/**
 * Dashboard Management Page Generator
 *
 * Scaffolds a complete dashboard management page following the
 * CLI-ready pattern (management component, hooks/, table/).
 *
 * Usage:
 *   dashboard-page <domain-name>
 *   npm run gen:dash-page -- <domain-name>
 *   node scripts/gen-dash-page.mjs <domain-name> --dry-run
 */

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

const c = {
  green: (s) => `\x1b[32m${s}\x1b[0m`,
  yellow: (s) => `\x1b[33m${s}\x1b[0m`,
  red: (s) => `\x1b[31m${s}\x1b[0m`,
  cyan: (s) => `\x1b[36m${s}\x1b[0m`,
  bold: (s) => `\x1b[1m${s}\x1b[0m`,
  dim: (s) => `\x1b[2m${s}\x1b[0m`,
};

// ---------------------------------------------------------------------------
// CLI parsing
// ---------------------------------------------------------------------------
const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('--')));
const positional = args.filter((a) => !a.startsWith('--'));
const DRY_RUN = flags.has('--dry-run');
const FORCE = flags.has('--force');
const HELP = flags.has('--help') || flags.has('-h');
const domainInput = positional[0];

const RESERVED = new Set([
  'shared', 'layout', 'core', 'app', 'domains', 'features', 'components',
  'hooks', 'utils', 'types', 'constants', 'providers', 'stores',
]);

function fail(msg) {
  console.error(`\n${c.red('Error:')} ${msg}\n`);
  process.exit(1);
}

function usage() {
  console.log(`
${c.bold('Dashboard Management Page Generator')}

${c.cyan('Usage:')}
  dashboard-page <domain-name>
  dashboard-page <domain-name> --dry-run
  dashboard-page <domain-name> --force
  npm run gen:dash-page -- <domain-name>
  node scripts/gen-dash-page.mjs <domain-name> --dry-run

${c.cyan('Examples:')}
  dashboard-page products
  dashboard-page media-assets
  dashboard-page products --dry-run

${c.cyan('Options:')}
  --dry-run   Preview files without writing
  --force     Overwrite existing files
  --help      Show this help message
`);
}

if (HELP || !domainInput) {
  usage();
  process.exit(HELP ? 0 : 1);
}

if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(domainInput)) {
  fail(`"${domainInput}" is not valid kebab-case. Use lowercase letters, numbers, and hyphens (e.g. "media-assets").`);
}

if (RESERVED.has(domainInput)) {
  fail(`"${domainInput}" is a reserved name. Choose a different domain name.`);
}

// ---------------------------------------------------------------------------
// Name derivation
// ---------------------------------------------------------------------------
function toPascal(kebab) {
  return kebab.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('');
}
function toCamel(kebab) {
  const p = toPascal(kebab);
  return p.charAt(0).toLowerCase() + p.slice(1);
}
function toScreamingSnake(kebab) {
  return kebab.toUpperCase().replace(/-/g, '_');
}
function toHuman(kebab) {
  return kebab.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

const domain = domainInput;
const Domain = toPascal(domain);
const domainCamel = toCamel(domain);
const DOMAIN = toScreamingSnake(domain);
const domainHuman = toHuman(domain);
const DomainSingular = Domain.endsWith('s') ? Domain.slice(0, -1) : Domain;
const domainHumanLower = domainHuman.toLowerCase();

console.log(`\n${c.bold('Dashboard Management Page Generator')}`);
console.log(`${c.dim('Project:')} ${ROOT}`);
console.log(`${c.dim('Domain:')} ${domain}`);
console.log(`${c.dim('Pascal:')} ${Domain}  ${c.dim('Camel:')} ${domainCamel}  ${c.dim('Upper:')} ${DOMAIN}`);
console.log(`${c.dim('Human:')}  ${domainHuman}  ${c.dim('Singular:')} ${DomainSingular}`);
if (DRY_RUN) console.log(`\n${c.yellow('DRY RUN')} — no files will be written.\n`);

// ---------------------------------------------------------------------------
// Paths
// ---------------------------------------------------------------------------
const featureDir = path.join(ROOT, 'features', 'dashboard', 'ui', domain);
const routeDir = path.join(ROOT, 'app', domain);
const domainDir = path.join(ROOT, 'domains', domain);

function relativeToRoot(filePath) {
  return path.relative(ROOT, filePath);
}

function ensureTargetFile(filePath, description) {
  if (!fs.existsSync(filePath)) {
    fail(`Missing ${description}: ${relativeToRoot(filePath)}\nRun this command from a compatible feature-based Next.js app root.`);
  }
}

// ---------------------------------------------------------------------------
// Templates
// ---------------------------------------------------------------------------

const managementTpl = `'use client';

import { DataTable } from '@sandylib27/react-ag-datatable';
import type { ${Domain}Dto } from '@/domains/${domain}';
import { use${Domain}Management } from './hooks/use${Domain}Management';
import { use${DomainSingular}Columns } from './table/use${DomainSingular}Columns';

export function ${Domain}Management() {
  const { data, isLoading, handleEdit, handleDelete } = use${Domain}Management();
  const columns = use${DomainSingular}Columns({ onEdit: handleEdit, onDelete: handleDelete });

  if (isLoading) {
    return <div className="p-8 text-muted">Loading ${domainHumanLower}...</div>;
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">${domainHuman}</h1>
        <p className="text-sm text-muted">Manage ${domainHumanLower} entries.</p>
      </div>
      <DataTable<${Domain}Dto>
        data={data}
        columns={columns}
        enableSorting
        enableColumnFilter
        enableColumnMenu
        pagination
        pageSize={10}
        hoverable
        bordered
      />
    </div>
  );
}
`;

const hookTpl = `'use client';

import { use${Domain}, type ${Domain}Dto } from '@/domains/${domain}';

export function use${Domain}Management() {
  const { data, isLoading, refetch } = use${Domain}();

  const handleEdit = (row: ${Domain}Dto) => {
    console.log('Edit ${domainCamel}:', row.id);
  };

  const handleDelete = (row: ${Domain}Dto) => {
    console.log('Delete ${domainCamel}:', row.id);
  };

  return {
    data,
    isLoading,
    refetch,
    handleEdit,
    handleDelete,
  };
}
`;

const columnsTpl = `'use client';

import { useMemo } from 'react';
import type { ColDef } from '@sandylib27/react-ag-datatable';
import type { ${Domain}Dto } from '@/domains/${domain}';
import { ${DomainSingular}ActionsMenu } from './${DomainSingular}ActionsMenu';

interface Use${DomainSingular}ColumnsArgs {
  onEdit: (row: ${Domain}Dto) => void;
  onDelete: (row: ${Domain}Dto) => void;
}

export function use${DomainSingular}Columns({ onEdit, onDelete }: Use${DomainSingular}ColumnsArgs) {
  return useMemo((): ColDef<${Domain}Dto>[] => [
    {
      field: 'name',
      headerName: 'Name',
      cellRenderer: (params: { value: string }) => (
        <span className="font-medium text-foreground">{params.value}</span>
      ),
    },
    {
      colId: 'actions',
      headerName: '',
      sortable: false,
      filter: false,
      maxWidth: 60,
      cellStyle: { overflow: 'visible' },
      cellRenderer: (params: { data: ${Domain}Dto }) => {
        if (!params.data) return null;
        return (
          <${DomainSingular}ActionsMenu
            row={params.data}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        );
      },
    },
  ], [onEdit, onDelete]);
}
`;

const actionsMenuTpl = `'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import type { ${Domain}Dto } from '@/domains/${domain}';

interface ${DomainSingular}ActionsMenuProps {
  row: ${Domain}Dto;
  onEdit: (row: ${Domain}Dto) => void;
  onDelete: (row: ${Domain}Dto) => void;
}

interface MenuPosition {
  top: number;
  left: number;
}

export function ${DomainSingular}ActionsMenu({ row, onEdit, onDelete }: ${DomainSingular}ActionsMenuProps) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<MenuPosition | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const updatePosition = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;

      setPosition({
        top: rect.bottom + 4,
        left: Math.min(rect.right - 144, window.innerWidth - 152),
      });
    };

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };

    updatePosition();
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [open]);

  const handleToggle = () => {
    setOpen((current) => !current);
  };

  const menu = open && position
    ? createPortal(
        <div
          ref={menuRef}
          className="fixed z-50 w-36 rounded-lg border border-border bg-background py-1 shadow-lg"
          style={{ top: position.top, left: position.left }}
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
      className="flex h-full items-center justify-end"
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
`;

const routePageTpl = `import { ${Domain}Management } from '@/features/dashboard/ui/${domain}/${Domain}Management';

export default function ${Domain}Page() {
  return <${Domain}Management />;
}
`;

const domainStubTpl = `'use client';

import { useState, useEffect, useCallback } from 'react';

// TODO: Replace with actual API types and hooks when endpoints are ready

export interface ${Domain}Dto {
  id: string;
  name: string;
}

const MOCK_DATA: ${Domain}Dto[] = [
  { id: '1', name: 'Sample ${DomainSingular} 1' },
  { id: '2', name: 'Sample ${DomainSingular} 2' },
  { id: '3', name: 'Sample ${DomainSingular} 3' },
];

export function use${Domain}() {
  const [data, setData] = useState<${Domain}Dto[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise((r) => setTimeout(r, 300));
    setData(MOCK_DATA);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, isLoading, refetch: fetchData };
}
`;

// ---------------------------------------------------------------------------
// File operations
// ---------------------------------------------------------------------------
const filesToCreate = [
  { rel: `${Domain}Management.tsx`, dir: featureDir, content: managementTpl },
  { rel: `hooks/use${Domain}Management.ts`, dir: featureDir, content: hookTpl },
  { rel: `table/use${DomainSingular}Columns.tsx`, dir: featureDir, content: columnsTpl },
  { rel: `table/${DomainSingular}ActionsMenu.tsx`, dir: featureDir, content: actionsMenuTpl },
  { rel: 'page.tsx', dir: routeDir, content: routePageTpl },
  { rel: 'index.ts', dir: domainDir, content: domainStubTpl },
];

if (fs.existsSync(featureDir) && !FORCE) {
  fail(`Feature folder already exists: ${relativeToRoot(featureDir)}\nUse --force to overwrite.`);
}

// ---------------------------------------------------------------------------
// Append operations
// ---------------------------------------------------------------------------
const NAV_ITEMS_PATH = path.join(ROOT, 'features', 'dashboard', 'ui', 'layout', 'nav-items.ts');
const QUERY_KEYS_PATH = path.join(ROOT, 'core', 'constants', 'query-keys.ts');

ensureTargetFile(NAV_ITEMS_PATH, 'sidebar nav file');
ensureTargetFile(QUERY_KEYS_PATH, 'query keys file');

function appendToNavItems() {
  const content = fs.readFileSync(NAV_ITEMS_PATH, 'utf-8');
  const newEntry = `  { label: '${domainHuman}', icon: 'file-text', href: '/${domain}' },`;

  if (content.includes(`'/${domain}'`)) {
    return { skipped: true, reason: 'already exists' };
  }

  const updated = content.replace(
    /(export const NAV_ITEMS: NavItem\[\] = \[[\s\S]*?)(^\];)/m,
    `$1${newEntry}\n$2`,
  );

  if (updated === content) {
    fail(`Could not append nav item. Expected "export const NAV_ITEMS: NavItem[] = [...]" in ${relativeToRoot(NAV_ITEMS_PATH)}.`);
  }

  return { content: updated };
}

function appendToQueryKeys() {
  const content = fs.readFileSync(QUERY_KEYS_PATH, 'utf-8');
  const newKey = `  ${DOMAIN}: ['${domain}'] as const,`;

  if (content.includes(`${DOMAIN}:`)) {
    return { skipped: true, reason: 'already exists' };
  }

  const updated = content.replace(
    /^(\} as const;)/m,
    `${newKey}\n$1`,
  );

  if (updated === content) {
    fail(`Could not append query key. Expected "} as const;" in ${relativeToRoot(QUERY_KEYS_PATH)}.`);
  }

  return { content: updated };
}

// ---------------------------------------------------------------------------
// Execute
// ---------------------------------------------------------------------------
const created = [];
const modified = [];
const skipped = [];

for (const file of filesToCreate) {
  const fullPath = path.join(file.dir, file.rel);
  const relPath = relativeToRoot(fullPath);

  if (fs.existsSync(fullPath) && !FORCE) {
    skipped.push({ path: relPath, reason: 'exists' });
    continue;
  }

  if (DRY_RUN) {
    created.push(relPath);
  } else {
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, file.content, 'utf-8');
    created.push(relPath);
  }
}

const appendOps = [
  { name: 'nav-items.ts', path: NAV_ITEMS_PATH, fn: appendToNavItems },
  { name: 'query-keys.ts', path: QUERY_KEYS_PATH, fn: appendToQueryKeys },
];

for (const op of appendOps) {
  const relPath = relativeToRoot(op.path);
  const result = op.fn();

  if (result.skipped) {
    skipped.push({ path: relPath, reason: result.reason });
  } else if (DRY_RUN) {
    modified.push(relPath);
  } else {
    fs.writeFileSync(op.path, result.content, 'utf-8');
    modified.push(relPath);
  }
}

// ---------------------------------------------------------------------------
// Summary
// ---------------------------------------------------------------------------
console.log(`\n${c.bold('Summary')}\n`);

if (created.length > 0) {
  console.log(c.green(`  Created (${created.length}):`));
  for (const p of created) console.log(`    ${c.green('+')} ${p}`);
}

if (modified.length > 0) {
  console.log(c.yellow(`\n  Modified (${modified.length}):`));
  for (const p of modified) console.log(`    ${c.yellow('~')} ${p}`);
}

if (skipped.length > 0) {
  console.log(c.dim(`\n  Skipped (${skipped.length}):`));
  for (const s of skipped) console.log(`    ${c.dim('-')} ${s.path} (${s.reason})`);
}

console.log(`\n${c.bold('Next steps:')}`);
console.log(`  1. Replace the domain stub: ${c.cyan(`domains/${domain}/index.ts`)}`);
console.log(`  2. Add columns: ${c.cyan(`features/dashboard/ui/${domain}/table/use${DomainSingular}Columns.tsx`)}`);
console.log(`  3. Register icon: ${c.cyan(`features/dashboard/ui/layout/SidebarIcon.tsx`)}`);
console.log(`  4. Verify: ${c.cyan('npx tsc --noEmit')}`);
console.log('');
