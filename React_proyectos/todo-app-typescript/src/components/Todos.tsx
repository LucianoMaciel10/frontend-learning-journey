import { type TodoId, type ListOfTodos } from "../types";
import Todo from "./Todo";
import { Todo as TodoType } from "../types";
import { useState } from "react";

interface Props {
  todos: ListOfTodos;
  onEditTodo: ({ id, title }: { id: string, title: string }) => void
  onDelete: ({ id }: TodoId) => void
  onToggleCompleted: ({id, completed}: Pick<TodoType, 'id' | 'completed'>) => void
}

const Todos: React.FC<Props> = ({ todos, onDelete, onToggleCompleted, onEditTodo }) => {
  const [isEditing, setIsEditing] = useState('')

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li 
          key={todo.id} 
          onDoubleClick={() => setIsEditing(todo.id)}
          className={`
            ${todo.completed ? "completed" : ""}
            ${isEditing === todo.id ? "editing" : ""}
          `}
        >
          <Todo
            key= {todo.id}
            id={todo.id}
            title={todo.title}
            setIsEditing={setIsEditing}
            handleEditTodo={onEditTodo}
            completed={todo.completed}
            handleDelete={onDelete}
            handleToggleComplete={onToggleCompleted}
          />
        </li>
      ))}
    </ul>
  );
};

export default Todos;
