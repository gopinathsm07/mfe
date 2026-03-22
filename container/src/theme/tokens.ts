export interface Itheme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    error: string;
    warning: string;
    success: string;
    gray: string;
  };
  components: {
    button: { disabled: string };
    input: { label: { expanded: string; shrank: string } };
    table: { header: string };
    card: { red: { border?: string; background?: string } };
  };
  fontFamily: string;
}

export const myTokens: Itheme = {
  colors: {
    primary: '#1976d2',
    secondary: '#9c27b0',
    background: '#ffffff',
    surface: '#ffffff',
    text: '#212121',
    error: '#d32f2f',
    warning: '#ed6c02',
    success: '#2e7d32',
    gray: '#9e9e9e'
  },
  components: {
    button: { disabled: '#c0c0c0' },
    input: { label: { expanded: '#212121', shrank: '#757575' } },
    table: { header: '#f0f0f0' },
    card: { red: { border: '#d32f2f', background: '#ffcdd2' } }
  },
  fontFamily: "'Rubik', Sans-serif"
};
