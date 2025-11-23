import { useEffect, useState } from "react"
import './Pokelist.css'

export default function PokeList() {
  const [pokeData, setPokeData] = useState([])
  const [loading, setLoading] = useState()
  const [pokeList, setPokeList] = useState(() => {
    const savedPokeList = localStorage.getItem('pokeList')
    return savedPokeList !== null ? parseInt(savedPokeList) : 0
  })
  const [pokemonsLimit, setPokemonLimit] = useState(() => {
    const savedPokemonsLimit = localStorage.getItem('pokemonsLimit')
    return savedPokemonsLimit !== null ? parseInt(savedPokemonsLimit) : 1
  })
  
  useEffect(() => {
    setLoading(true)
    fetch(`https://pokeapi.co/api/v2/pokemon?limit=${pokemonsLimit}&offset=${pokeList}`)
      .then(res => res.json())
      .then(async (data) => { 
        const results = data.results

        const datailedPokemons = await Promise.all( 
          results.map((pokemon) => 
            fetch(pokemon.url)
              .then(res => res.json())
              .then((details) => ({
                name: pokemon.name,
                image: details.sprites.front_default,
                height: details.height,
                weight: details.weight
              }))
          )) 
        
        setPokeData(datailedPokemons)
        setLoading(false)
      }).catch(err => {
        console.log("Error fetching Pokemon list: ", err);
        setLoading(false)
      })
  }, [pokeList, pokemonsLimit])

  const nextPokeList = () => {
    setPokeList(pokeList + pokemonsLimit)
    console.log(pokeList);
    
  }
  
  const prevPokeList = () => {
    setPokeList(pokeList - pokemonsLimit)
    console.log(pokeList);
  }

  const handleLimitPokemons = (e) => {
    e.preventDefault()
    setPokemonLimit(parseInt(document.querySelector('.input-limit').value))
  }

  const resetValues = () => {
    setPokemonLimit(1)
    setPokeList(0)
  }

  useEffect(() => {
    localStorage.setItem('pokeList', pokeList)
  }, [pokeList])

  useEffect(() => {
    localStorage.setItem('pokemonsLimit', pokemonsLimit)
  }, [pokemonsLimit])

  return (
    <div>
      {
        loading 
          ? <p>Cargando pokemons...</p>
          : <>
              {
                pokeData.map((pokemon) => (
                  <div key={pokemon.name} className="pokemon">
                    <h2>{pokemon.name}</h2>
                    <p>Altura: {pokemon.height}</p>
                    <p>Peso: {pokemon.weight}</p>
                    <img src={pokemon.image} alt={pokemon.name} />
                  </div>
                ))
              }
              {pokeList > 0 
                ? <button onClick={prevPokeList} className="button-prev">Anterior</button>
                : <button style={{pointerEvents:'none'}} disabled className="button-prev">Anterior</button>
              }
              <button onClick={nextPokeList} className="button-next">Siguiente</button>
              {pokeList === 0 && 
                <form className="limit-pokemons">
                <label>
                  Limite de pokemons a mostrar
                  <div className="flex-container">
                    <input min={1} type="number" className="input-limit" />
                    <button onClick={handleLimitPokemons} type="submit">Ver</button>
                  </div>
                </label>
              </form>}
              <button onClick={resetValues} className="reset-btn">Volver al inicio</button>
            </>
      }
    </div>
  )
}
