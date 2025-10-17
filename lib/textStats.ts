export interface TextStatistics {
  characters: number;
  charactersNoSpaces: number;
  words: number;
  sentences: number;
  lines: number;
  paragraphs: number;
  readingTime: number; // in minutes
}

export function calculateTextStats(text: string): TextStatistics {
  if (!text || text.trim() === '') {
    return {
      characters: 0,
      charactersNoSpaces: 0,
      words: 0,
      sentences: 0,
      lines: 0,
      paragraphs: 0,
      readingTime: 0,
    };
  }

  // Characters
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, '').length;

  // Words: split by whitespace and filter out empty strings
  const words = text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0).length;

  // Sentences: split by sentence-ending punctuation
  const sentences = text
    .split(/[.!?]+/)
    .filter((sentence) => sentence.trim().length > 0).length;

  // Lines: split by newline
  const lines = text.split('\n').length;

  // Paragraphs: groups of text separated by blank lines
  const paragraphs = text
    .split(/\n\s*\n/)
    .filter((para) => para.trim().length > 0).length;

  // Reading time: average reading speed is 200 words per minute
  const readingTime = Math.ceil(words / 200);

  return {
    characters,
    charactersNoSpaces,
    words,
    sentences,
    lines,
    paragraphs,
    readingTime,
  };
}

