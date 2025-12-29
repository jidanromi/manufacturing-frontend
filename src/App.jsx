import { useState, useEffect } from "react";
import MachinesGrid from "./components/MachinesGrid";
import OeeGauge from "./components/OeeGauge";
import "./index.css";

function App() {
  const [machines, setMachines] = useState([]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:4000");
    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);
      setMachines(data);
    };

    return () => ws.close();
  }, []);

  const avgOee = machines.length
    ? Math.round(
      machines.reduce((a, b) => a + b.oee, 0) / machines.length
    )
    : 0;

  // 👉 Cek apakah ada mesin yang STOP
  const stopped = machines.find(m => m.status === "STOP");

  return (
    <div className="container">
      <h1>🏭 Real-Time Manufacturing Dashboard</h1>

      {/* 🚨 Alert jika ada mesin STOP */}
      {stopped && (
        <div className="alert-bar">
          🚨 ALERT: MACHINE {stopped.id} STOP! 🚨
        </div>
      )}

      <MachinesGrid machines={machines} />
    </div>
  );
}

export default App;
