let btn = document.getElementById("btn");
let output = "";

btn.addEventListener("click", async () => {
  let inputValue = document.getElementById("search").value;
  try {
    let response = await fetch("../../samples/bieren.json");
    if (!response.ok) { throw new Error('HTTP ' + response.status); }
    let data = await response.json();
    data.forEach( (item) => {
      if (item.brouwer.toLowerCase() == inputValue.toLowerCase()) {
        output += `${item.naam} - ${item.brouwer} <br>`;
      }
    })
    if (output == "") {
      document.getElementById('output').innerHTML = 'Geen resultaten';
      return;
    }
    document.getElementById('output').innerHTML = output;
  } catch (err) {
    document.getElementById('output').innerHTML = 'Ophalen mislukt: ' + err.message;
  }
})