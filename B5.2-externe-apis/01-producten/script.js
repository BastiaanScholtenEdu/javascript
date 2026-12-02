let btn = document.getElementById("btn");
let output = "";

btn.addEventListener("click", async () => {
  try {
    let response = await fetch("https://dummyjson.com/products?limit=3");
    if (!response.ok) { throw new Error('HTTP ' + response.status); }
    let data = await response.json();
    data.products.forEach( (item) => {
      output += `${item.title} <br>`;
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