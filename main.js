import {cardss} from 'cards.js'
const filt = document.querySelector('categor')
for (let cardss = 0; cardss<length(cardss); i++){
    let card = document.createElement("div")
    card.classList.add('card')
    let h1 = document.createElement("h1")
    h1.textContent = `${cards.name}`
    let p1 = document.createElement("p")
    p1.textContent = `${cards.brand}`
    let p2 = document.createElement("p")
    p2.textContent = `${cards.price}`
    let p3 = document.createElement("p")
    p3.textContent = `${cards.category}`
    let p4 = document.createElement("p")
    p4.textContent = `${cards.rating}`
    let p5 = document.createElement("p")
    p5.textContent = `${cards.opis}`
    let p6 = document.createElement("p")
    p5.textContent = 'Избранное'
    let input = document.createElement("p")
    input.type = 'checkbox'
    input.name = 'izbran'
    input.className = 'izbran'
}
const container = document.querySelector('#main')
container.append(card)