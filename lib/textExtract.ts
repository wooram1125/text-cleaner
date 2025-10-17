// Extraction functions
export function extractEmails(text: string): string[] {
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  return text.match(emailRegex) || [];
}

export function extractURLs(text: string): string[] {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.match(urlRegex) || [];
}

export function extractPhoneNumbers(text: string): string[] {
  // Supports various phone number formats
  const phoneRegex =
    /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}|\d{2,3}-\d{3,4}-\d{4}/g;
  return text.match(phoneRegex) || [];
}

export function extractNumbersOnly(text: string): string[] {
  const numberRegex = /\d+/g;
  return text.match(numberRegex) || [];
}

export function extractHashtags(text: string): string[] {
  const hashtagRegex = /#[a-zA-Z0-9_가-힣]+/g;
  return text.match(hashtagRegex) || [];
}

export function extractMentions(text: string): string[] {
  const mentionRegex = /@[a-zA-Z0-9_]+/g;
  return text.match(mentionRegex) || [];
}

// Helper function to format extracted items
export function formatExtractedItems(items: string[]): string {
  if (items.length === 0) {
    return 'No items found';
  }
  return items.join('\n');
}

