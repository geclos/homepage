export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F4F1E7',
          deep: '#EBE6D6',
          light: '#FAF8F1'
        },
        line: '#DED6C4',
        ink: {
          DEFAULT: '#1E1D18',
          muted: '#5E5A4F'
        },
        // Pencil strokes and list markers only, never text.
        graphite: '#8A8476',
        accent: '#185A85'
      },
      fontFamily: {
        serif: ['Newsreader', '"Times New Roman"', 'serif'],
        sans: ['Inter', '"Helvetica Neue"', 'Arial', 'sans-serif']
      },
      fontSize: {
        h1: ['2.75rem', { lineHeight: '3.125rem', letterSpacing: '-0.02em' }],
        lead: ['1.75rem', { lineHeight: '2.375rem', letterSpacing: '-0.02em' }],
        h2: ['1.75rem', { lineHeight: '2.375rem', letterSpacing: '-0.01em' }],
        h3: ['1.375rem', { lineHeight: '1.75rem', letterSpacing: '-0.017em' }],
        body: ['1.125rem', { lineHeight: '1.875rem' }],
        ui: ['0.875rem', { lineHeight: '1.25rem' }],
        label: ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.12em' }]
      },
      maxWidth: {
        frame: '60rem',
        measure: '42.5rem'
      }
    }
  }
};
