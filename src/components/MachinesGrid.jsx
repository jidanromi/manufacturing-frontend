import MachineCard from "./MachineCard";

function MachinesGrid({ machines }) {
  return (
    <div className="machine-grid">
      {machines.map(m => (
        <MachineCard key={m.id} machine={m} />
      ))}
    </div>
  );
}

export default MachinesGrid;
