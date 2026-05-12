import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Charts({ temperature }) {

  const data = [
    { time: "1", temp: 40 },
    { time: "2", temp: 50 },
    { time: "3", temp: 60 },
    { time: "4", temp: temperature },
  ];

  return (

    <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">

      <h2 className="text-xl font-bold mb-4">
        Temperature Trend
      </h2>

      <ResponsiveContainer width="100%" height={300}>

        <LineChart data={data}>

          <XAxis dataKey="time" stroke="#ccc" />
          <YAxis stroke="#ccc" />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="temp"
            stroke="#06b6d4"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}

export default Charts;