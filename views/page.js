function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPage({ weight = '', height = '', result = null, error = null } = {}) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main class="card">
    <h1>BMI Calculator</h1>
    <form action="/calculate-bmi" method="POST">
      <label for="weight">Weight (kg)</label>
      <input type="number" id="weight" name="weight" step="any" min="0.1"
             placeholder="e.g. 70" value="${escapeHtml(weight)}" required>

      <label for="height">Height (m)</label>
      <input type="number" id="height" name="height" step="any" min="0.1"
             placeholder="e.g. 1.75" value="${escapeHtml(height)}" required>

      <button type="submit">Calculate</button>
    </form>
    ${error ? `<div class="message error">${escapeHtml(error)}</div>` : ''}
    ${result ? `<div class="message ${result.cls}">
      Your BMI: <strong>${result.bmi}</strong><br>
      Category: <strong>${result.name}</strong>
    </div>` : ''}
  </main>
</body>
</html>`;
}

module.exports = renderPage;