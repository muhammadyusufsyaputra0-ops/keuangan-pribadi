"use client";

import { useState } from 'react';

interface CellData {
  [key: string]: number;
}

interface RowData {
  kategori: string;
  cells: CellData;
}

interface DataTableProps {
  title: string;
  rows: RowData[];
  columns: string[];
  bgColor: string;
  onDataChange?: (rows: RowData[]) => void;
}

export default function DataTable({ title, rows: initialRows, columns, bgColor, onDataChange }: DataTableProps) {
  const [rows, setRows] = useState<RowData[]>(initialRows);

  const formatCurrency = (value: number) => {
    if (value === 0) return 'IDR 0.00';
    return `IDR ${value.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const handleCellChange = (rowIndex: number, column: string, value: string) => {
    const numValue = parseFloat(value.replace(/[^0-9.-]/g, '')) || 0;
    const newRows = [...rows];
    newRows[rowIndex].cells[column] = numValue;
    setRows(newRows);
    if (onDataChange) {
      onDataChange(newRows);
    }
  };

  const calculateTotal = (column: string) => {
    return rows.reduce((sum, row) => sum + (row.cells[column] || 0), 0);
  };

  const calculateAverage = (column: string) => {
    const total = calculateTotal(column);
    const count = rows.filter(row => row.cells[column] && row.cells[column] !== 0).length;
    return count > 0 ? total / count : 0;
  };

  return (
    <div className="mt-6 overflow-x-auto">
      <div className={`${bgColor} text-white text-center py-3 font-semibold text-lg`}>
        {title}
      </div>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 px-4 py-2 text-left">Kategori</th>
            {columns.map((col) => (
              <th key={col} className="border border-gray-300 px-4 py-2 text-center">{col}</th>
            ))}
            <th className="border border-gray-300 px-4 py-2 text-center">Jumlah</th>
            <th className="border border-gray-300 px-4 py-2 text-center">Rata-rata</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => {
            const rowTotal = columns.reduce((sum, col) => sum + (row.cells[col] || 0), 0);
            const rowAverage = rowTotal / columns.length;
            
            return (
              <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="border border-gray-300 px-4 py-2 font-medium">{row.kategori}</td>
                {columns.map((col) => (
                  <td key={col} className="border border-gray-300 px-2 py-1">
                    <input
                      type="text"
                      value={row.cells[col] === 0 ? 'IDR' : formatCurrency(row.cells[col] || 0)}
                      onChange={(e) => handleCellChange(rowIndex, col, e.target.value)}
                      className="w-full px-2 py-1 text-right bg-transparent focus:outline-none focus:bg-blue-50"
                    />
                  </td>
                ))}
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold bg-yellow-50">
                  {formatCurrency(rowTotal)}
                </td>
                <td className="border border-gray-300 px-4 py-2 text-right font-semibold bg-yellow-50">
                  {formatCurrency(rowAverage)}
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="bg-gray-300 font-bold">
            <td className="border border-gray-300 px-4 py-2">Total</td>
            {columns.map((col) => (
              <td key={col} className="border border-gray-300 px-4 py-2 text-right">
                {formatCurrency(calculateTotal(col))}
              </td>
            ))}
            <td className="border border-gray-300 px-4 py-2 text-right">
              {formatCurrency(columns.reduce((sum, col) => sum + calculateTotal(col), 0))}
            </td>
            <td className="border border-gray-300 px-4 py-2 text-right">
              {formatCurrency(columns.reduce((sum, col) => sum + calculateAverage(col), 0) / columns.length)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
