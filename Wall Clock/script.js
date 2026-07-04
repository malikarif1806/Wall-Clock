const hourHand = document.querySelector(".hour");
const minuteHand = document.querySelector(".minute");
const secondHand = document.querySelector(".second");

function updateClock(){

    const now = new Date();

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const hourDeg =
    (hours % 12) * 30 + minutes * 0.5;

    const minuteDeg =
    minutes * 6;

    const secondDeg =
    seconds * 6;

    hourHand.style.transform =
    `rotate(${hourDeg}deg)`;

    minuteHand.style.transform =
    `rotate(${minuteDeg}deg)`;

    secondHand.style.transform =
    `rotate(${secondDeg}deg)`;
}

setInterval(updateClock,1000);

updateClock();