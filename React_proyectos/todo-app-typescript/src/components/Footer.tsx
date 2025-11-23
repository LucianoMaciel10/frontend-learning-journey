import { type FilterValues } from "../types"
import Filters from "./Filters"

interface Props {
  activeCount: number
  completedCount: number
  onClearCompleted: () => void
  filtersSelected: FilterValues
  handleFilterChange: (filter: FilterValues) => void
}

const Footer: React.FC<Props> = ({ 
  activeCount = 0, 
  completedCount = 0, 
  onClearCompleted,
  filtersSelected,
  handleFilterChange
  }) => {
  return (
    <footer className="footer">
      <span className="todo-count">
        <strong>{activeCount}</strong> tareas pendientes
      </span>
      
      <Filters 
        filtersSelected={filtersSelected}
        onFilterChange={handleFilterChange}
      />

      {
        completedCount !== 0 && (
          <button
            className="clear-completed"
            onClick={onClearCompleted}
            >
            Borrar completados
          </button>
        )
      }
    </footer>
  )
}

export default Footer