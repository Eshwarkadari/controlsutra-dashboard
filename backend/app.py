from flask import Flask, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

@app.route('/sensor-data')
def sensor_data():

    motors = []

    for i in range(1, 5):

        temperature = random.randint(40, 100)
        rpm = random.randint(1000, 2000)
        health = 100

        alert = "System Stable"

        if temperature > 85:
            alert = "Critical: Overheating detected"
            health -= 50

        elif rpm > 1800:
            alert = "Warning: High RPM detected"
            health -= 25

        motors.append({
            "name": f"Motor {i}",
            "temperature": temperature,
            "rpm": rpm,
            "health": health,
            "alert": alert
        })

    return jsonify({
        "motors": motors
    })

if __name__ == '__main__':
    app.run(debug=True)