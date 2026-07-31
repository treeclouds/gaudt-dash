import {
  Wrapper,
  HiddenInput,
  Circle,
  Dot,
  TextGroup,
  Label,
  Description,
} from "./elements";

const RadioGroupNK = ({
  name, // wajib — biar browser tau semua radio ini 1 grup
  items = [], // [{ value, label, description? }]
  selectedValue, // string/number — cuma 1 value, bukan array
  onChange, // (value) => void
}) => {
  return (
    <>
      {items.map((item) => {
        const isChecked = item.value === selectedValue;

        return (
          <Wrapper key={item.value}>
            <HiddenInput
              type="radio"
              name={name}
              value={item.value}
              checked={isChecked}
              onChange={() => onChange(item.value)}
            />
            <Circle className={isChecked ? "checked" : ""}>
              {isChecked && <Dot />}
            </Circle>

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

export default RadioGroupNK;
