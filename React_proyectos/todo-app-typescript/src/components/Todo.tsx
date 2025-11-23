import { useRef, useState } from "react";
import { type TodoId, type Todo as TodoType } from "../types";

interface Props extends TodoType {
  handleDelete: ({ id }: TodoId) => void
  setIsEditing: (title: string) => void
  handleEditTodo: ({ id, title }: { id: string, title: string}) => void
  handleToggleComplete: ({id, completed}: Pick<TodoType, 'id' | 'completed'>) => void
}

const Todo: React.FC<Props> = ({ id, title, completed, handleDelete, setIsEditing, handleToggleComplete }) => {
  const [editedTitle, setEditedTitle] = useState(title)
  const inputEditTitle = useRef<HTMLInputElement>(null)

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter') {
      setEditedTitle(editedTitle.trim())

      if (editedTitle !== title) {
        setEditedTitle({ id, title: editedTitle })
      }

      if (editedTitle === '') handleDelete(id)
      setIsEditing('')
    }

    if (e.key === 'Escape') {
      setEditedTitle(title)
      setIsEditing('')
    }
  }

  return (
    <div className="view">
      <input
        type="checkbox"
        className="toggle"
        checked={completed}
        onChange={(e) => {handleToggleComplete({id, completed: e.target.checked})}}
      />
      <label>{title}</label>
      <button 
        className="destroy"
        onClick={() => handleDelete({ id })}
      />
      <input
        className='edit'
        value={editedTitle}
        onChange={(e) => { setEditedTitle(e.target.value) }}
        onKeyDown={handleKeyDown}
        onBlur={() => { setIsEditing('') }}
        ref={inputEditTitle}
      />
    </div>
  );
};

export default Todo;
