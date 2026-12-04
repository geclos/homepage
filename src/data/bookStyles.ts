import type { Book, BookColor } from './books';

const colors: Record<BookColor, { cover: string; text: string }> = {
  red: { cover: '#B5654F', text: '#FAF8F1' },
  blue: { cover: '#7E9AB2', text: '#1E1D18' },
  charcoal: { cover: '#393833', text: '#FAF8F1' },
  sand: { cover: '#D9C8A0', text: '#1E1D18' },
  olive: { cover: '#6F7A5B', text: '#FAF8F1' },
  mustard: { cover: '#C9A24E', text: '#1E1D18' }
};

const rotation = Object.keys(colors) as BookColor[];

// Spine sizes in px; the fourth book on each shelf leans.
const spines = [
  { width: 52, height: 250, tilt: 0 },
  { width: 43, height: 232, tilt: 0 },
  { width: 58, height: 268, tilt: 0 },
  { width: 46, height: 240, tilt: -4 },
  { width: 62, height: 276, tilt: 0 },
  { width: 46, height: 226, tilt: 0 }
];

export const booksPerShelf = spines.length;

export function styleBooks(books: Book[]) {
  return books.map((book, i) => ({
    ...book,
    // Anchor for the shelf to jump to; named after the book so it carries no rank.
    id: `book-${book.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
    ...colors[book.color ?? rotation[i % rotation.length]],
    spine: spines[i % spines.length]
  }));
}

export type StyledBook = ReturnType<typeof styleBooks>[number];
