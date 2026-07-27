import {
  Wrapper,
  HiddenInput,
  Box,
  TextGroup,
  Label,
  Description,
} from "./elements";
import CheckIcon from "@mui/icons-material/Check";

const CheckboxNK = ({
  checked,
  onChange, // (checked: boolean) => void
  label,
  description,
  disabled = false,
}) => {
  return (
    <Wrapper className={disabled ? "disabled" : ""}>
      <HiddenInput
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
      />
      <Box className={checked ? "checked" : ""}>{checked && <CheckIcon />}</Box>

      {(label || description) && (
        <TextGroup>
          {label && <Label>{label}</Label>}
          {description && <Description>{description}</Description>}
        </TextGroup>
      )}
    </Wrapper>
  );
};

export default CheckboxNK;

// CARA PAKAI

// Standalone — misal "Remember me" di form login
// import CheckboxNK from "@/components/global/Checkbox";

// const [rememberMe, setRememberMe] = useState(false);

// <CheckboxNK
//   checked={rememberMe}
//   onChange={setRememberMe}
//   label="Remember me"
//   description="Save my login details for next time."
// />
