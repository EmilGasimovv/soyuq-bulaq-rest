import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';

/**
 * Design tokens.
 * Where CLAUDE.md and the SVG mockup disagree, the value measured from the
 * SVG wins (noted inline) so the build matches the design pixel-for-pixel.
 */
const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#325346',
          'primary-hover': '#243D33',
          secondary: '#4A7262',
          accent: '#8C4F24', // SVG about-section eyebrow / feature icons (copper)
        },
        surface: {
          base: '#FDF9F1', // SVG header fill (CLAUDE.md: #FAF9F6)
          elevated: '#FFFFFF',
          muted: '#F1EDE5', // SVG profile button fill / idle menu chip
          'muted-hover': '#E9E4D9', // hover step for surface-muted controls
          sunken: '#E6E2DA', // SVG hero placeholder fill (shown while photos load)
          card: '#F7F3EB', // SVG about-section highlight cards
          chip: 'rgba(253, 249, 241, 0.9)', // SVG image caption chip (#FDF9F1 @ 90%)
        },
        ink: {
          primary: '#1C1C17', // SVG nav text (CLAUDE.md: #1C2622)
          muted: '#64706B',
          body: '#414844', // SVG about-section body copy
          slate: '#3D5053', // SVG footer location badge text
          subtle: '#727974', // SVG footer social label
        },
        border: {
          subtle: 'rgba(50, 83, 70, 0.15)',
          outline: '#C1C8C3', // SVG header divider / icon-button stroke
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', ...defaultTheme.fontFamily.serif],
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
      backgroundImage: {
        // SVG hero overlay: #1C1C17 at 85% → 40% → 20% (bottom → top)
        'hero-scrim':
          'linear-gradient(to top, rgba(28, 28, 23, 0.85) 0%, rgba(28, 28, 23, 0.4) 50%, rgba(28, 28, 23, 0.2) 100%)',
      },
      borderRadius: {
        control: '12px',
      },
      height: {
        header: '81px',
      },
      boxShadow: {
        header: '0 2px 12px 0 rgba(0, 0, 0, 0.03)',
        cta: '0 4px 6px -4px rgba(0, 0, 0, 0.1), 0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        frame: '0 12px 32px 0 rgba(0, 0, 0, 0.06)', // SVG about-image drop shadow
        popover: '0 12px 32px -8px rgba(28, 28, 23, 0.18)',
        card: '0 8px 30px 0 rgba(0, 0, 0, 0.03)', // SVG menu-section card drop shadow
      },
      maxWidth: {
        container: '1280px',
      },
      zIndex: {
        header: '50',
        drawer: '60',
        modal: '70',
      },
    },
  },
  plugins: [],
};

export default config;
