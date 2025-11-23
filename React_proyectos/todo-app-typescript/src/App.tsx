import { useState } from "react"
import Todos from "./components/Todos"
import { FilterValues, type TodoId, TodoTitle, Todo as TodoType } from "./types"
import { TODO_FILTERS } from "./consts"
import Footer from "./components/Footer"
import { Header } from "./components/Header"

const todosEjemplo = [
  {
    id: '1',
    title: 'algo',
    completed: false
  },
  {
    id: '2',
    title: 'otra cosa',
    completed: true
  },
  {
    id: '3',
    title: 'otra cualquier cosa',
    completed: false
  }
]

function App(): JSX.Element {  
  const [todos, setTodos] = useState(todosEjemplo)
  const [filtersSelected, setFilterSelected] = useState<FilterValues>(TODO_FILTERS.ALL)

  const handleDelete = ({ id }: TodoId): void => {
    setTodos(todos.filter(todo => todo.id !== id))
  } 

  const handleCompleted = ({id, completed}: Pick<TodoType, 'id' | 'completed'>
  ): void => {
    const newTodos = todos.map(todo => {
      if(todo.id === id) {
        return {
          ...todo,
          completed
        }
      }
      return todo
    })
    setTodos(newTodos)
  } 

  const handleFilterChange = (filter: FilterValues): void => {
    setFilterSelected(filter)
  }

  const activeCount = todos.filter(todo => !todo.completed).length
  const completedCount = todos.length - activeCount

  const filteredTodos = todos.filter(todo => {
    if(filtersSelected === TODO_FILTERS.ACTIVE) return !todo.completed
    if(filtersSelected === TODO_FILTERS.COMPLETED) return todo.completed
    return todo
  })

  const handleClearCompleted = (): void => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  const handleAddTodo = ({ title }: TodoTitle):void => {
    const newTodo = {
      title,
      id: crypto.randomUUID(),
      completed: false
    }

    const newTodos = [
      ...todos,
      newTodo
    ]

    setTodos(newTodos)
  }

  const handleEditTodo = ({ id, title }: { id: string, title: string }): void => {
    const newTodo = todos.map(todo => {
      if (todo.id === id) {
        return {
          ...todo,
          title
        }
      }
      return todo
    })
    setTodos(newTodo)
  }

  return (
    <div className="todoapp">
      <Header onAddTodo={handleAddTodo} />

      <Todos 
        todos={filteredTodos}
        onEditTodo={handleEditTodo}
        onDelete={handleDelete} 
        onToggleCompleted={handleCompleted}
      /> 
      <Footer 
        activeCount={activeCount}
        completedCount={completedCount}
        filtersSelected={filtersSelected}
        onClearCompleted={handleClearCompleted}
        handleFilterChange={handleFilterChange}
      />
    </div>
  )
}

export default App
