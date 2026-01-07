import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    text: {
      primary: 'rgba(54, 54, 54, 1)',
    },
    background: {
      default: '#fff',
    },
  },
  typography: {
    fontFamily: '"Montserrat", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 500,
      lineHeight: '100%',
    },
    h2: {
      fontSize: '1.5rem',
      fontWeight: 400,
      lineHeight: '100%',
    },
  },
  components: {
    MuiContainer: {
      defaultProps: {
        maxWidth: 'lg',
      },
      styleOverrides: {
        root: {
          paddingLeft: '1rem',
          paddingRight: '1rem',
          '@media (min-width: 600px)': {
            paddingLeft: '2rem',
            paddingRight: '2rem',
          },
          '@media (min-width: 1200px)': {
            paddingLeft: '1rem',
            paddingRight: '1rem',
          },
        },
      },
    },
  },
});

export default theme;