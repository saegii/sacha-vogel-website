const battery = document.getElementById('battery');
const power = document.getElementById('power');
const target = document.getElementById('target');

function formatDuration(hours) {
  const fullHours = Math.floor(hours);
  const minutes = Math.round((hours - fullHours) * 60);
  return (fullHours ? fullHours + ' h ' : '') + minutes + ' min';
}

function updateChargeTime() {
  document.getElementById('battery-value').textContent = battery.value + ' kWh';
  document.getElementById('power-value').textContent = power.value + ' kW';
  document.getElementById('target-value').textContent = target.value + ' %';
  const hours = battery.value * (target.value - 20) / 100 / power.value;
  document.querySelector('#charge-time b').textContent = formatDuration(hours);
}

[battery, power, target].forEach(input => input.addEventListener('input', updateChargeTime));
updateChargeTime();
