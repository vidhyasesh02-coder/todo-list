// src/utils/todoValidation.js
const MAX_TODO_TITLE_LENGTH = 100;

export function isValidTodoTitle(title) {
  const trimmedTitle = title.trim();

  if (trimmedTitle === '') {
    return false;
  }

  if (/^\d+$/.test(trimmedTitle)) {
    return false;
  }

  if (trimmedTitle.length > MAX_TODO_TITLE_LENGTH) {
    return false;
  }

  return true;
}