export const TODO_MAX_TITLE_LENGTH = 500;

export function isValidTodoTitle(title: string): boolean {
  const trimmed = title.trim();
  return trimmed.length > 0 && trimmed.length <= TODO_MAX_TITLE_LENGTH;
}
