let btn = document.getElementById("btn");

btn.addEventListener("click", async () => {
  let inputValue = document.getElementById("search").value.toLowerCase();
  let count = 0;
  try {
    let response = await fetch("../../samples/bieren.json");
    if (!response.ok) { throw new Error('HTTP ' + response.status); }
    let data = await response.json();
    data.forEach((item) => {
      if (item.type.toLowerCase() === inputValue) {
        count++;
      }
    });    

    if (output == "") {
      document.getElementById('output').innerHTML = 'Geen resultaten';
      return;
    }
    document.getElementById('output').innerHTML = "Aantal type's gevonden: " + count;
  } catch (err) {
    document.getElementById('output').innerHTML = 'Ophalen mislukt: ' + err.message;
  }
})