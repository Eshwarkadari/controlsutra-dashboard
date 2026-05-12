function GaugeCard({
  title,
  value,
  unit
}) {

  return (

    <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">

      <h2 className="text-lg mb-4 text-gray-300">
        {title}
      </h2>

      <div className="w-full bg-slate-700 rounded-full h-6 overflow-hidden">

        <div
          className="bg-cyan-400 h-6"
          style={{
            width: `${value}%`
          }}
        ></div>

      </div>

      <div className="text-center mt-4 text-3xl font-bold text-cyan-400">
        {value}{unit}
      </div>

    </div>
  );
}

export default GaugeCard;