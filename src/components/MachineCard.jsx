function MachineCard({ machine }) {
  const statusClass = machine.status.toLowerCase();
  const icons = {
    RUNNING: "🟢",
    STOP: "🔴",
    MAINTENANCE: "⚙️"
  };

  return (
    <div className={`machine-card ${statusClass}`}>
      <h2>{icons[machine.status]} {machine.id}</h2>

      <p className={`status-badge status-${statusClass}`}>
        {machine.status}
      </p>

      <p>OEE: <b>{machine.oee}%</b></p>
      <p>Runtime: {machine.runtime} min</p>
      <p>Downtime: {machine.downtime} min</p>
    </div>
  );
}

export default MachineCard;
