let hourHand = document.getElementById("hour");
let minuteHand = document.getElementById("minute");
let secondHand = document.getElementById("second");


function displayTime() {
let date = new Date();
let hours = date.getHours();
let minutes = date.getMinutes();
let seconds = date.getSeconds();

let hourRotation = (hours % 12) * 30 + (minutes / 60) * 30; // 30 degrees per hour + minute contribution
let minuteRotation = minutes * 6 + (seconds / 60) * 6; // 6 degrees per minute + second contribution
let secondRotation = seconds * 6; // 6 degrees per second

hourHand.style.transform = `rotate(${hourRotation}deg)`;
minuteHand.style.transform = `rotate(${minuteRotation}deg)`;
secondHand.style.transform = `rotate(${secondRotation}deg)`;
}


setInterval(displayTime, 1000);