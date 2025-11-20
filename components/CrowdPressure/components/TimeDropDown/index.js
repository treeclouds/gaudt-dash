import { useState } from "react";
import { AccessTime, ExpandMore } from "@mui/icons-material";
import {
  DropdownWrapper,
  DropdownButton,
  DropdownLabel,
  DropdownIcon,
  DropdownList,
  DropdownItem,
  TimeIcon,
} from "./element";

const TimeDropdown = ({ value, onChange, label = "Select Time" }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Generate hours 00:00 - 23:00
  const hours = Array.from({ length: 24 }, (_, i) => {
    const hour = i.toString().padStart(2, "0");
    return `${hour}:00`;
  });

  const handleSelect = (time) => {
    onChange(time);
    setIsOpen(false);
  };

  return (
    <DropdownWrapper>
      <DropdownButton onClick={() => setIsOpen(!isOpen)}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <TimeIcon>
            <AccessTime style={{ fontSize: "18px" }} />
          </TimeIcon>
          <DropdownLabel>{value || label}</DropdownLabel>
        </div>
        <DropdownIcon $isOpen={isOpen}>
          <ExpandMore />
        </DropdownIcon>
      </DropdownButton>

      {isOpen && (
        <DropdownList>
          {hours.map((time) => (
            <DropdownItem
              key={time}
              onClick={() => handleSelect(time)}
              $isSelected={value === time}
            >
              {time}
            </DropdownItem>
          ))}
        </DropdownList>
      )}
    </DropdownWrapper>
  );
};

export default TimeDropdown;
