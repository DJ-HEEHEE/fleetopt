async function predict() {
    const response = await fetch("https://fleetopt.onrender.com/predict", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            distance_km: parseFloat(document.getElementById("distance").value),
            fuel_consumption: parseFloat(document.getElementById("fuel").value),
            toll_fees: parseFloat(document.getElementById("toll").value),
            driver_hours: parseFloat(document.getElementById("hours").value)
        })
    });

    const data = await response.json();
    document.getElementById("result").innerText =
        "Predicted Cost: ₱ " + data.predicted_cost.toFixed(2);
}