export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    // Frontmatter dates are UTC midnight; don't shift them by the build machine's zone.
    timeZone: 'UTC'
  }).format(date);
}
