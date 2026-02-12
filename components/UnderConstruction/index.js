import React from "react";
import { styled, keyframes } from "@mui/material/styles";
import { Box, Typography } from "@mui/material";

// Animations
const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
`;

const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

// Styled Components
const Container = styled(Box)({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",

  height: "100vh",
  background: "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)",
  padding: "40px 24px",
});

const Card = styled(Box)({
  maxWidth: "500px",
  width: "100%",
  backgroundColor: "#ffffff",
  borderRadius: "20px",
  boxShadow:
    "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
  padding: "48px 32px",
  textAlign: "center",
  position: "relative",
  overflow: "hidden",
});

const IconContainer = styled(Box)({
  position: "relative",
  display: "inline-flex",
  marginBottom: "32px",
});

const IconBackground = styled(Box)({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "140px",
  height: "140px",
  background:
    "radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(147, 51, 234, 0.05) 70%)",
  borderRadius: "50%",
  filter: "blur(20px)",
});

const IconCircle = styled(Box)({
  position: "relative",
  width: "100px",
  height: "100px",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  animation: `${float} 3s ease-in-out infinite`,
  boxShadow: "0 10px 30px rgba(102, 126, 234, 0.4)",
});

const GearIcon = styled("svg")({
  width: "50px",
  height: "50px",
  color: "#ffffff",
  animation: `${rotate} 8s linear infinite`,
});

const Title = styled(Typography)({
  fontSize: "32px",
  fontWeight: "700",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
  marginBottom: "16px",
});

const Description = styled(Typography)({
  fontSize: "16px",
  color: "#6b7280",
  lineHeight: "1.6",
  marginBottom: "32px",
  maxWidth: "400px",
  margin: "0 auto 32px",
});

const StatusBadge = styled(Box)({
  display: "inline-flex",
  alignItems: "center",
  gap: "10px",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  color: "#ffffff",
  padding: "12px 24px",
  borderRadius: "50px",
  fontSize: "14px",
  fontWeight: "600",
  boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
  marginBottom: "40px",
});

const DotContainer = styled(Box)({
  display: "flex",
  gap: "8px",
  justifyContent: "center",
  marginTop: "32px",
});

const Dot = styled(Box)(({ delay }) => ({
  width: "12px",
  height: "12px",
  borderRadius: "50%",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  animation: `${pulse} 1.4s ease-in-out ${delay}s infinite`,
}));

const ProgressContainer = styled(Box)({
  width: "100%",
  height: "6px",
  backgroundColor: "#e5e7eb",
  borderRadius: "10px",
  overflow: "hidden",
  marginTop: "24px",
});

const ProgressBar = styled(Box)({
  height: "100%",
  width: "70%",
  background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
  borderRadius: "10px",
  animation: `${pulse} 2s ease-in-out infinite`,
});

const DecoCircle = styled(Box)(({ top, left, size, opacity }) => ({
  position: "absolute",
  top: top,
  left: left,
  width: size,
  height: size,
  borderRadius: "50%",
  background:
    "linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%)",
  opacity: opacity,
  pointerEvents: "none",
}));

// Main Component
const UnderConstruction = () => {
  return (
    <Container>
      <Card>
        {/* Decorative Circles */}
        <DecoCircle top="-30px" left="-30px" size="100px" opacity="0.5" />
        <DecoCircle
          top="auto"
          left="auto"
          size="80px"
          opacity="0.3"
          style={{ bottom: "-20px", right: "-20px" }}
        />

        {/* Icon */}
        <IconContainer>
          <IconBackground />
          <IconCircle>
            <GearIcon
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M12 1v6m0 6v6m9-9h-6m-6 0H3m15.364-5.364l-4.243 4.243m-4.242 0L5.636 5.636m12.728 12.728l-4.243-4.243m-4.242 0l-4.243 4.243" />
            </GearIcon>
          </IconCircle>
        </IconContainer>

        {/* Title */}
        <Title variant="h4">Under Development</Title>

        {/* Description */}
        <Description>
          We're working hard to bring you something amazing. This feature is
          currently being built and will be available soon.
        </Description>

        {/* Status Badge */}
        <StatusBadge>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" />
          </svg>
          Coming Soon
        </StatusBadge>

        {/* Progress Bar */}
        <ProgressContainer>
          <ProgressBar />
        </ProgressContainer>

        {/* Loading Dots */}
        <DotContainer>
          <Dot delay="0" />
          <Dot delay="0.2" />
          <Dot delay="0.4" />
        </DotContainer>
      </Card>
    </Container>
  );
};

export default UnderConstruction;
