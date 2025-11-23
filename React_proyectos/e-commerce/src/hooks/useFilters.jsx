import { useContext } from "react"
import { filtersContext } from "../context/filters"


export function useFilters() {
  const { filters, setFilters } = useContext(filtersContext)

  const filterProducts = (products) => {
    return products.filter(prod => {
      return (
        prod.price >= filters.minPrice &&
        (
          filters.category === 'all' ||
          prod.category === filters.category
        )
      )
    })
  }

  return { filterProducts, setFilters, filters }
}