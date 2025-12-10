const cardsContainer = document.getElementById("cards");

const people = [
    { name: "Ali", desc: "Front-end developer", img: "images/sooo.png" },
    { name: "Sara", desc: "Back-end developer", img: "images/user-1.png" },
    { name: "Fatima", desc: "UI/UX Designer", img: "images/user-3.png" }
];

for(let i=0; i<people.length; i++) {

    const card = document.createElement("div");
    card.setAttribute("class", "card");

    const h2 = document.createElement("h2");
    const p = document.createElement("p");
    const img = document.createElement("img");

    const nameText = document.createTextNode(people[i].name);
    const descText = document.createTextNode(people[i].desc);

    h2.appendChild(nameText);
    p.appendChild(descText);
    img.setAttribute("src", people[i].img);

    card.appendChild(h2);
    card.appendChild(p);
    card.appendChild(img);

    cardsContainer.appendChild(card);

    const quSelector = document.querySelectorAll(".card");

    for(let j=0; j< quSelector.length; j++) {
        quSelector[j].style.backgroundColor = "#f4f4f4";
    }
}