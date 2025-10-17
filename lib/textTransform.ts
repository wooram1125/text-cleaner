// Case conversion functions
export function toUpperCase(text: string): string {
  return text.toUpperCase();
}

export function toLowerCase(text: string): string {
  return text.toLowerCase();
}

export function toTitleCase(text: string): string {
  return text.replace(/\w\S*/g, (word) => {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  });
}

export function toSentenceCase(text: string): string {
  return text
    .toLowerCase()
    .replace(/(^\s*\w|[.!?]\s*\w)/g, (match) => match.toUpperCase());
}

export function toggleCase(text: string): string {
  return text
    .split('')
    .map((char) => {
      if (char === char.toUpperCase()) {
        return char.toLowerCase();
      } else {
        return char.toUpperCase();
      }
    })
    .join('');
}

export function toCamelCase(text: string): string {
  return text
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
      return index === 0 ? word.toLowerCase() : word.toUpperCase();
    })
    .replace(/\s+/g, '');
}

export function toSnakeCase(text: string): string {
  return text
    .replace(/\W+/g, ' ')
    .split(/ |\B(?=[A-Z])/)
    .map((word) => word.toLowerCase())
    .join('_');
}

export function toKebabCase(text: string): string {
  return text
    .replace(/\W+/g, ' ')
    .split(/ |\B(?=[A-Z])/)
    .map((word) => word.toLowerCase())
    .join('-');
}

// Duplicate removal functions
export function removeDuplicateLines(text: string): string {
  const lines = text.split('\n');
  const uniqueLines = Array.from(new Set(lines));
  return uniqueLines.join('\n');
}

export function removeConsecutiveDuplicateWords(text: string): string {
  return text.replace(/\b(\w+)(\s+\1)+\b/gi, '$1');
}

export function removeEmptyLines(text: string): string {
  return text
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .join('\n');
}

export function removeBlankLines(text: string): string {
  return text.replace(/^\s*[\r\n]/gm, '');
}

// Special character handling
export function removeSpecialCharacters(text: string): string {
  return text.replace(/[^a-zA-Z0-9\s가-힣]/g, '');
}

export function extractNumbers(text: string): string {
  return text.replace(/[^0-9]/g, '');
}

export function extractLetters(text: string): string {
  return text.replace(/[^a-zA-Z가-힣\s]/g, '');
}

export function removeEmojis(text: string): string {
  return text.replace(
    /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
    ''
  );
}

export function removePunctuation(text: string): string {
  return text.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"']/g, '');
}

// Text transformation functions
export function reverseText(text: string): string {
  return text.split('').reverse().join('');
}

export function reverseLines(text: string): string {
  return text
    .split('\n')
    .map((line) => line.split('').reverse().join(''))
    .join('\n');
}

export function sortLines(text: string, descending: boolean = false): string {
  const lines = text.split('\n');
  const sorted = lines.sort((a, b) => {
    if (descending) {
      return b.localeCompare(a);
    }
    return a.localeCompare(b);
  });
  return sorted.join('\n');
}

export function shuffleLines(text: string): string {
  const lines = text.split('\n');
  for (let i = lines.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lines[i], lines[j]] = [lines[j], lines[i]];
  }
  return lines.join('\n');
}

// Formatting functions
export function removeMarkdown(text: string): string {
  return text
    // Headers
    .replace(/#{1,6}\s?/g, '')
    // Bold
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    // Italic
    .replace(/(\*|_)(.*?)\1/g, '$2')
    // Links
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    // Images
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    // Code blocks
    .replace(/```[^`]*```/g, '')
    // Inline code
    .replace(/`([^`]+)`/g, '$1')
    // Lists
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '');
}

export function formatJSON(text: string): { result: string; error?: string } {
  try {
    const parsed = JSON.parse(text);
    return { result: JSON.stringify(parsed, null, 2) };
  } catch (error) {
    return {
      result: text,
      error: error instanceof Error ? error.message : 'Invalid JSON',
    };
  }
}

export function addIndentation(text: string, spaces: number = 2): string {
  const indent = ' '.repeat(spaces);
  return text
    .split('\n')
    .map((line) => indent + line)
    .join('\n');
}

export function removeIndentation(text: string): string {
  return text
    .split('\n')
    .map((line) => line.trimStart())
    .join('\n');
}

