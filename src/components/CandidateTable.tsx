'use client';
import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  ColumnDef,
} from '@tanstack/react-table';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { Candidate } from '@/lib/localDB/types';
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  GripVertical,
  Search,
} from 'lucide-react';

const STORAGE_KEY = 'candidate_table_column_order';

export default function CandidateTable({
  jobId,
  candidates,
}: {
  jobId: string;
  candidates: Candidate[];
}) {
  const [globalFilter, setGlobalFilter] = useState('');
  const [sorting, setSorting] = useState<any>([]);
  const [columnOrder, setColumnOrder] = useState<string[]>([]);

  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setColumnOrder(JSON.parse(saved));
    }
  }, []);

  
  useEffect(() => {
    if (columnOrder.length && typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(columnOrder));
    }
  }, [columnOrder]);

  
  if (!candidates.length) {
    return (
      <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-100 mt-6 flex flex-col items-center justify-center text-center">
        <div className="w-44 h-44 mb-4 relative">
          <Image
            src="/images/empty-candidates.svg"
            alt="No candidates illustration"
            fill
            className="object-contain opacity-80"
            priority
          />
        </div>
        <h3 className="text-lg font-semibold text-gray-700">
          No candidates found
        </h3>
        <p className="max-w-sm text-gray-500 text-sm mt-2">
          Share your job vacancies so that more candidates will apply.
        </p>
      </div>
    );
  }

  
  const columns = useMemo<ColumnDef<Candidate>[]>(
    () => [
      {
        id: 'select',
        header: () => (
          <input
            type="checkbox"
            className="rounded text-teal-600 focus:ring-teal-500 border-gray-300"
          />
        ),
        cell: () => (
          <input
            type="checkbox"
            className="rounded text-teal-600 focus:ring-teal-500 border-gray-300"
          />
        ),
        size: 40,
      },
      {
        accessorKey: 'full_name',
        header: 'Full Name',
        cell: ({ row }) => (
          <div className="flex items-center space-x-3">
            <div className="relative w-8 h-8 flex-shrink-0 rounded-full overflow-hidden bg-gray-100">
              <Image
                src={row.original.photo_url || '/images/avatar-placeholder.png'}
                alt={row.original.full_name}
                fill
                className="object-cover"
                sizes="32px"
              />
            </div>
            <span
              className="truncate max-w-[160px]"
              title={row.original.full_name}
            >
              {row.original.full_name}
            </span>
          </div>
        ),
      },
      { accessorKey: 'email', header: 'Email' },
      { accessorKey: 'phone', header: 'Phone' },
      { accessorKey: 'date_of_birth', header: 'Date of Birth' },
      { accessorKey: 'domicile', header: 'Domicile' },
      { accessorKey: 'gender', header: 'Gender' },
      {
        accessorKey: 'linkedin_link',
        header: 'LinkedIn',
        cell: ({ getValue }) => {
          const val = getValue<string>();
          return val ? (
            <a
              href={val}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-600 hover:underline truncate inline-block max-w-[180px]"
            >
              {val.replace(/^https?:\/\//, '')}
            </a>
          ) : (
            <span className="text-gray-400">—</span>
          );
        },
      },
    ],
    []
  );

  
  const table = useReactTable({
    data: candidates,
    columns,
    state: { globalFilter, sorting, columnOrder },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnOrderChange: setColumnOrder,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const sensors = useSensors(useSensor(PointerSensor));

  
  function handleDragEnd(event: any) {
    const { active, over } = event;
    if (active.id !== over?.id) {
      setColumnOrder((prev) => {
        const oldIndex = prev.indexOf(active.id);
        const newIndex = prev.indexOf(over.id);
        const updated = arrayMove(prev, oldIndex, newIndex);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return updated;
      });
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm mt-6 p-4">
      {/* 🔍 Search bar */}
      <div className="flex items-center justify-between mb-4">
        <div className="relative w-64">
          <Search className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search candidates..."
            value={globalFilter ?? ''}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className="pl-10 pr-3 py-2 w-full border rounded-lg text-sm focus:ring-teal-500 focus:border-teal-500"
          />
        </div>
        <div className="text-sm text-gray-500">
          Showing {table.getRowModel().rows.length} of {candidates.length}
        </div>
      </div>

      {/* 🧩 Table */}
      <div className="overflow-x-auto">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <table className="min-w-full text-sm text-gray-700">
            <thead className="bg-gray-50 text-gray-600 uppercase text-xs border-b border-gray-200">
              {table.getHeaderGroups().map((headerGroup) => (
                <SortableContext
                  key={headerGroup.id}
                  items={headerGroup.headers.map((h) => h.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <tr>
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        id={header.id}
                        className="px-4 py-3 text-left select-none whitespace-nowrap cursor-grab"
                        style={{ width: header.column.getSize() }}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        <div className="flex items-center gap-2">
                          <GripVertical className="w-3.5 h-3.5 text-gray-400 cursor-grab" />
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                          <ArrowUpDown className="w-3 h-3 text-gray-400" />
                        </div>
                      </th>
                    ))}
                  </tr>
                </SortableContext>
              ))}
            </thead>
            <tbody className="divide-y divide-gray-100">
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-teal-50 transition duration-100 ease-in-out"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3 truncate max-w-[180px]">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </DndContext>
      </div>

      
      <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
        <div>
          Page {table.getState().pagination.pageIndex + 1} of{' '}
          {table.getPageCount()}
        </div>
        <div className="flex items-center gap-2">
          <button
            className="p-1 rounded hover:bg-gray-100 disabled:opacity-50"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            className="p-1 rounded hover:bg-gray-100 disabled:opacity-50"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
