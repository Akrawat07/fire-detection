import React from "react";
import { Gauge } from "react-gauge-component";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

export default function Dashboard({ temperature, humidity, gas, history }) {
  return (
    <div className="p-6 bg-[#1a0f0f] min-h-screen text-white">

      {/* TOP TITLE */}
      <h1 className="text-3xl font-bold mb-6 text-orange-500 text-center">
        Fire Detection & Live Monitoring
      </h1>

      {/* LIVE GAUGES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        {/* Temperature */}
        <div className="bg-[#2a1a1a] p-5 rounded-xl shadow-xl">
          <h2 className="text-center text-lg mb-3 text-orange-400">Temperature</h2>
          <Gauge
            value={temperature}
            minValue={0}
            maxValue={100}
            arc={{
              colorArray: ["#f39c12", "#e74c3c"],
              subArcs: [{ limit: 50 }, { limit: 100 }],
              padding: 0.05,
              width: 0.2
            }}
            Pointer={{ color: "#ff5722" }}
          />
        </div>

        {/* Humidity */}
        <div className="bg-[#2a1a1a] p-5 rounded-xl shadow-xl">
          <h2 className="text-center text-lg mb-3 text-orange-400">Humidity</h2>
          <Gauge
            value={humidity}
            minValue={0}
            maxValue={100}
            arc={{
              colorArray: ["#f39c12", "#e74c3c"],
              subArcs: [{ limit: 50 }, { limit: 100 }],
              padding: 0.05,
              width: 0.2
            }}
            Pointer={{ color: "#ff5722" }}
          />
        </div>

        {/* Gas */}
        <div className="bg-[#2a1a1a] p-5 rounded-xl shadow-xl">
          <h2 className="text-center text-lg mb-3 text-orange-400">Gas Level</h2>
          <Gauge
            value={gas}
            minValue={0}
            maxValue={1023}
            arc={{
              colorArray: ["#f39c12", "#e74c3c"],
              subArcs: [{ limit: 400 }, { limit: 1023 }],
              padding: 0.05,
              width: 0.2
            }}
            Pointer={{ color: "#ff5722" }}
          />
        </div>
      </div>

      {/* GRAPHS */}
      <h2 className="text-2xl font-semibold text-orange-500 mb-4">Live Sensor Data</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Temperature Graph */}
        <div className="bg-[#2a1a1a] p-5 rounded-xl">
          <h3 className="mb-3 text-orange-400">Temperature Trend</h3>
          <LineChart width={400} height={250} data={history}>
            <Line type="monotone" dataKey="temperature" stroke="#ff5722" strokeWidth={3} />
            <CartesianGrid stroke="#444" />
            <XAxis dataKey="time" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
          </LineChart>
        </div>

        {/* Humidity Graph */}
        <div className="bg-[#2a1a1a] p-5 rounded-xl">
          <h3 className="mb-3 text-orange-400">Humidity Trend</h3>
          <LineChart width={400} height={250} data={history}>
            <Line type="monotone" dataKey="humidity" stroke="#ff9800" strokeWidth={3} />
            <CartesianGrid stroke="#444" />
            <XAxis dataKey="time" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
          </LineChart>
        </div>

        {/* Gas Graph */}
        <div className="bg-[#2a1a1a] p-5 rounded-xl md:col-span-2">
          <h3 className="mb-3 text-orange-400">Gas Level Trend</h3>
          <LineChart width={820} height={250} data={history}>
            <Line type="monotone" dataKey="gas" stroke="#e74c3c" strokeWidth={3} />
            <CartesianGrid stroke="#444" />
            <XAxis dataKey="time" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
          </LineChart>
        </div>

      </div>
    </div>
  );
}
