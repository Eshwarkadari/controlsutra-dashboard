function EmergencyPopup({ motor, alert, index }) {

  if (
    !alert.includes("Critical") &&
    !alert.includes("Warning")
  ) {
    return null;
  }

  return (

    <div
      className="fixed left-72 z-50"
      style={{
        top: `${20 + index * 90}px`
      }}
    >

      <div
        className={`
          p-3 rounded-xl shadow-2xl border
          w-72
          ${alert.includes("Critical")
            ? "bg-red-600 border-red-300"
            : "bg-yellow-500 border-yellow-200"
          }
        `}
      >

        <h2 className="text-lg font-bold text-white mb-1">
          ⚠ {motor}
        </h2>

        <p className="text-white text-sm">
          {alert}
        </p>

      </div>

    </div>
  );
}

export default EmergencyPopup;