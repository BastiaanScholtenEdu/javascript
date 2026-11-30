let movies = [
  { name: 'Parasite (2019)', score: 8.5 },
  { name: 'The Grand Budapest Hotel (2014)', score: 8.1 }
];

let button = document.getElementById("btn");
button.addEventListener("click", returnOutput);


function returnOutput() {
  let jsonTekst = JSON.stringify(movies);
  let lijst = JSON.parse(jsonTekst);
  let tekst = '';
  lijst.forEach(function (item) {
    tekst += item.name + ': ' + item.score + '\n';
  });
  document.getElementById('output').textContent = tekst + '\nJSON: ' + jsonTekst;
}