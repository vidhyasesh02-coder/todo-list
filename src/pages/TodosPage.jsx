

import { useAuth } from '../contexts/useAuth';
import styles from './TodosPage.module.css';
import { useEffect, useReducer } from 'react';

import { useSearchParams } from 'react-router';

import TodoForm from '../features/Todos/TodoForm';
import TodoList from '../features/Todos/TodoList/TodoList';
import SortBy from '../shared/SortBy';
import StatusFilter from '../shared/StatusFilter';

import useDebounce from '../utils/useDebounce';
import FilterInput from '../shared/FilterInput';
import {
  todoReducer,
  initialTodoState,
  TODO_ACTIONS,
} from '../reducers/todoReducer';


function TodosPage() {
  const { token } = useAuth();

  const [searchParams, setSearchParams] = useSearchParams();

  const statusFilter = searchParams.get('status') || 'all';

const pageParam = Number(searchParams.get('page'));
const limitParam = Number(searchParams.get('limit'));

const page = Number.isFinite(pageParam) && pageParam >= 0 ? pageParam : 0;
const limit =
  Number.isFinite(limitParam) && limitParam > 0 ? limitParam : 99;
  
  const [state, dispatch] = useReducer(todoReducer, initialTodoState);

  const {
    todoList,
    error,
    filterError,
    isTodoListLoading,
    sortBy,
    sortDirection,
    filterTerm,
    dataVersion,
  } = state;

  const debouncedFilterTerm = useDebounce(filterTerm, 300);


const handleFilterChange = (newTerm) => {
  dispatch({
    type: TODO_ACTIONS.SET_FILTER,
    payload: { filterTerm: newTerm },
  });
};





  useEffect(() => {
  async function fetchTodos() {
    dispatch({ type: TODO_ACTIONS.FETCH_START });
    

    try {
   
       
const paramsObject = {
  sortBy,
  sortDirection,
  page,
  limit,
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

      if (response.status === 404) {
  const errorData = await response.json();

  if (errorData.message === 'No tasks found for user') {
    dispatch({
      type: TODO_ACTIONS.FETCH_SUCCESS,
      payload: { todos: [] },
    });
    return;
  }
}

if (!response.ok) {
  throw new Error('Failed to fetch todos');
}

const data = await response.json();

dispatch({
  type: TODO_ACTIONS.FETCH_SUCCESS,
  payload: { todos: data.tasks },
});
      
    }  catch {
    const isFilterError =
    debouncedFilterTerm ||
    sortBy !== 'createdAt' ||
    sortDirection !== 'desc';

  dispatch({
    type: TODO_ACTIONS.FETCH_ERROR,
    payload: {
      message: isFilterError
  ? 'Unable to filter or sort todos. Please try again.'
  : 'Unable to load your todos. Please try again.',
      isFilterError: Boolean(isFilterError),
    },
  });
}


  }
  if (token) {
    fetchTodos();
  }
}, [token, sortBy, sortDirection, debouncedFilterTerm, page, limit]);


const handlePageChange = (nextPage) => {
  const safePage = Math.max(0, nextPage);
  const nextParams = new URLSearchParams(searchParams);

  nextParams.set('page', String(safePage));
  nextParams.set('limit', String(limit));

  setSearchParams(nextParams);
};

  async function addTodo(todoTitle) {
  const newTodo = {
    id: Date.now(),
    title: todoTitle,
    isCompleted: false,
  };

  // Optimistically add the todo
  dispatch({
    type: TODO_ACTIONS.ADD_TODO_START,
    payload: { newTodo },
  });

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

    // Replace temporary todo with server todo
    dispatch({
      type: TODO_ACTIONS.ADD_TODO_SUCCESS,
      payload: {
        temporaryId: newTodo.id,
        todo: data,
      },
    });

  } catch  {
    // Remove temporary todo if adding fails
    dispatch({
      type: TODO_ACTIONS.ADD_TODO_ERROR,
      payload: {
        temporaryId: newTodo.id,
        message: 'Unable to add your todo. Please try again.',
      },
    });
  }
}



async function completeTodo(id) {
  // Save the original todo in case the request fails
  const originalTodo = todoList.find(todo => todo.id === id);

  if (!originalTodo) return;

  // Optimistically mark the todo as completed
  dispatch({
    type: TODO_ACTIONS.COMPLETE_TODO_START,
    payload: { id },
  });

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

    dispatch({
      type: TODO_ACTIONS.COMPLETE_TODO_SUCCESS,
      payload: { id },
    });

  } catch   {
      // Restore the original todo if the request fails
    dispatch({
      type: TODO_ACTIONS.COMPLETE_TODO_ERROR,
      payload: {
        id,
        originalTodo,
        message: 'Unable to complete your todo. Please try again.',
      },
    });
  }
}




