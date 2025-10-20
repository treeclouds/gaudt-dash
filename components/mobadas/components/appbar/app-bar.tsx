'use client';

import { Box, Typography, Stack } from '@mui/material';
export const appBarHeight = "50px";
import DevelopButton from '@/components/parts/develop-button';
import LocaleSwitcher from '@/components/LocaleSwitcher';

export type PageInfo = {
  id: number,
  title: string,
  link: string
};

export function AppBar({ children }: { children: React.ReactNode }) {

  return (
    <Stack
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          height: appBarHeight,
          bgcolor: "primary.main",
          zIndex: 1200,
        }}
      >
        <Box display="flex" alignItems="center" pl={3} width={200}>
          <img
            src="/samples/icon_sample.png"
            alt="Logo"
            style={{ height: 32, marginRight: 8 }}
          />
          <Typography
            fontWeight="bold"
            textAlign="left"
            color="white"
          >
            MobaDAS
          </Typography>
        </Box>

        <Box display="flex" alignItems="center" pr={1} zIndex={1200}>
          <LocaleSwitcher />
          <DevelopButton />
        </Box>
      </Stack>

      <Box
        sx={{ height: `calc(100vh - ${appBarHeight})`, }}
      >
        {children}
      </Box>
    </Stack>
  );
}