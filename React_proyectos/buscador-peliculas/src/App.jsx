import { useState } from 'react'
import './App.css'
import { Movies } from './Components/Movies'
import { useMovies } from './hooks/useMovies'
import { useSearch } from './hooks/useSearch'

// movies: http://www.omdbapi.com/?apikey=[yourkey]&

// posters: http://img.omdbapi.com/?apikey=[yourkey]&

function App() {
  const [sort, setSort] = useState(false)
  const { search, updateSearch, error } = useSearch()
  const { movies, getMovies, loading } = useMovies( {search, sort} )

  const handleSubmit = (event) => {
    event.preventDefault()
    getMovies({search})
  }

  const handleChange = (event) => {
    const newSearch = event.target.value
    if(newSearch.startsWith(' ')) return
    updateSearch(newSearch)
    getMovies({ search: newSearch })
  }

  const handleSort = () => {
    setSort(!sort)
  }

  return (
    <div className="page">

      <header>
        <h1 className="h1">Buscador de peliculas</h1>
        <form className="form" onSubmit={handleSubmit}>
          <input onChange={handleChange} value={search} name='query' type="text" placeholder="Avengers, Star Wars..." />
          <input type="checkbox" onClick={handleSort} checked={sort} />
          <button type="submit">Buscar</button>
        </form>
        {error && <p style={{color:'#f00'}}>{error}</p>}
      </header>

      <main>  
        {
          loading 
            ? <p>Buscando...</p> 
            : <Movies movies={movies} />
        }
      </main>
    </div>
  )
}

export default App
