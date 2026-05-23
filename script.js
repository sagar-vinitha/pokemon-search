let form = document.querySelector(".search-form");
let input = document.getElementById("input");

let container = document.getElementById("pokemon-container");

form.addEventListener("submit", async function(e){

    e.preventDefault();

    try{

        let name = input.value.toLowerCase();

        let response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

        if(!response.ok){
            throw new Error("Pokemon Not Found");
        }

        let data = await response.json();

        container.innerHTML = `
        
        <div class="pokemon-card">

            <img src="${data.sprites.other["official-artwork"].front_default}" alt="pokemon">

            <h2>${data.name}</h2>

            <div class="type ${data.types[0].type.name}">
                ${data.types[0].type.name}
            </div>

        </div>
        
        `;

    }

    catch(error){

        container.innerHTML = `
        
        <div class="error">
            Pokemon Not Found :(
        </div>
        
        `;

    }

});