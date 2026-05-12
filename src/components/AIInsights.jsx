function AIInsights({ recommendation }) {

  return (

    <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">

      <h2 className="text-xl font-bold mb-4 text-cyan-400">
        AI Recommendation
      </h2>

      <div className="bg-cyan-500/10 border border-cyan-500 p-4 rounded-xl">
        {recommendation}
      </div>

    </div>
  );
}

export default AIInsights;