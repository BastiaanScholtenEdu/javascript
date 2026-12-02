let btn = document.getElementById("btn");
let output = "";
let singleArray = [];

btn.addEventListener("click", async () => {
  try {
    let response = await fetch("../../samples/bieren.json");
    if (!response.ok) { throw new Error('HTTP ' + response.status); }
    let data = await response.json();
    data.forEach( (item) => {
      if (!singleArray.includes(item.brouwer)) {
        output += `${item.brouwer} <br>`;
        singleArray.push(item.brouwer);
      }
    })
    document.getElementById('output').innerHTML = output;
  } catch (err) {
    document.getElementById('output').innerHTML = 'Ophalen mislukt: ' + err.message;
  }
})