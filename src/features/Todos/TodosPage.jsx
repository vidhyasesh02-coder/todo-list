

import { useEffect, useState, useCallback } from 'react';

import TodoForm from './TodoForm';
import TodoList from './TodoList/TodoList';
import SortBy from '../../shared/SortBy';

import useDebounce from '../../utils/useDebounce';
import FilterInput from '../../shared/FilterInput';


function TodosPage({ token }) {
  const [todoList, setTodoList] = useState([]);
  const [error, setError] = useState('');
  const [filterError, setFilterError] = useState('');
  
  const [isTodoListLoading, setIsTodoListLoading] = useState(false);
  const [sortBy, setSortBy] = useState('createdAt');
const [sortDirection, setSortDirection] = useState('desc');
const [filterTerm, setFilterTerm] = useState('');
const debouncedFilterTerm = useDebounce(filterTerm, 300);
const [dataVersion, setDataVersion] = useState(0);


const invalidateCache = useCallback(() => {
 // console.log('Invalidating memo cache after todo mutation');
  setDataVersion(prev => prev + 1);
}, []);

const handleFilterChange = (newTerm) => {
  setFilterTerm(newTerm);
};

  useEffect(() => {
  async function fetchTodos() {
    setIsTodoListLoading(true);
    setError('');

    try {
    /*  const params = new URLSearchParams({
        sortBy,       
        sortDirection,
  limit: 100,
      }); */
      
      const paramsObject = {
  sortBy,
  sortDirection,
  limit: 100,
};

if (debouncedFilterTerm) {
  paramsObject.find = debouncedFilterTerm;
}

const params = new URLSearchParams(paramsObject);

      const response = await fetch(`/api/tasks?${params}`, {
        headers: {
          'X-CSRF-TOKEN': token,
        },
        credentials: 'include',
      });

      if (response.status === 401) {
        throw new Error('unauthorized');
      }

      if (!response.ok) {
        throw new Error('Failed to fetch todos');
      }

      const data = await response.json();
      setTodoList(data.tasks);
      setFilterError('');
    } catch (error) {
  if (debouncedFilterTerm || sortBy !== 'createdAt' || sortDirection !== 'desc') {
    setFilterError(`Error filtering/sorting todos: ${error.message}`);
  } else {
    setError(`Error fetching todos: ${error.message}`);
  }
} finally {
  setIsTodoListLoading(false);
}
  }

  if (token) {
    fetchTodos();
  }
}, [token, sortBy, sortDirection, debouncedFilterTerm]);

  async function addTodo(todoTitle) {
  const newTodo = {
    id: Date.now(),
    title: todoTitle,
    isCompleted: false,
  };

  // Optimistically add the todo to the list
  setTodoList(previous => [newTodo, ...previous]);

  try {
    const response = await fetch('/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': token,
      },
      credentials: 'include',
      body: JSON.stringify({
        title: todoTitle,
        isCompleted: false,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to add todo');
    }

    const data = await response.json();


    // Replace temporary todo with the server todo
    setTodoList(previous =>
  previous.map(todo =>
    todo.id === newTodo.id ? data : todo
  )
);


  invalidateCache();
  } catch (error) {
    // Remove the failed todo
    setTodoList(previous =>
      previous.filter(todo => todo.id !== newTodo.id)
    );

    setError(error.message);
  }
}

  async function completeTodo(id) {
  // Find and save the original todo in case the request fails
  const originalTodo = todoList.find(todo => todo.id === id);

  if (!originalTodo) return;

  // Immediately mark the todo as completed on the screen
  setTodoList(previous =>
    previous.map(todo =>
      todo.id === id
        ? { ...todo, isCompleted: true }
        : todo
    )
  );

  try {
    const response = await fetch(`/api/tasks/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': token,
      },
      credentials: 'include',
      body: JSON.stringify({
        isCompleted: true,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to complete todo');
    }
invalidateCache();

  } catch (error) {
    // Restore the original todo if the request fails
    setTodoList(previous =>
      previous.map(todo =>
        todo.id === id ? originalTodo : todo
      )
    );

    setError(error.message);
  }
}

  async function updateTodo(editedTodo) {
  // Find and save the original todo in case the request fails
  const originalTodo = todoList.find(
    todo => todo.id === editedTodo.id
  );

  if (!originalTodo) return;

  // Immediately update the todo on the screen
  setTodoList(previous =>
    previous.map(todo =>
      todo.id === editedTodo.id
        ? { ...todo, ...editedTodo }
        : todo
    )
  );

  try {
    const response = await fetch(`/api/tasks/${editedTodo.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': token,
      },
      credentials: 'include',
      body: JSON.stringify({
        title: editedTodo.title,
        isCompleted: editedTodo.isCompleted,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to update todo');
    }
invalidateCache();
  } catch (error) {
    // Restore the original todo if the request fails
    setTodoList(previous =>
      previous.map(todo =>
        todo.id === editedTodo.id ? originalTodo : todo
      )
    );

    setError(error.message);
  }
}
  return (
  <div>
    {error && (
      <div>
        <p>{error}</p>
        <button type="button" onClick={() => setError('')}>
          Clear Error
        </button>
      </div>
    )}

{filterError && (
  <div>
    <p>{filterError}</p>

    <button type="button" onClick={() => setFilterError('')}>
      Clear Filter Error
    </button>

    <button
      type="button"
      onClick={() => {
        setFilterTerm('');
        setSortBy('createdAt');
        setSortDirection('desc');
        setFilterError('');
      }}
    >
      Reset Filters
    </button>
  </div>
)}




    {isTodoListLoading && <p>Loading todos...</p>}

   <SortBy
  sortBy={sortBy}
  sortDirection={sortDirection}
  onSortByChange={setSortBy}
  onSortDirectionChange={setSortDirection}
/>


<FilterInput
  filterTerm={filterTerm}
  onFilterChange={handleFilterChange}
/>
<TodoForm onAddTodo={addTodo} />

    <TodoList
      todoList={todoList}
      onCompleteTodo={completeTodo}
      onUpdateTodo={updateTodo}
      dataVersion={dataVersion}
    />
  </div>
);
}

export default TodosPage;
