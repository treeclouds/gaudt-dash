'use client';
import { Roboto } from "next/font/google";
import { createTheme } from "@mui/material/styles";
import { green } from '@mui/material/colors';
import { lightGreen } from '@mui/material/colors';

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
});

const theme = createTheme({
  palette: {
    primary: {
      main: "#0079BD",
      light: "#93D8FF",
      contrastText: "#fff"
    },
    secondary: {
      main: "#00820D",
    },
    text: {},
  },
  typography: {
    fontFamily: roboto.style.fontFamily,
  },
});

const commonTypography = {
  fontFamily: roboto.style.fontFamily,
  // h6: { fontWeight: 600 },
  // button: { textTransform: "none" },
};

const commonShape = {
  borderRadius: 10,
}

const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
  },
  typography: commonTypography,
});

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
    },
  },
  typography: commonTypography,
});

const forestTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: green[600],
    },
    secondary: {
      main: lightGreen[400],
    },
  },
  typography: commonTypography,
});

const foggyHorizonTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main:  '#50718A',
      light: '#8FA6B7',
      dark:  '#334B5F',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#334B5F',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#E4EDF4',
      paper:   '#F6FAFD',
    },
    text: {
      primary:   '#1C2E40',
      secondary: 'rgba(28,46,64,0.7)',
      disabled:  'rgba(28,46,64,0.38)',
    },
    divider: 'rgba(28,46,64,0.12)',
  },
  shape: commonShape,
  typography: commonTypography,
});

const shallowMeadowTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#3E6B2A",
      light: "#5E8D3E",
      dark: "#2B4F1E",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#7FAE56",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#F2E8D5",
      paper: "#F0F4E8",
    },
    text: {
      primary: "#3E6B2A",
      secondary: "rgba(62,107,42,0.7)",
    },
    divider: "rgba(62,107,42,0.12)",
  },
  shape: commonShape,
  typography: commonTypography,
});

const sunlitTurquoiseTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1E6043",
      light: "#4FA47E",
      dark: "#134430",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#7ECE9C",
      contrastText: "#1E6043",
    },
    background: {
      default: "#E0F4E7",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1E6043",
      secondary: "rgba(30,96,67,0.7)",
    },
    divider: "rgba(30,96,67,0.12)",
    info: {
      main: "#FFC857",
    },
  },
  shape: commonShape,
  typography: commonTypography,
});

const twilightKelpForestTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#1F7A5B",
      light: "#3FA77A",
      dark: "#155B4A",
      contrastText: "#E5F7F3",
    },
    secondary: {
      main: "#3FA77A",
      contrastText: "#0D3B34",
    },
    background: {
      default: "#0D3B34",
      paper: "#155B4A",
    },
    text: {
      primary: "#E5F7F3",
      secondary: "rgba(229,247,243,0.7)",
    },
    divider: "rgba(229,247,243,0.12)",
    error: {
      main: "#D75C37",
    },
  },
  shape: commonShape,
  typography: commonTypography,
});

const seagrassLagoonTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#2E8B90",
      light: "#5AB4C7",
      dark: "#1F6E46",
      contrastText: "#D8F1F7",
    },
    secondary: {
      main: "#1F6E46",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#0E3D3A",
      paper: "#12463F",
    },
    text: {
      primary: "#D8F1F7",
      secondary: "rgba(216,241,247,0.7)",
    },
    divider: "rgba(216,241,247,0.12)",
  },
  shape: commonShape,
  typography: commonTypography,
});

const surfKelpTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#22745C",
      light: "#45A07A",
      dark: "#005972",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#005972",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#EBF7F4",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#002744",
      secondary: "rgba(0,39,68,0.7)",
    },
    divider: "rgba(0,39,68,0.12)",
  },
  shape: commonShape,
  typography: commonTypography,
});

const siltSunbeamTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#23796D",
      light: "#588E7F",
      dark: "#185662",
      contrastText: "#E3F3F0",
    },
    secondary: {
      main: "#588E7F",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#112A37",
      paper: "#185662",
    },
    text: {
      primary: "#E3F3F0",
      secondary: "rgba(227,243,240,0.7)",
    },
    divider: "rgba(227,243,240,0.12)",
  },
  shape: commonShape,
  typography: commonTypography,
});

const tropicalReefTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#00BCD4',
      light: '#62EFFB',
      dark: '#008BA3',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#FF7043',
      light: '#FFA270',
      dark: '#C63F17',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#E0F2F1',
      paper:   '#FFFFFF',
    },
    text: {
      primary: '#0D0D0D',
      secondary: '#36454F',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 28,
          paddingInline: 24,
        },
        containedSecondary: {
          boxShadow: '0 4px 12px rgba(255, 112, 67, .25)',
          '&:hover': {
            boxShadow: '0 6px 16px rgba(255, 112, 67, .35)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(180deg, #00BCD4 0%, #00BCD4CC 70%, #00BCD400 100%)',
          boxShadow: 'none',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 20,
        },
      },
    },
  },
  shape: commonShape,
  typography: commonTypography,
});

const foggyHarborTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#546E7A',
      light: '#819CA9',
      dark: '#29434E',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#90A4AE',
      light: '#C1D5E0',
      dark: '#607D8B',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#ECEFF1',
      paper:   '#FFFFFF',
    },
    text: {
      primary: '#1A1A1A',
      secondary: '#465258',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 22, paddingInline: 20 },
        containedPrimary: {
          boxShadow: '0 4px 10px rgba(41,67,78,.25)',
          '&:hover': { boxShadow: '0 6px 14px rgba(41,67,78,.35)' },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(84,110,122,.85)',
          backdropFilter: 'blur(8px)',
          boxShadow: 'none',
        },
      },
    },
    MuiPaper: { styleOverrides: { root: { borderRadius: 16 } } },
  },
  shape: commonShape,
  typography: commonTypography,
});

const sunsetShoresTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976D2',
      light: '#63A4FF',
      dark: '#004BA0',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#FF8A65',
      light: '#FFBB93',
      dark: '#C75B39',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#E3F2FD',
      paper:   '#FFFFFF',
    },
    text: {
      primary: '#091E31',
      secondary: '#46545C',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 28, paddingInline: 24 },
        containedSecondary: {
          boxShadow: '0 4px 12px rgba(255,138,101,.25)',
          '&:hover': { boxShadow: '0 6px 16px rgba(255,138,101,.35)' },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(180deg, #FF8A65 0%, #FF8A65CC 25%, #1976D2CC 90%, #1976D200 100%)',
          boxShadow: 'none',
        },
      },
    },
    MuiPaper: { styleOverrides: { root: { borderRadius: 20 } } },
  },
  shape: commonShape,
  typography: commonTypography,
});

const deepOceanDarkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#0288D1',
      light: '#5EB8FF',
      dark: '#005B8A',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#26A69A',
      light: '#64D8CB',
      dark: '#00695C',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#0B1722',
      paper:   '#10233A',
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(2,136,209,.85)',
          backdropFilter: 'blur(6px)',
          boxShadow: 'none',
        },
      },
    },
  },
  shape: commonShape,
  typography: commonTypography,
});


const deepOceanTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#01579B',
      light: '#4F83CC',
      dark: '#002F6C',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#00838F',
      light: '#4FB3BF',
      dark: '#005662',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#FFFFFF',
      paper: '#FFFFFF',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 24,
        },
      },
    },
  },
  shape: commonShape,
  typography: commonTypography,
});

const deepOceanTheme2 = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#01579B',
      light: '#4F83CC',
      dark: '#002F6C',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#00838F',
      light: '#4FB3BF',
      dark: '#005662',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F2F2F5',
      paper: '#F2F2F5',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 24,
        },
      },
    },
  },
});

const deepOceanTheme3 = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1A6EB2',
      light: '#6F9FD4',
      dark: '#08417A',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#17949B',
      light: '#6ABDC4',
      dark: '#075C64',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#FBFBFD',
      paper: '#FBFBFD',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 24,
        },
      },
    },
  },
  shape: commonShape,
  typography: commonTypography,
});


const deepOceanTheme4 = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#198C9B',
      light: '#66B3C4',
      dark: '#106172',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#26A69A',
      light: '#6FD1C5',
      dark: '#1B7F74',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#E2F6F5',
      paper: '#F9FBFA',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 24,
        },
      },
    },
  },
  shape: commonShape,
  typography: commonTypography,
});

const deepOceanTheme5 = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#3D91B6',
      light: '#7FBAD6',
      dark: '#276F92',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#4A9DAF',
      light: '#85C4D1',
      dark: '#2E7483',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#E7F5F9',
      paper: '#FBFCFD',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 24,
        },
      },
    },
  },
  shape: commonShape,
  typography: commonTypography,
});

export const themeNames = {
  light: lightTheme,
  dark: darkTheme,
  forest: forestTheme,
  foggyHorizon: foggyHorizonTheme,
  shallowMeadow: shallowMeadowTheme,
  sunlitTurquoise: sunlitTurquoiseTheme,
  twilightKelpForest: twilightKelpForestTheme,
  seagrassLagoon: seagrassLagoonTheme,
  surfKelp: surfKelpTheme,
  siltSunbeam: siltSunbeamTheme,
  tropicalReef: tropicalReefTheme,
  foggyHarbor: foggyHarborTheme,
  sunsetShores: sunsetShoresTheme,
  deepOceanDark: deepOceanDarkTheme,
  deepOcean: deepOceanTheme,
  deepOcean2: deepOceanTheme2,
  deepOcean3: deepOceanTheme3,
  deepOcean4: deepOceanTheme4,
  deepOcean5: deepOceanTheme5,
} as const;

export type ThemeName = keyof typeof themeNames;