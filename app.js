let bulb = document.getElementById("bulb");
let btn = document.getElementById("btn");

let isOn = false;

function toggleBulb() {
    if (isOn) {
        bulb.src = "./images/offbulb.png";
        btn.innerText = "Turn ON";
        isOn = false;
    } else {
        bulb.src = "./images/bulb on.png";
        btn.innerText = "Turn OFF";
        isOn = true;
    }
}