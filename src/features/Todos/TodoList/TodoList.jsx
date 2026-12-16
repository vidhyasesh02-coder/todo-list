
import { useMemo } from 'react';
import TodoListItem from './TodoListItem.jsx';

function TodoList({
  todoList,
  onCompleteTodo,
  onUpdateTodo,
  onDeleteTodo,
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
  },  [todoList,  dataVersion, statusFilter]);

  const emptyMessage =
  statusFilter === 'active'
    ? 'No active todos found.'
    : statusFilter === 'completed'
      ? 'No completed todos found.'
      : 'Add todo above to get started.';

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
              onDeleteTodo={onDeleteTodo}
            />
          ))}
        </ul>
      )}
    </>
  );
}

export default TodoList;
