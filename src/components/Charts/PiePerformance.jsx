import React from "react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const COLORS = ["#3B82F6", "#A78BFA", "#F59E0B"];

export default function PiePerformance({ data }) {
  if (!Array.isArray(data)) {
    return (
      <div className="text-center text-xs text-slate-400 dark:text-slate-600">
        No performance data
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={112}>
      <PieChart>
        <Pie data={data} innerRadius={32} outerRadius={48} dataKey="value">
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}