async function updateTodo(editedTodo) {
  // Save the original todo in case the request fails
  const originalTodo = todoList.find(
    todo => todo.id === editedTodo.id
  );

  if (!originalTodo) return;

  // Optimistically update the todo
  dispatch({
    type: TODO_ACTIONS.UPDATE_TODO_START,
    payload: { editedTodo },
  });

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

    dispatch({
      type: TODO_ACTIONS.UPDATE_TODO_SUCCESS,
      payload: { id: editedTodo.id },
    });

  } catch  {
    // Restore the original todo if the request fails
    dispatch({
      type: TODO_ACTIONS.UPDATE_TODO_ERROR,
      payload: {
        id: editedTodo.id,
        originalTodo,
        message: 'Unable to update your todo. Please try again.',
      },
    });
  }



 

}


async function deleteTodo(id) {
  // Save the original todo and its position in case the request fails
  const originalIndex = todoList.findIndex(todo => todo.id === id);
  const originalTodo = todoList[originalIndex];

  if (!originalTodo) return;

  // Optimistically remove the todo
  dispatch({
    type: TODO_ACTIONS.DELETE_TODO_START,
    payload: { id },
  });

  try {
    const response = await fetch(`/api/tasks/${id}`, {
      method: 'DELETE',
      headers: {
        'X-CSRF-TOKEN': token,
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to delete todo');
    }

    dispatch({
      type: TODO_ACTIONS.DELETE_TODO_SUCCESS,
      payload: { id },
    });

  } catch  {
    // Restore the original todo if deletion fails
    dispatch({
      type: TODO_ACTIONS.DELETE_TODO_ERROR,
      payload: {
        index: originalIndex,
        originalTodo,
        message: 'Unable to delete your todo. Please try again.',
      },
    });
  }
}

  
  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>My Todos</h2>
        <p className={styles.pageDescription}>
          Organize your tasks and track your progress.
        </p>
      </header>

      {error && (
        <div className={styles.errorMessage} role="alert">
          <p>{error}</p>
          <button
            type="button"
            onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_ERROR })}
          >
            Clear Error
          </button>
        </div>
      )}

      {filterError && (
        <div className={styles.filterError} role="alert">
          <p>{filterError}</p>
          <button
            type="button"
            onClick={() =>
              dispatch({ type: TODO_ACTIONS.CLEAR_FILTER_ERROR })
            }
          >
            Clear Filter Error
          </button>
          <button
            type="button"
            onClick={() => dispatch({ type: TODO_ACTIONS.RESET_FILTERS })}
          >
            Reset Filters
          </button>
        </div>
      )}

      {isTodoListLoading && (
        <p className={styles.loading} role="status">
          Loading todos...
        </p>
      )}

      <section className={styles.controlPanel} aria-label="Todo controls">
        <StatusFilter />

        <SortBy
          sortBy={sortBy}
          sortDirection={sortDirection}
          onSortByChange={(newSortBy) =>
            dispatch({
              type: TODO_ACTIONS.SET_SORT,
              payload: { sortBy: newSortBy, sortDirection },
            })
          }
          onSortDirectionChange={(newSortDirection) =>
            dispatch({
              type: TODO_ACTIONS.SET_SORT,
              payload: { sortBy, sortDirection: newSortDirection },
            })
          }
        />

        <FilterInput
          filterTerm={filterTerm}
          onFilterChange={handleFilterChange}
        />
      </section>

      <section className={styles.addTodoPanel}>
        <h3 className={styles.sectionTitle}>Add a New Todo</h3>
        <TodoForm onAddTodo={addTodo} />
      </section>

      <section className={styles.listPanel} aria-label="Todo list">
        <TodoList
          todoList={todoList}
          onCompleteTodo={completeTodo}
          onUpdateTodo={updateTodo}
          dataVersion={dataVersion}
          statusFilter={statusFilter}
          onDeleteTodo={deleteTodo}
        />
      </section>

      <nav className={styles.pagination} aria-label="Todo list pagination">
        <button
          type="button"
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 0}
        >
          Previous
        </button>

        <span>Page {page + 1}</span>

        <button
          type="button"
          onClick={() => handlePageChange(page + 1)}
        >
          Next
        </button>
      </nav>
    </main>
  );
}
export default TodosPage;
