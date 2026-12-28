/**
 * For page-wide keyboard shortcuts: true when the key press belongs to something else, such as
 * a link or button that has focus, a text box, a browser shortcut, or a key being held down.
 */
export function isKeyForSomethingElse(event: KeyboardEvent): boolean {
  if (event.repeat || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return true;
  const target = event.target;
  return target instanceof Element && target.closest('a, button, input, textarea, select, summary, [contenteditable]') !== null;
}
