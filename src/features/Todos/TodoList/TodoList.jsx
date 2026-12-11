
import { useMemo } from 'react';
import TodoListItem from './TodoListItem.jsx';

function TodoList({
  todoList,
  onCompleteTodo,
  onUpdateTodo,
  dataVersion,
  statusFilter,
}) {
  const filteredTodoList = useMemo(() => {
    if (statusFilter === 'active') {
      return todoList.filter((todo) => !todo.isCompleted);
    }

    if (statusFilter === 'completed') {
      return todoList.filter((todo) => todo.isCompleted);
    }

    return todoList;
  }, [todoList, dataVersion, statusFilter]);

  let emptyMessage = '';

  if (statusFilter === 'active') {
    emptyMessage = 'No active todos found.';
  } else if (statusFilter === 'completed') {
    emptyMessage = 'No completed todos found.';
  } else {
    emptyMessage = 'Add todo above to get started.';
  }

  return (
    <>
      {filteredTodoList.length === 0 ? (
        <p>{emptyMessage}</p>
      ) : (
        <ul>
          {filteredTodoList.map((todo) => (
            <TodoListItem
              key={todo.id}
              todo={todo}
              onCompleteTodo={onCompleteTodo}
              onUpdateTodo={onUpdateTodo}
            />
          ))}
        </ul>
      )}
    </>
  );
}

export default TodoList;
