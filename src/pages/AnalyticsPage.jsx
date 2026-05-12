import Sidebar from "../components/Sidebar";

function AnalyticsPage() {

  return (

    <div className="flex bg-slate-950 text-white h-screen">

      <Sidebar />

      <div className="flex-1 p-6">

        <h1 className="text-4xl font-bold text-cyan-400 mb-6">
          Analytics Dashboard
        </h1>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

          <p className="text-lg">
            AI analytics and motor performance insights.
          </p>

        </div>

      </div>

    </div>
  );
}

export default AnalyticsPage;