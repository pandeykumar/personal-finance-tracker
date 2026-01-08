import { useEffect } from 'react';

export function useKeyboardShortcuts(shortcuts) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Check if user is typing in an input/textarea
      const isTyping = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);

      for (const shortcut of shortcuts) {
        const { key, ctrlKey = false, metaKey = false, shiftKey = false, handler, allowInInput = false } = shortcut;

        // Skip if typing and shortcut doesn't allow input
        if (isTyping && !allowInInput) continue;

        // Check if key matches
        const keyMatches = event.key.toLowerCase() === key.toLowerCase();

        // Check modifiers
        const ctrlMatches = ctrlKey ? (event.ctrlKey || event.metaKey) : !event.ctrlKey && !event.metaKey;
        const shiftMatches = shiftKey ? event.shiftKey : !event.shiftKey;

        if (keyMatches && ctrlMatches && shiftMatches) {
          event.preventDefault();
          handler();
          break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]);
}
