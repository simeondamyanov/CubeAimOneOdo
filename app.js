let odo = Number(localStorage.getItem("odo")) || 0;
let rides = JSON.parse(localStorage.getItem("rides")) || [];

updateScreen();

function addRide() {
    let km = Number(document.getElementById("ride").value);

    if (!km || km <= 0) return;

    odo += km;
    rides.unshift({
        date: new Date().toLocaleDateString("bg-BG"),
        km: km
    });

    localStorage.setItem("odo", odo);
    localStorage.setItem("rides", JSON.stringify(rides));

    document.getElementById("ride").value = "";
    updateScreen();
}

function updateScreen() {
    document.getElementById("odo").textContent =
        odo.toFixed(1) + " km";

    let history = document.getElementById("history");

    history.innerHTML = rides
        .map(r => `<li>${r.date} - ${r.km} km</li>`)
        .join("");
}