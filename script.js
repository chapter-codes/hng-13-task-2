// Display current time in milliseconds
const timeEl = document.getElementById("user-time");
function updateTime() {
  timeEl.textContent = Date.now();
}
updateTime();
setInterval(updateTime, 1000);
