function HealthCard({ health }) {

  let color =
    "text-green-400";

  if (health < 70) {
    color = "text-yellow-400";
  }

  if (health < 50) {
    color = "text-red-400";
  }

  return (

    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

      <h2 className="text-xl font-bold mb-4">
        Predictive Maintenance
      </h2>

      <div className={`text-6xl font-bold ${color}`}>
        {health}%
      </div>

      <p className="text-gray-400 mt-4">
        Machine Health Score
      </p>

    </div>
  );
}

export default HealthCard;