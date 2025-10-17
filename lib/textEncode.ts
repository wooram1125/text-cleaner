// Encoding/Decoding functions

// Base64
export function encodeBase64(text: string): string {
  try {
    return btoa(unescape(encodeURIComponent(text)));
  } catch (error) {
    throw new Error('Failed to encode Base64');
  }
}

export function decodeBase64(text: string): string {
  try {
    return decodeURIComponent(escape(atob(text)));
  } catch (error) {
    throw new Error('Failed to decode Base64');
  }
}

// URL Encoding
export function encodeURL(text: string): string {
  try {
    return encodeURIComponent(text);
  } catch (error) {
    throw new Error('Failed to encode URL');
  }
}

export function decodeURL(text: string): string {
  try {
    return decodeURIComponent(text);
  } catch (error) {
    throw new Error('Failed to decode URL');
  }
}

// HTML Entities
export function encodeHTMLEntities(text: string): string {
  const element = document.createElement('div');
  element.textContent = text;
  return element.innerHTML;
}

export function decodeHTMLEntities(text: string): string {
  const element = document.createElement('div');
  element.innerHTML = text;
  return element.textContent || '';
}

// Unicode Escape
export function encodeUnicode(text: string): string {
  return text
    .split('')
    .map((char) => {
      const code = char.charCodeAt(0);
      if (code > 127) {
        return '\\u' + ('0000' + code.toString(16)).slice(-4);
      }
      return char;
    })
    .join('');
}

export function decodeUnicode(text: string): string {
  return text.replace(/\\u([0-9a-fA-F]{4})/g, (match, code) => {
    return String.fromCharCode(parseInt(code, 16));
  });
}

// Binary
export function encodeBinary(text: string): string {
  return text
    .split('')
    .map((char) => {
      return char.charCodeAt(0).toString(2).padStart(8, '0');
    })
    .join(' ');
}

export function decodeBinary(text: string): string {
  try {
    return text
      .split(' ')
      .map((bin) => {
        return String.fromCharCode(parseInt(bin, 2));
      })
      .join('');
  } catch (error) {
    throw new Error('Invalid binary string');
  }
}

// Hex
export function encodeHex(text: string): string {
  return text
    .split('')
    .map((char) => {
      return char.charCodeAt(0).toString(16).padStart(2, '0');
    })
    .join(' ');
}

export function decodeHex(text: string): string {
  try {
    return text
      .split(' ')
      .map((hex) => {
        return String.fromCharCode(parseInt(hex, 16));
      })
      .join('');
  } catch (error) {
    throw new Error('Invalid hex string');
  }
}

