import Sidebar from "../components/Sidebar";

function AlertsPage() {

  return (

    <div className="flex bg-slate-950 text-white h-screen">

      <Sidebar />

      <div className="flex-1 p-6">

        <h1 className="text-4xl font-bold text-red-400 mb-6">
          Alerts Center
        </h1>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

          <p className="text-lg">
            Real-time industrial alerts monitoring page.
          </p>

        </div>

      </div>

    </div>
  );
}

export default AlertsPage;