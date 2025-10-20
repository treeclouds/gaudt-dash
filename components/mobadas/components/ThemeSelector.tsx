'use client';

import React, { useContext } from 'react';
import { ThemeContext } from './ThemeContext';
import { FormControl, InputLabel, MenuItem, Select, SelectChangeEvent } from '@mui/material';
import { themeNames, ThemeName } from '@/app/[locale]/theme';

export const ThemeSelector = () => {
  const { themeName, setThemeName } = useContext(ThemeContext);

  const handleChange = (event: SelectChangeEvent) => {
    setThemeName(event.target.value as ThemeName);
  };

  return (
    <FormControl sx={{ width: 200, height: 20, px: 1, opacity: 1.0,zIndex: 1500 }} size="small">
      <InputLabel id="theme-select-label">theme</InputLabel>
      <Select
        labelId="theme-select-label"
        id="theme-select"
        value={themeName}
        label="theme"
        onChange={handleChange}
        size="small"
        sx={{ height: 30, opacity: 1.0, backgroundColor: 'primary.default' }}
        MenuProps={{
          disablePortal: false,
          PaperProps: {
            sx: {
              zIndex: 1500, // higher than drawer/appbar if needed
              //position: 'fixed',
            },
          },
        }}
      >
        {Object.keys(themeNames).map((name) => (
            <MenuItem
            key={name}
            value={name} 
            sx={{
              zIndex: 1600, // Ensure menu items appear above overlays
              // backgroundColor: 'background.paper',
            }}
            >
            {name}
            </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};
