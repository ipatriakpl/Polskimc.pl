import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Pn", sales: 120 },
  { day: "Wt", sales: 210 },
  { day: "Śr", sales: 90 },
  { day: "Cz", sales: 300 },
  { day: "Pt", sales: 250 },
  { day: "Sb", sales: 400 },
  { day: "Nd", sales: 180 },
];

export default function AdminStats() {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
      <h2 className="text-xl font-bold mb-4">📈 Sprzedaż (7 dni)</h2>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="day" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#e10600"
              strokeWidth={3}
              dot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
