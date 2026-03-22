
const urlAPI = "https://ghibliapi.vercel.app/films";
const contenedor = document.getElementById("contenedor-peliculas");
const botonCargar = document.getElementById("boton-random"); 


fetch(urlAPI)
    .then(response => {
        
        return response.json();
    })
    .then(data => {
        
        contenedor.innerHTML = "";

        
        data.forEach(pelicula => {
            
            
            
            contenedor.innerHTML += `
                <div class="col">
                    <div class="movie-card">
                        <img src="${pelicula.image}" class="movie-image" alt="${pelicula.title}">
                        <div class="movie-body">
                            <h2 class="movie-title">${pelicula.title}</h2>
                            <p class="movie-info"><strong>Director:</strong> ${pelicula.director}</p>
                            <p class="movie-info"><strong>Año:</strong> ${pelicula.release_date}</p>
                            <p class="rating">Puntuación: ${pelicula.rt_score}</p>
                        </div>
                    </div>
                </div>
            `;
        });
    })
    .catch(error => {
        console.log("Error al cargar la API:", error);
    });