const listMoviest = document.querySelector('#list-movies')
let movies = ''

const peliculas = () => {
  fetch("https://api.jikan.moe/v4/top/anime?limit=10")
    .then(res => res.json())
    .then(data => {
      console.log(data.data)
      listMoviest.innerHTML = '' 
      data.data.forEach((anime,index) => {
        listMoviest.innerHTML += `
          <article class="list-movies-contain-movie " id="movie-${index}">
              <span class="list-movies-contain-movie-score">⭐${anime.score}</span>
              <div>
                <img class="list-movies-contain-movie_img" src="${anime.images.jpg.image_url}" alt="${anime.title}">
              </div>
            <div class="list-movies-contain-movie_img-text">
              <p class="">${anime.title} </p>
              <p class="">${anime.type} ${anime.year}</p>
            </div>
          </article>
        `
      })
    })
    .catch(err => console.error(err))
    
}

peliculas()
