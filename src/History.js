import "./App.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";



export default function History() {
  const data = [
    { time: "10:01 AM", temp: 29, hum: 40, gas: 230 },
    { time: "10:02 AM", temp: 31, hum: 44, gas: 210 },
    { time: "10:03 AM", temp: 30, hum: 45, gas: 260 },
    { time: "10:04 AM", temp: 32, hum: 48, gas: 220 },
    { time: "10:05 AM", temp: 33, hum: 50, gas: 240 }
  ];

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>📊 Sensor History </h1>

      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data} margin={{ top: 20, right: 40, bottom: 20, left: 0 }}>
          <CartesianGrid stroke="#eee" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Line type="monotone" dataKey="temp" stroke="#ff7300" strokeWidth={3} />
          <Line type="monotone" dataKey="hum" stroke="#fbff00ff" strokeWidth={3} />
          <Line type="monotone" dataKey="gas" stroke="#656169ff" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
