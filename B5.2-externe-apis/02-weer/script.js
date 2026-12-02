let btn = document.getElementById("btn");
let output = "";

btn.addEventListener("click", async () => {
  try {
    let response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=52.37&longitude=4.89&current=temperature_2m");
    if (!response.ok) { throw new Error('HTTP ' + response.status); }
    let data = await response.json();
    output = data.current.temperature_2m;
    
    if (output == "") {
      document.getElementById('output').innerHTML = 'Geen resultaten';
      return;
    }
    document.getElementById('output').innerHTML = `${output}℃`;
  } catch (err) {
    document.getElementById('output').innerHTML = 'Ophalen mislukt: ' + err.message;
  }
})