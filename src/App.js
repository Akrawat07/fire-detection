import React, { useState, useEffect } from "react";
import ReactSpeedometer from "react-d3-speedometer";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from "recharts";

// ------------------ CONFIGURATION ------------------
const CHANNEL_ID = "3172108";
const READ_API_KEY = "PGXYXNQNKXCFL06V";

const THINGSPEAK_URL = `https://api.thingspeak.com/channels/${CHANNEL_ID}/feeds/last.json?api_key=${READ_API_KEY}`;
const HISTORY_URL = `https://api.thingspeak.com/channels/${CHANNEL_ID}/feeds.json?api_key=${READ_API_KEY}&results=20`;
// ---------------------------------------------------

function App() {
  const [activePage, setActivePage] = useState("home");
  const [temperature, setTemperature] = useState(0);
  const [humidity, setHumidity] = useState(0);
  const [flameStatus, setFlameStatus] = useState(0);
  const [alertStatus, setAlertStatus] = useState("SAFE");
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(true);

  // -------- FETCH LIVE DATA --------
  const fetchLiveThingSpeakData = async () => {
    try {
      const response = await fetch(THINGSPEAK_URL);
      const data = await response.json();

      if (!data) return;

      const temp = parseFloat(data.field1) || 0;
      const hum = parseFloat(data.field2) || 0;
      const flame = parseInt(data.field3) || 0;

      setTemperature(temp);
      setHumidity(hum);
      setFlameStatus(flame);

      if (flame === 1) setAlertStatus("FIRE_ALERT");
      else if (temp > 50) setAlertStatus("HIGH_TEMP");
      else setAlertStatus("SAFE");

      setLoading(false);
    } catch (error) {
      setAlertStatus("CONNECTION ERROR");
      setLoading(false);
    }
  };

  // -------- FETCH HISTORY DATA --------
  const fetchHistoryData = async () => {
    try {
      const response = await fetch(HISTORY_URL);
      const data = await response.json();

      if (!data.feeds) return;

      const mapped = data.feeds.map(feed => ({
        time: new Date(feed.created_at).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        temp: parseFloat(feed.field1) || 0,
        hum: parseFloat(feed.field2) || 0,
        flame: parseInt(feed.field3) || 0,
      }));

      setHistoryData(mapped);
    } catch (e) {
      console.log("History fetch error:", e);
    }
  };

  // ---- Auto Refresh ----
  useEffect(() => {
    fetchLiveThingSpeakData();
    fetchHistoryData();

    const liveInterval = setInterval(fetchLiveThingSpeakData, 20000); // refresh every 20 sec
    const historyInterval = setInterval(fetchHistoryData, 60000); // refresh history every 1 min

    return () => {
      clearInterval(liveInterval);
      clearInterval(historyInterval);
    };
  }, []);

  // ---- Alert Colors ----
  const getAlertClass = () => {
    if (alertStatus === "FIRE_ALERT") return "alert-fire";
    if (alertStatus === "HIGH_TEMP") return "alert-high-temp";
    if (alertStatus === "CONNECTION ERROR") return "alert-error";
    return "alert-safe";
  };

  const flameDetected = alertStatus === "FIRE_ALERT" || flameStatus === 1;

  // -------- LOADING SCREEN --------
  if (loading) {
    return <div className="loading-screen"> Connecting to ThingSpeak...</div>;
  }

  return (
    <div className="container">
      {/* ------------------ INTERNAL CSS ------------------ */}
      <style>{`
        body {
          margin: 0;
          padding: 0;
          background: #FFF4E6;
          font-family: 'Inter', sans-serif;
        }
        .container {
          display: flex;
          min-height: 100vh;
        }
        .sidebar {
          width: 250px;
          background: linear-gradient(180deg, #FF5722, #BF360C);
          padding: 20px;
          color: white;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .logo {
          font-size: 24px;
          font-weight: 800;
          margin-bottom: 40px;
        }
        .menu p {
          cursor: pointer;
          padding: 12px 18px;
          width: 100%;
          text-align: center;
          border-radius: 8px;
          margin-top: 15px;
          background: #FF7043;
          transition: 0.2s;
        }
        .menu .active {
          background: #E64A19;
          font-weight: 600;
        }
        .content {
          flex: 1;
          padding: 30px;
          background: #fff;
        }
        .heading {
          margin-bottom: 25px;
          font-size: 28px;
          color: #BF360C;
          font-weight: 700;
        }
        .gauge-row {
          display: flex;
          gap: 25px;
          flex-wrap: wrap;
        }
        .gauge-box {
          width: 310px;
          padding: 20px;
          background: #FFF3E0;
          border-radius: 10px;
          box-shadow: 0px 3px 6px rgba(0,0,0,0.15);
          text-align: center;
        }
        .alert-bar {
          padding: 14px;
          text-align: center;
          font-weight: bold;
          border-radius: 10px;
          margin-bottom: 20px;
          border: 2px solid;
        }
        .alert-safe { background: #E8F5E9; color: #1B5E20; border-color: #1B5E20; }
        .alert-high-temp { background: #FFF8E1; color: #FF6F00; border-color: #FF6F00; }
        .alert-fire { background: #FFEBEE; color: #C62828; border-color: #C62828; }
        .alert-error { background: #ECECEC; color: #444; border-color: #444; }

        .popup {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: rgba(0,0,0,0.6);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .popup-content {
          background: white;
          padding: 30px;
          border-radius: 12px;
          text-align: center;
          width: 400px;
        }
        .close-btn {
          margin-top: 20px;
          padding: 10px 18px;
          background: #FF5722;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: 0.2s;
        }
      `}</style>

      {/* ------------------ SIDEBAR ------------------ */}
      <div className="sidebar">
        <h2 className="logo">🔥 IoT Dashboard</h2>
        <div className="menu">
          <p className={activePage === "home" ? "active" : ""} onClick={() => setActivePage("home")}>Home</p>
          <p className={activePage === "history" ? "active" : ""} onClick={() => setActivePage("history")}>History</p>
        </div>
      </div>

      {/* ------------------ CONTENT ------------------ */}
      <div className="content">
        {activePage === "home" && (
          <>
            <h1 className="heading">🔥 Fire Detection & Live Monitoring</h1>

            <div className={`alert-bar ${getAlertClass()}`}>
              System Status: {alertStatus}
            </div>

            <div className="gauge-row">

              {/* TEMP GAUGE */}
              <div className="gauge-box">
                <h3>Temperature (°C)</h3>
                <ReactSpeedometer
                  value={temperature}
                  minValue={0}
                  maxValue={60}
                  segments={6}
                  needleColor="black"
                  segmentColors={["#4CAF50", "#FFC107", "#D32F2F"]}
                  currentValueText={`${temperature.toFixed(1)} °C`}
                />
              </div>

              {/* HUMIDITY GAUGE */}
              <div className="gauge-box">
                <h3>Humidity (%)</h3>
                <ReactSpeedometer
                  value={humidity}
                  minValue={0}
                  maxValue={100}
                  segments={4}
                  needleColor="black"
                  segmentColors={["#81D4FA", "#FFD54F", "#FF7043", "#C62828"]}
                  currentValueText={`${humidity.toFixed(1)} %`}
                />
              </div>

              {/* FLAME STATUS */}
              <div
                className="gauge-box"
                style={{
                  backgroundColor: flameStatus === 1 ? "#FFCDD2" : "#E8F5E9",
                }}
              >
                <h3>🔥 Flame Sensor</h3>
                <div
                  style={{
                    fontSize: "2em",
                    color: flameStatus === 1 ? "#C62828" : "#2E7D32",
                  }}
                >
                  {flameStatus === 1 ? "🔥 DETECTED" : "✔ SAFE"}
                </div>
              </div>
            </div>

            {/* POPUP */}
            {flameDetected && (
              <div className="popup">
                <div className="popup-content">
                  <h2>⚠ FIRE ALERT ⚠</h2>
                  <p>Temperature: {temperature.toFixed(1)} °C</p>
                  <p>Humidity: {humidity.toFixed(1)} %</p>

                  <button className="close-btn" onClick={() => setAlertStatus("SAFE")}>
                    Close Alert
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* HISTORY PAGE */}
        {activePage === "history" && (
          <>
            <h1 className="heading">📊 Sensor History (Last 20 Readings)</h1>

            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={historyData}>
                <CartesianGrid strokeDasharray="4 4" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />

                <Line type="monotone" dataKey="temp" name="Temperature" stroke="#E64A19" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="hum" name="Humidity" stroke="#0277BD" strokeWidth={2} dot={false} />
                <Line type="step" dataKey="flame" name="Flame" stroke="#000" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </>
        )}
      </div>
    </div>
  );
}

export default App;


