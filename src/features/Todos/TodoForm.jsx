import TextInputWithLabel from '../../shared/TextInputWithLabel';

import { isValidTodoTitle } from '../../utils/todoValidation';

import { useRef, useState } from 'react';

function TodoForm({ onAddTodo }) {
  const inputRef = useRef();

  const [workingTodoTitle, setWorkingTodoTitle] = useState('');

  const handleAddTodo = (event) => {
  event.preventDefault();

  if (!isValidTodoTitle(workingTodoTitle)) {
    return;
  }

  onAddTodo(workingTodoTitle.trim());

  setWorkingTodoTitle('');

  inputRef.current.focus();
};

  return (
    <form onSubmit={handleAddTodo}>
      <TextInputWithLabel
  elementId="todoTitle"
  labelText="Todo"
  ref={inputRef}
  value={workingTodoTitle}
  maxLength={100}
  onChange={(event) => setWorkingTodoTitle(event.target.value)}
/>

      <button
        type="submit"
        
        disabled={!isValidTodoTitle(workingTodoTitle)}
      >
        Add Todo
      </button>
    </form>
  );
}

export default TodoForm;





