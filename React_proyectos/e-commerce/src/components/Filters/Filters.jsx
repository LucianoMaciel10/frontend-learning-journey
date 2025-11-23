import { useId } from 'react'
import './Filters.css' 
import { useFilters } from '../../hooks/useFilters'

export function Filters() {
  const { filters, setFilters } = useFilters()

  const categoryFilterId = useId()
  const minPriceFilterId = useId()

  const handleMinPrice = (e) => {
    setFilters(prevState => ({
      ...prevState,
      minPrice: e.target.value
    }))
  } 

  const handleCategory = (e) => {
    setFilters(prevState => ({
      ...prevState,
      category: e.target.value
    }))
  }


  return (
    <section className='filters'>
      <div>
        <label htmlFor={minPriceFilterId}>Precio a partir de:</label>
        <input 
          type="range" 
          id={minPriceFilterId}
          min={0} 
          max={1000}
          onChange={handleMinPrice}
          value={filters.minPrice}
        />
        <span>{filters.minPrice}</span>
      </div>

      <div>
        <label htmlFor={categoryFilterId}>Categoria</label>
        <select id={categoryFilterId} onChange={handleCategory}>
          <option value="all">Todos</option>
          <option value="beauty">Belleza</option>
          <option value="fragrances">Fragancias</option>
          <option value="groceries">Comestibles</option>
          <option value="furniture">Muebles</option>
        </select>
      </div>

    </section>
  )
}