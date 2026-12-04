let btn = document.getElementById("btn");

btn.addEventListener("click", async () => {
  let output = "";
  let inputValue = document.getElementById("search").value.toLowerCase();
  const fields = ["naam", "brouwer", "type", "gisting", "perc", "inkoop_prijs"];
  let count = 0;

  try {
    let response = await fetch("../../samples/bieren.json");
    if (!response.ok) { throw new Error('HTTP ' + response.status); }
    let data = await response.json();
    data.forEach((item) => {
      let filter = fields.some((key) => (item[key] ?? "").toLowerCase().includes(inputValue));
      if (filter) {
        output +=
          `Product: ${item.naam}\n` +
          `Brouwer: ${item.brouwer}\n` +
          `Type: ${item.type}\n` +
          `Gisting: ${item.gisting}\n` +
          `Percentage: ${item.perc}\n` +
          `Inkoop prijs: ${item.inkoop_prijs}\n\n`
        ;

        count++
      }
    });
    

    if (output == "") {
      document.getElementById('output').textContent = 'Geen resultaten';
      return;
    }
    output += `Aantal gevonden: ${count}`;
    document.getElementById('output').textContent = output;
  } catch (err) {
    document.getElementById('output').textContent = 'Ophalen mislukt: ' + err.message;
  }
})