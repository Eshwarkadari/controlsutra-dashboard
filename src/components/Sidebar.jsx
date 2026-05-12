import {
  LayoutDashboard,
  Bell,
  Activity
} from "lucide-react";

import { Link } from "react-router-dom";

function Sidebar() {

  return (

    <div className="w-64 bg-slate-900 p-5 border-r border-slate-800">

      <h2 className="text-3xl font-bold text-cyan-400 mb-10">
        ControlSutra
      </h2>

      <ul className="space-y-8">

        <Link to="/">

          <li className="
            flex items-center gap-3
            hover:text-cyan-400
            cursor-pointer
            text-xl
          ">

            <LayoutDashboard size={28} />

            Dashboard

          </li>

        </Link>

        <Link to="/alerts">

          <li className="
            flex items-center gap-3
            hover:text-red-400
            cursor-pointer
            text-xl
          ">

            <Bell size={28} />

            Alerts

          </li>

        </Link>

        <Link to="/analytics">

          <li className="
            flex items-center gap-3
            hover:text-cyan-400
            cursor-pointer
            text-xl
          ">

            <Activity size={28} />

            Analytics

          </li>

        </Link>

      </ul>

    </div>
  );
}

export default Sidebar;