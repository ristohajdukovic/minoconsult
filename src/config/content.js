function containsClientTodo(value) {
  if (typeof value === 'string') return /\bTODO_CLIENT\b/.test(value);
  if (Array.isArray(value)) return value.some(containsClientTodo);
  if (!value || typeof value !== 'object') return false;
  return Object.values(value).some(containsClientTodo);
}

export function filterTodoClientContent(value) {
  if (typeof value === 'string') {
    return containsClientTodo(value) ? undefined : value;
  }

  if (Array.isArray(value)) {
    return value.map(filterTodoClientContent).filter((item) => item !== undefined);
  }

  if (!value || typeof value !== 'object') return value;

  if ('title' in value && containsClientTodo(value.title)) return undefined;

  if ('question' in value && 'answer' in value && containsClientTodo(value.answer)) {
    return undefined;
  }

  return Object.fromEntries(
    Object.entries(value)
      .map(([key, item]) => [key, filterTodoClientContent(item)])
      .filter(([, item]) => item !== undefined),
  );
}
