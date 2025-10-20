import { Box, Button } from "@mui/material";
import KeyboardDoubleArrowLeftIcon from '@mui/icons-material/KeyboardDoubleArrowLeft';
import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';
import LayersIcon from '@mui/icons-material/Layers';

type Props = {
  buttonHeight?: number;
  label?: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  top?: string;
  left?: string | number;
  width?: string | number;
  children?: React.ReactNode;
}

export default function LeftAppearingPanel({ 
  buttonHeight = 40,
  label = "menu",
  open = false,
  setOpen,
  top = "50px",
  left = 0,
  width = "350px",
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
          top: top,
          left: left,
          zIndex: 1200,
          height: buttonHeight,
          borderRadius: 0,
          backgroundColor: "primary.dark",
          width: open ? width : 200,
          justifyContent: "flex-start",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <LayersIcon sx={{ mr: 1 }} />
            <span>{label}</span>
          </Box>
          <Box sx={{ flex: 1 }} />
          <Box sx={{ display: "flex", alignItems: "center", height: 30 }}>
          {open ? (
            <KeyboardDoubleArrowLeftIcon sx={{ fontSize: 24, height: 30, display: "flex", alignItems: "center" }} />
          ) : (
            <KeyboardDoubleArrowRightIcon sx={{ fontSize: 24, height: 30, display: "flex", alignItems: "center" }} />
          )}
        </Box>
      </Box>
      </Button>

      <Box
        sx={{
          position: 'fixed',
          top: parseInt(top) + buttonHeight,
          left: left,
          width: width,
          height: `calc(100% - ${top} - ${buttonHeight}px)`,
          bgcolor: 'background.paper',
          boxShadow: 3,
          transform: open ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.2s ease-in-out',
          zIndex: 1200,
          overflowY: 'auto',
          flexDirection: 'column'
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
