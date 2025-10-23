setInterval(() => {
  const now = new Date();
  const seconds = now.getSeconds();
  const minutes = now.getMinutes();
  const hours = now.getHours();

  let hourHand = document.getElementById("hour");
  let minuteHand = document.getElementById("minute");
  let secondHand = document.getElementById("second");

  let hourRotation = (hours % 12) * 30 + minutes / 2; // 30 degrees per hour
  let minuteRotation = minutes * 6; // 6 degrees per minute
  let secondRotation = seconds * 6; // 6 degrees per second

  hourHand.style.transform = `rotate(${hourRotation}deg)`;
  minuteHand.style.transform = `rotate(${minuteRotation}deg)`;
  secondHand.style.transform = `rotate(${secondRotation}deg)`;
}, 1);
