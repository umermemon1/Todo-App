let Arrn = [];
function run(event) {
  event.preventDefault();
  let user = document.getElementById("userInput").value;
  document.getElementById("userInput");
  Arrn.unshift(user);
  document.getElementById("userInput").value = "";
  let resultcnt = document.querySelector(".result");
  document.querySelector(".result").innerHTML = "";

  for (let i = 0; i < Arrn.length; i++) {
    resultcnt.innerHTML += `<p>${Arrn[i]}</p>`;
  }
}