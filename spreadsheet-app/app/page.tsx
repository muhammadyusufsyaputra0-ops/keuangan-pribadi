"use client";

import { useState } from 'react';
import Chart from './components/Chart';
import DataTable from './components/DataTable';

export default function Home() {
  const [selectedMonth, setSelectedMonth] = useState('April');
  const [selectedYear, setSelectedYear] = useState('2025');

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const years = ['2023', '2024', '2025', '2026'];

  // Data untuk charts
  const pemasukanData = [
    { name: 'May', value: 5000000 },
    { name: 'June', value: 5000000 },
    { name: 'July', value: 0 },
    { name: 'Aug', value: 5350000 },
    { name: 'Sep', value: 6000000 },
    { name: 'Oct', value: 10000000 },
  ];

  const pengeluaranData = [
    { name: 'May', value: 0 },
    { name: 'June', value: 0 },
    { name: 'July', value: 4500000 },
    { name: 'Aug', value: 8220000 },
    { name: 'Sep', value: 0 },
    { name: 'Oct', value: 39728797 },
    { name: 'Nov', value: 0 },
    { name: 'Dec', value: 2000000 },
  ];

  const cashFlowData = [
    { name: 'July', value: 49000000 },
    { name: 'Aug', value: 43780000 },
    { name: 'Sep', value: 64271203 },
  ];

  // Data untuk tabel Overview
  const overviewColumns = ['April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December', 'January', 'February', 'March'];
  const [overviewRows, setOverviewRows] = useState([
    {
      kategori: 'Pemasukan',
      cells: {
        'April': 0, 'May': 0, 'June': 0, 'July': 0, 'August': 53500000,
        'September': 82000000, 'October': 100000000, 'November': 0, 'December': 0,
        'January': 0, 'February': 0, 'March': 0
      }
    },
    {
      kategori: 'Pengeluaran',
      cells: {
        'April': 0, 'May': 0, 'June': 0, 'July': 0, 'August': 4500000,
        'September': 8220000, 'October': 39728797, 'November': 0, 'December': 2000000,
        'January': 0, 'February': 0, 'March': 0
      }
    },
    {
      kategori: 'Arus Kas',
      cells: {
        'April': 0, 'May': 0, 'June': 0, 'July': 0, 'August': 49000000,
        'September': 43780000, 'October': 64271203, 'November': 0, 'December': -2000000,
        'January': 0, 'February': 0, 'March': 0
      }
    }
  ]);

  // Data untuk tabel Pemasukan Bulanan
  const pemasukanColumns = ['April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December', 'January', 'February', 'March'];
  const [pemasukanRows, setPemasukanRows] = useState([
    {
      kategori: 'Gaji / Pendapatan Utama',
      cells: {
        'April': 0, 'May': 0, 'June': 0, 'July': 0, 'August': 50000000,
        'September': 60000000, 'October': 100000000, 'November': 0, 'December': 0,
        'January': 0, 'February': 0, 'March': 0
      }
    },
    {
      kategori: 'Bonus',
      cells: {
        'April': 0, 'May': 0, 'June': 0, 'July': 0, 'August': 0,
        'September': 2000000, 'October': 0, 'November': 0, 'December': 0,
        'January': 0, 'February': 0, 'March': 0
      }
    },
    {
      kategori: 'Komisi / Freelance',
      cells: {
        'April': 0, 'May': 0, 'June': 0, 'July': 0, 'August': 3500000,
        'September': 0, 'October': 4000000, 'November': 0, 'December': 0,
        'January': 0, 'February': 0, 'March': 7500000
      }
    },
    {
      kategori: 'Penjualan Produk',
      cells: {
        'April': 0, 'May': 0, 'June': 0, 'July': 0, 'August': 0,
        'September': 0, 'October': 0, 'November': 0, 'December': 0,
        'January': 0, 'February': 0, 'March': 0
      }
    },
    {
      kategori: 'Investasi / Dividen',
      cells: {
        'April': 0, 'May': 0, 'June': 0, 'July': 0, 'August': 0,
        'September': 0, 'October': 0, 'November': 0, 'December': 0,
        'January': 0, 'February': 0, 'March': 0
      }
    },
    {
      kategori: 'Bunga Tabungan',
      cells: {
        'April': 0, 'May': 0, 'June': 0, 'July': 0, 'August': 0,
        'September': 0, 'October': 0, 'November': 0, 'December': 0,
        'January': 0, 'February': 0, 'March': 0
      }
    },
    {
      kategori: 'Uang Sewa Properti',
      cells: {
        'April': 0, 'May': 0, 'June': 0, 'July': 0, 'August': 0,
        'September': 0, 'October': 0, 'November': 0, 'December': 0,
        'January': 0, 'February': 0, 'March': 0
      }
    },
    {
      kategori: 'Hadiah / Reward',
      cells: {
        'April': 0, 'May': 0, 'June': 0, 'July': 0, 'August': 0,
        'September': 0, 'October': 0, 'November': 0, 'December': 0,
        'January': 0, 'February': 0, 'March': 0
      }
    },
    {
      kategori: 'Refund / Pengembalian Dana',
      cells: {
        'April': 0, 'May': 0, 'June': 0, 'July': 0, 'August': 0,
        'September': 0, 'October': 0, 'November': 0, 'December': 0,
        'January': 0, 'February': 0, 'March': 0
      }
    },
    {
      kategori: 'Lain-lain (Pemasukan Tambahan)',
      cells: {
        'April': 0, 'May': 0, 'June': 0, 'July': 0, 'August': 0,
        'September': 0, 'October': 0, 'November': 0, 'December': 0,
        'January': 0, 'February': 0, 'March': 0
      }
    }
  ]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-blue-200 rounded-lg p-6 mb-6">
          <h1 className="text-2xl font-bold mb-4">Laporan Pemasukan & Pengeluaran</h1>
          <div className="flex gap-4">
            <div className="bg-yellow-100 px-4 py-2 rounded">
              <label className="font-semibold mr-2">Mulai Bulan:</label>
              <select 
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="bg-white border border-gray-300 rounded px-2 py-1"
              >
                {months.map(month => (
                  <option key={month} value={month}>{month}</option>
                ))}
              </select>
            </div>
            <div className="bg-yellow-100 px-4 py-2 rounded">
              <label className="font-semibold mr-2">Mulai Tahun:</label>
              <select 
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="bg-white border border-gray-300 rounded px-2 py-1"
              >
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Chart title="Pemasukan" data={pemasukanData} color="#82ca9d" />
          <Chart title="Pengeluaran" data={pengeluaranData} color="#ff6b6b" />
          <Chart title="Cash Flow" data={cashFlowData} color="#d4a5a5" />
        </div>

        {/* Overview Table */}
        <DataTable
          title="OVERVIEW"
          rows={overviewRows}
          columns={overviewColumns}
          bgColor="bg-blue-400"
        />

        {/* Pemasukan Bulanan Table */}
        <DataTable
          title="PEMASUKAN BULANAN"
          rows={pemasukanRows}
          columns={pemasukanColumns}
          bgColor="bg-green-600"
        />
      </div>
    </div>
  );
}
