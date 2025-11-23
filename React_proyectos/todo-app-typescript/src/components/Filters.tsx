import { FILTERS_BUTTONS } from "../consts";
import { type FilterValues } from "../types";

interface Props {
  onFilterChange: (filter: FilterValues) => void
  filtersSelected: FilterValues
}

const Filters: React.FC<Props> = ({ filtersSelected, onFilterChange }) => {
  return (
    <ul className="filters">
      {
        Object.entries(FILTERS_BUTTONS).map(([key, { href, literal }]) => {
          const isSelected = key === filtersSelected
          const classname = isSelected ? 'selected' : ''
          return (
            <li key={key}>
              <a
                href={href}
                className={classname}
                onClick={(e) => {
                  e.preventDefault()
                  onFilterChange(key as FilterValues)
                }}
              >
                {literal}
              </a>
            </li>
          )
        })
      }
    </ul>
  )
}

export default Filters
