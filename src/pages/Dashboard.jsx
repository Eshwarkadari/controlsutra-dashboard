// src/pages/Dashboard.jsx

import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../components/Sidebar";
import AIInsights from "../components/AIInsights";
import Charts from "../components/Charts";
import EmergencyPopup from "../components/EmergencyPopup";

function Dashboard() {

  const [motors, setMotors] = useState([]);

  const fetchData = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:5000/sensor-data"
      );

      setMotors(response.data.motors);

    }

    catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {

    fetchData();

    const interval = setInterval(() => {
      fetchData();
    }, 2000);

    return () => clearInterval(interval);

  }, []);

  return (

    <div className="flex bg-slate-950 h-screen text-white overflow-hidden">

      <Sidebar />

      <div className="flex-1 p-4 overflow-auto">

        <h1 className="text-4xl font-bold mb-4 text-cyan-400">
          ControlSutra Dashboard
        </h1>

        {/* ALERT POPUPS */}

        {motors.map((motor, index) => (

          <EmergencyPopup
            key={index}
            motor={motor.name}
            alert={motor.alert}
            index={index}
          />

        ))}

        {/* MOTOR GRID */}

        <div className="grid grid-cols-4 gap-3 mb-4">

          {motors.map((motor, index) => (

            <div
              key={index}
              className={`
                p-4 rounded-2xl border transition-all duration-300
                ${motor.health < 50
                  ? "bg-red-950 border-red-500"
                  : motor.health < 70
                  ? "bg-yellow-950 border-yellow-500"
                  : "bg-slate-900 border-slate-800"
                }
              `}
            >

              <div className="flex justify-between items-center mb-3">

                <h2 className="text-xl font-bold text-cyan-400">
                  {motor.name}
                </h2>

                <div
                  className={`
                    w-3 h-3 rounded-full
                    ${motor.health < 50
                      ? "bg-red-500 animate-pulse"
                      : motor.health < 70
                      ? "bg-yellow-400"
                      : "bg-green-500"
                    }
                  `}
                ></div>

              </div>

              <div className="space-y-2">

                <div>

                  <p className="text-gray-400 text-sm">
                    Temperature
                  </p>

                  <p className="text-xl font-semibold">
                    {motor.temperature}°C
                  </p>

                </div>

                <div>

                  <p className="text-gray-400 text-sm">
                    RPM
                  </p>

                  <p className="text-xl font-semibold">
                    {motor.rpm}
                  </p>

                </div>

                <div>

                  <p className="text-gray-400 text-sm">
                    Health
                  </p>

                  <p
                    className={`
                      text-xl font-bold
                      ${motor.health < 50
                        ? "text-red-400"
                        : motor.health < 70
                        ? "text-yellow-400"
                        : "text-green-400"
                      }
                    `}
                  >
                    {motor.health}%
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* LOWER SECTION */}

        <div className="grid grid-cols-2 gap-4">

          <Charts />

          <AIInsights
            recommendation="
AI engine actively monitoring all motors and predicting anomalies in real-time.
            "
          />

        </div>

      </div>

    </div>
  );
}

export default Dashboard;