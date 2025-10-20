'use client';

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { themeNames, ThemeName } from '@/app/[locale]/theme';

interface ThemeContextProps {
  themeName: ThemeName;
  setThemeName: (name: ThemeName) => void;
}

const defaultThemeName = Object.keys(themeNames)[15] as ThemeName;

export const ThemeContext = createContext<ThemeContextProps>({
  themeName: defaultThemeName,
  setThemeName: () => {},
});

interface Props {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: Props) => { 
  const [themeName, setThemeName] = useState<ThemeName>(defaultThemeName);

  // useEffect(() => {
  //   const storedTheme = localStorage.getItem('theme') as ThemeName;
  //   if (storedTheme && seaThemes[storedTheme]) {
  //     setThemeName(storedTheme);
  //   }
  // }, []);

  // useEffect(() => {
  //   localStorage.setItem('theme', themeName);
  // }, [themeName]);

  const theme = themeNames[themeName];

  return (
    <ThemeContext.Provider value={{ themeName, setThemeName }}>
      <MuiThemeProvider theme={theme}>{children}</MuiThemeProvider>
    </ThemeContext.Provider>
  );
};
