import { StyledButton, IconSlot } from "./elements";

const ButtonNK = ({
  children,
  variant = "primary",
  shape = "pill",
  size = "md",
  disabled = false,
  leftIcon,
  rightIcon,
  onClick,
  type = "button",
}) => {
  return (
    <StyledButton
      type={type} // button type: "button" | "submit"
      // variant: "primary" | "secondary" | "danger" | "dangerSecondary" | "neutral"
      $variant={variant}
      // shape: "pill" | "rounded"
      $shape={shape}
      // size: "sm" | "md" | "lg"
      $size={size}
      disabled={disabled}
      onClick={onClick}
    >
      {leftIcon && <IconSlot>{leftIcon}</IconSlot>}
      {children}
      {rightIcon && <IconSlot>{rightIcon}</IconSlot>}
    </StyledButton>
  );
};

export default ButtonNK;
