async function obtenerPersonajes() {
    const respuesta = await fetch("https://thesimpsonsapi.com/api/characters");
    const datos = await respuesta.json();
    
    const contenedor = document.getElementById("contenedor");
    const url = 'https://cdn.thesimpsonsapi.com/200'
    
    


    datos.results
    .forEach((data) => {
        
        contenedor.innerHTML += `
        <div class= "card"> 
            <img src="https://cdn.thesimpsonsapi.com/200${data.portrait_path}" >
            <h3>${data.name}</h3>
            <p>${data.occupation}</p>
            <div class = "data">
            <span class = "age">${data.age ? `<p>Edad: ${data.age}</p>` : '' }</span>  <span class="status ${data.status === "Alive" ? "alive" : "dead"}">
                    <p>${data.status}</p>
                </span>
            </div>
            <p class= "frase">"${data.phrases[1]}"</p>
        </div>
        
        `;
    });
}
obtenerPersonajes();
