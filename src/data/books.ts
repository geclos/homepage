// To add a book, copy an entry in `books` and edit it. The shelf and the covers
// are generated from this list. The books aren't ranked, so no numbers are shown.
//
// `color` is optional: red, blue, charcoal, sand, olive or mustard. Leave it
// out and the colours rotate in that order.

export type BookColor = 'red' | 'blue' | 'charcoal' | 'sand' | 'olive' | 'mustard';

export interface Book {
  title: string;
  author: string;
  note: string;
  color?: BookColor;
}

export const intro = 'Books that changed how I think and build, in no particular order.';

export const books: Book[] = [
  {
    title: 'The Mythical Man-Month',
    author: 'Frederick P. Brooks Jr.',
    note: 'Every planning meeting I’ve ever sat in was already described here in 1975. Adding people to a late project still makes it later, and I still have to relearn it every couple of years.'
  },
  {
    title: 'Thinking in Systems',
    author: 'Donella H. Meadows',
    note: 'Short, calm and quietly radical. It taught me to look for the feedback loop before blaming the person standing closest to the problem.'
  },
  {
    title: 'High Output Management',
    author: 'Andrew S. Grove',
    note: 'The most practical management book I know. A manager’s output is the output of their team, which sounds obvious until you check your calendar.'
  },
  {
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt & David Thomas',
    note: 'I read it too early, then again ten years later, and it was a different book. Care about your craft, and don’t live with broken windows.'
  },
  {
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    note: 'The book I reach for whenever a system starts lying to me. Dense, generous, and it makes distributed systems feel learnable.'
  },
  {
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    note: 'If someone can’t use it, that’s on the designer, not on them. I think about doors more than I’d like to admit.'
  }
];
