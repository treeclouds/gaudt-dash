import {
  Wrapper,
  HiddenInput,
  Box,
  TextGroup,
  Label,
  Description,
} from "../CheckboxGlobal/elements";
import CheckIcon from "@mui/icons-material/Check";

const CheckboxGroupNK = ({
  items = [], // [{ value, label, description? }]
  selectedItems = [], // array — state tetap di parent
  onChange, // (newSelectedItems: array) => void
}) => {
  const handleToggle = (value) => {
    const newSelected = selectedItems.includes(value)
      ? selectedItems.filter((v) => v !== value)
      : [...selectedItems, value];

    onChange(newSelected);
  };

  return (
    <>
      {items.map((item) => {
        const isChecked = selectedItems.includes(item.value);

        return (
          <Wrapper key={item.value}>
            <HiddenInput
              type="checkbox"
              checked={isChecked}
              onChange={() => handleToggle(item.value)}
            />
            <Box className={isChecked ? "checked" : ""}>
              {isChecked && <CheckIcon />}
            </Box>

            {(item.label || item.description) && (
              <TextGroup>
                {item.label && <Label>{item.label}</Label>}
                {item.description && (
                  <Description>{item.description}</Description>
                )}
              </TextGroup>
            )}
          </Wrapper>
        );
      })}
    </>
  );
};

export default CheckboxGroupNK;

// CARA PAKAI

// import CheckboxGroupNK from "@/components/global/CheckboxGroup";

// const [selectedItems, setSelectedItems] = useState([]);

// const items = [
//   { value: "email", label: "Email notifications" },
//   { value: "sms", label: "SMS notifications" },
//   { value: "push", label: "Push notifications" },
// ];

// <CheckboxGroupNK
//   items={items}
//   selectedItems={selectedItems}
//   onChange={setSelectedItems}
// />
