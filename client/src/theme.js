import { createTheme } from '@mui/material/styles';

// Brand palette derived from the Figma designs.
const BRAND_PURPLE = '#5348C7'; // all buttons, logo accent, active/links
const INK = '#0D0B26'; // near-black used for "Website" / "Meet your modern"

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: BRAND_PURPLE, contrastText: '#ffffff' },
    text: {
      primary: INK,
      secondary: '#3a3a44',
    },
    background: {
      default: '#f0f0f3', // light gray page behind the white card
      paper: '#ffffff',
    },
  },
  typography: {
    // Poppins is the primary brand face; MUI components default to it.
    fontFamily: 'Poppins, Roboto, system-ui, Helvetica, Arial, sans-serif',
  },
  shape: { borderRadius: 8 },
});

export default theme;
