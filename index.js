const diak = [
    {osztaly: "1. osztály", nev: "Pap Janos",},
    {osztaly: "2. osztály", nev: "Kovacs Anna",},
    {osztaly: "3. osztály", nev: "Nagy Peter",},
    {osztaly: "4. osztály", nev: "Szabo Eva",},
    {osztaly: "5. osztály", nev: "Toth Laszlo",},
    {osztaly: "6. osztály", nev: "Farkas Maria",},
    {osztaly: "7. osztály", nev: "Kiss Gabor",},
    {osztaly: "8. osztály", nev: "Molnar Zoltan",}
];

const tanar = [
    {nev: "Kovacs Isvan"},
    {nev: "Nagy Erzsebet"},
    {nev: "Szabo Laszlo"},
    {nev: "Toth Eva"}
];

const select = document.getElementById("diak");

/*
diak.forEach((diak) => {
    const option = document.createElement("option");
    option.value = diak.nev;
    option.textContent = diak.nev;
    select.appendChild(option);
});
*/

 const oszalySelect = document.getElementById("oszaly");


diak.forEach((diak) => {
    const option = document.createElement("option");
    option.value = diak.osztaly;
    option.textContent = diak.osztaly;
    oszalySelect.appendChild(option);
});

const tanarSelect = document.getElementById("tanar");

tanar.forEach((tanar) => {
    const option = document.createElement("option");
    option.value = tanar.nev;
    option.textContent = tanar.nev;
    tanarSelect.appendChild(option);
});

function osztalyValasztas() {
    const osztaly = document.getElementById("oszaly").value;
    const diakok = diak.filter((diak) => diak.osztaly === osztaly);
    select.innerHTML = "";
    diakok.forEach((diak) => {
    const option = document.createElement("option");
    option.value = diak.nev;
    option.textContent = diak.nev;
    select.appendChild(option);
    });
}
document.addEventListener("DOMContentLoaded", () => {
    osztalyValasztas();
});


fetch("szuloi_nyilatkozat.txt")
    .then((response) => response.text())
    .then((data) => {   
        document.getElementById("nyomtavany").textContent = data;
    })
    .catch((error) => {
        console.error("Hiba a fájl beolvasásakor:", error);
    }); 

function kervenyValasztas() {
    
}
