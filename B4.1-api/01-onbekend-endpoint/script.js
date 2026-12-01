let btn = document.getElementById("btn");
let endpoint = document.getElementById("endpoint");

btn.addEventListener("click", () => {
  const responseData = {
    endpoint: endpoint.value,
    status: 404
  };

  document.getElementById('output').textContent = JSON.stringify(responseData);
});
