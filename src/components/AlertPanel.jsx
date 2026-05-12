import { useEffect } from "react";

function AlertPanel({ alert }) {

  let alertStyle =
    "bg-green-500/20 border-green-500";

  if (alert.includes("Critical")) {
    alertStyle =
      "bg-red-500/20 border-red-500";
  }

  else if (alert.includes("Warning")) {
    alertStyle =
      "bg-yellow-500/20 border-yellow-500";
  }

  useEffect(() => {

    const speech =
      new SpeechSynthesisUtterance(alert);

    if (
      alert.includes("Critical") ||
      alert.includes("Warning")
    ) {
      window.speechSynthesis.speak(speech);
    }

  }, [alert]);

  return (

    <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800">

      <h2 className="text-xl font-bold mb-4">
        AI Alerts
      </h2>

      <div
        className={`p-4 rounded-xl border ${alertStyle}`}
      >
        {alert}
      </div>

    </div>
  );
}

export default AlertPanel;