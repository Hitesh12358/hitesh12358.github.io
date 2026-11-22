const readings = {
  electricity: [0.33, 0.29, 0.31, 0.94, 1.15, 0.66, 0.59, 0.57, 0.78, 1.49, 1.72, 0.97],
  gas: [0.22, 0.15, 0.54, 2.42, 1.91, 0.63, 0.43, 0.35, 0.73, 2.62, 2.11, 0.82],
};

const buttons = document.querySelectorAll("[data-series]");
const total = document.querySelector("#energy-total");
const title = document.querySelector("#chart-title");
const description = document.querySelector("#chart-desc");
const trace = document.querySelector("#trace");
const area = document.querySelector("#area");
const note = document.querySelector("#chart-note");

function showSeries(series) {
  const values = readings[series];
  const points = values.map((value, index) => {
    const x = 40 * (index + 0.5);
    const y = 140 - 40 * value;
    return `${x} ${y.toFixed(1)}`;
  });
  const path = `M ${points.join(" L ")}`;
  const sum = values.reduce((accumulator, value) => accumulator + value, 0);
  const peakIndex = values.indexOf(Math.max(...values));
  const hour = (index) => String(index * 2).padStart(2, "0");
  const peak = `Peak interval ${hour(peakIndex)}:00–${hour(peakIndex + 1)}:00 (${values[peakIndex].toFixed(2)} kWh).`;

  total.textContent = sum.toFixed(1);
  title.textContent = `Example daily ${series} usage`;
  description.textContent = `Synthetic daily ${series} usage totals ${sum.toFixed(1)} kWh. ${peak}`;
  note.textContent = peak;
  trace.setAttribute("d", path);
  area.setAttribute("d", `${path} L 460 140 L 20 140 Z`);
  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.series === series));
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => showSeries(button.dataset.series));
});
showSeries("electricity");
