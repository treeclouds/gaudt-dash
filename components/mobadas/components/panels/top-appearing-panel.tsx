import { Box, Button, Typography } from "@mui/material";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

type Props = {
  buttonHeight?: number;
  label?: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  topButton?: string | number;
  topPanel?: string | number;
  left?: string | number;
  right?: string | number;
  width?: string | number;
  height?: string | number;
  zIndexButton?: number;
  zIndexPanel?: number;
  children?: React.ReactNode;
}

export default function TopAppearingPanel({
  buttonHeight = 40,
  label = "menu",
  open = false,
  setOpen,
  topButton = "50px",
  topPanel = "90px",
  left = 0,
  right = 0,
  width = "350px",
  height = "270px",
  zIndexButton = 1102,
  zIndexPanel = 1101,
  children,
}: Props) {
  return (
    <Box
      height={"100%"}
    >
      <Button
        variant="contained"
        color="primary"
        onClick={() => setOpen(!open)}
        sx={{
          position: 'fixed',
          top: topButton,
          right: right,
          zIndex: zIndexButton,
          height: buttonHeight,
          borderRadius: 0,
          backgroundColor: "background.paper",
          width: width,
          justifyContent: "flex-start",
          transition: 'top 0.2s ease-in-out',
          '&:hover': {
          backgroundColor: "background.paper",
          },
        }}
      >
      <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
        <Box sx={{ display: "flex", alignItems: "center" }}>
        <Typography variant="subtitle1" align="center" color="text.primary">{label}</Typography>
        </Box>
        <Box sx={{ flex: 1 }} />
        <Box sx={{ display: "flex", alignItems: "center", height: 30 }}>
        {open ? (
          <KeyboardArrowUpIcon color="primary" sx={{fontSize: 24, height: 30, display: "flex", alignItems: "center" }} />
        ) : (
          <KeyboardArrowDownIcon color="primary" sx={{ fontSize: 24, height: 30, display: "flex", alignItems: "center" }} />
        )}
        </Box>
      </Box>
      </Button>

      <Box
        sx={{
          position: 'fixed',
          top: topPanel,
          right: right,
          width: width,
          height: height,
          bgcolor: 'background.paper',
          boxShadow: 3,
          transform: open ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'top 0.2s ease-in-out, transform 0.2s ease-in-out',
          zIndex: zIndexPanel,
        }}
      >
        {children}
      </Box>



    </Box>
  )
}