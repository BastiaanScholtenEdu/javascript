let btn = document.getElementById("btn");
let output = "";

btn.addEventListener("click", async () => {
  try {
    let response = await fetch("../../samples/bieren.json");
    if (!response.ok) { throw new Error('HTTP ' + response.status); }
    let data = await response.json();
    data.forEach( (item) => {
      output += `${item.naam} - ${item.type} <br>`;
    })
    document.getElementById('output').innerHTML = output;
  } catch (err) {
    document.getElementById('output').innerHTML = 'Ophalen mislukt: ' + err.message;
  }
})