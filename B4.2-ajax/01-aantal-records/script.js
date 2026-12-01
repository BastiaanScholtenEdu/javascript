btn = document.getElementById("btn");
btn.addEventListener("click", async () => {
  try {
    let response = await fetch("../../samples/bieren.json");
    if (!response.ok) { throw new Error('HTTP ' + response.status); }
    let data = await response.json();
    document.getElementById('output').textContent = data.length;
  } catch (err) {
    document.getElementById('output').textContent = 'Ophalen mislukt: ' + err.message;
  }
})