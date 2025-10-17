export interface CleanOptions {
  removeExtraSpaces: boolean;
  removeHtmlTags: boolean;
  removeLineBreaks: boolean;
}

export function cleanText(text: string, options: CleanOptions): string {
  let result = text;

  // Remove HTML tags
  if (options.removeHtmlTags) {
    result = result.replace(/<[^>]*>/g, '');
    // Also decode common HTML entities
    result = result
      .replace(/&nbsp;/g, ' ')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");
  }

  // Remove extra spaces
  if (options.removeExtraSpaces) {
    // Replace various types of whitespace with a single space
    // Includes: spaces, tabs, non-breaking spaces, full-width spaces
    result = result.replace(/[\s\u00A0\u3000]+/g, ' ');
    // Remove spaces at the beginning and end of each line
    result = result.split('\n').map(line => line.trim()).join('\n');
  }

  // Remove line breaks
  if (options.removeLineBreaks) {
    // Replace multiple consecutive line breaks with a single one first
    result = result.replace(/\n{3,}/g, '\n\n');
    // Then convert line breaks to spaces
    result = result.replace(/\n+/g, ' ');
    // Clean up any resulting multiple spaces
    result = result.replace(/\s+/g, ' ');
  } else {
    // Just normalize line breaks if not removing them
    result = result.replace(/\n{3,}/g, '\n\n');
  }

  // Final trim
  result = result.trim();

  return result;
}

