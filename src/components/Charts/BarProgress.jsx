import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";
import { useTheme } from "../../context/UseTheme";

export default function BarProgress({ data }) {
  const { isDark } = useTheme();

  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
        >
          {/* Grid */}
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={isDark ? "#334155" : "#E5E7EB"}
          />

          {/* Axis */}
          <XAxis
            dataKey="week"
            tick={{ fill: isDark ? "#CBD5F5" : "#334155" }}
          />
          <YAxis tick={{ fill: isDark ? "#CBD5F5" : "#334155" }} />

          {/* Tooltip */}
          <Tooltip
            contentStyle={{
              backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
              border: isDark ? "1px solid #334155" : "1px solid #E5E7EB",
              color: isDark ? "#F8FAFC" : "#0F172A",
              borderRadius: "12px",
            }}
          />

          {/* Legend */}
          <Legend
            wrapperStyle={{
              color: isDark ? "#E2E8F0" : "#334155",
            }}
          />

          {/* Bars */}
          <Bar dataKey="study" stackId="a" fill={isDark ? "#818CF8" : "#4F46E5"} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
