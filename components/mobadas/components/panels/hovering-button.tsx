import { Box, Button } from "@mui/material";

type Props = {
  label: string;
  top?: string | number;
  left?: string | number;
  transform?: string;
  onClick?: () => void;
  foregroundColor?: string;
  backgroundColor?: string;
  hoverBackgroundColor?: string;
}

export default function HoveringButton({ 
  label,
  top,
  left,
  transform,
  onClick,
  foregroundColor = '#fff',
  backgroundColor = 'rgba(90, 143, 193, 0.8)',
  hoverBackgroundColor = 'rgba(90, 143, 193, 0.95)'
}: Props) {
  return (
    <Box
      sx={{
        position: 'fixed', 
        top: top,
        left: left,
        transform: transform,
        zIndex: 1000,
      }}
    >
      <Button
        variant="contained"
        sx={{
          backgroundColor: backgroundColor,
          color: foregroundColor,
          '&:hover': {
          backgroundColor: hoverBackgroundColor,
          },
        }}
        onClick={onClick} 
      >
      {label}
      </Button>
    </Box>
  );
}
