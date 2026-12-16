
import { useState } from 'react';
import TextInputWithLabel from '../../../shared/TextInputWithLabel';
import { isValidTodoTitle } from '../../../utils/todoValidation';
import styles from './TodoListItem.module.css';

function TodoListItem({
  todo,
  onCompleteTodo,
  onUpdateTodo,
  onDeleteTodo,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [workingTitle, setWorkingTitle] = useState(todo.title);

  const handleEdit = (event) => {
    setWorkingTitle(event.target.value);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setWorkingTitle(todo.title);
  };

  const handleUpdate = (event) => {
  if (!isEditing) return;

  event.preventDefault();

  if (!isValidTodoTitle(workingTitle)) {
    return;
  }

  onUpdateTodo({ ...todo, title: workingTitle.trim() });

  setIsEditing(false);
};

  return (
    <li className={styles.todoItem}>
      {isEditing ? (
        <form onSubmit={handleUpdate} className={styles.editForm}>
          <TextInputWithLabel
            elementId={`editTodo-${todo.id}`}
            labelText="Edit Todo"
            value={workingTitle}
            maxLength={100}
            onChange={handleEdit}
          />

          <button type="button" onClick={handleCancel}>
            Cancel
          </button>

          <button
            type="submit"
            disabled={!isValidTodoTitle(workingTitle)}
          >
            Update
          </button>
        </form>
      ) : (
        <>
          <input
            className={styles.checkbox}
            type="checkbox"
            checked={todo.isCompleted}
            onChange={() => onCompleteTodo(todo.id)}
            aria-label={`Mark ${todo.title} as ${
              todo.isCompleted ? 'active' : 'completed'
            }`}
          />

          <button
            type="button"
            className={`${styles.todoTitle} ${
              todo.isCompleted ? styles.completed : ''
            }`}
            onClick={() => setIsEditing(true)}
            aria-label={`Edit ${todo.title}`}
          >
            {todo.title}
          </button>

          <button
            type="button"
            className={styles.deleteButton}
            onClick={() => onDeleteTodo(todo.id)}
            aria-label={`Delete ${todo.title}`}
          >
            Delete
          </button>
        </>
      )}
    </li>
  );
}

export default TodoListItem;
