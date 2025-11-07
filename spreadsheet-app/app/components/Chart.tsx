"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ChartProps {
  title: string;
  data: { name: string; value: number }[];
  color: string;
}

export default function Chart({ title, data, color }: ChartProps) {
  return (
    <div className="bg-white border border-gray-300 rounded-lg p-4">
      <h3 className="text-center font-semibold text-lg mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip formatter={(value) => `IDR ${Number(value).toLocaleString('id-ID')}`} />
          <Bar dataKey="value" fill={color} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
