let btn = document.getElementById("btn");

btn.addEventListener("click", async () => {
  let inputValue = document.getElementById("search").value.toLowerCase();
  let count = 0;
  let brouwer = "";
  try {
    let response = await fetch("../../samples/bieren.json");
    if (!response.ok) { throw new Error('HTTP ' + response.status); }
    let data = await response.json();
    data.forEach((item) => {
      
      if (item.brouwer.toLowerCase() === inputValue) {
        count++;
        brouwer = item.brouwer;
      }
    });    

    if (output == "") {
      document.getElementById('output').innerHTML = 'Geen resultaten';
      return;
    }
    document.getElementById('output').innerHTML = "Aantal producten van brouwer " + brouwer +  " gevonden: " + count;
  } catch (err) {
    document.getElementById('output').innerHTML = 'Ophalen mislukt: ' + err.message;
  }
})