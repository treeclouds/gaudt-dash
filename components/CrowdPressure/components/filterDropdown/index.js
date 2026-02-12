import { useState } from "react";
import { ExpandMore, Search } from "@mui/icons-material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import {
  FilterCard,
  FilterHeader,
  FilterTitle,
  ChevronIcon,
  DropdownContent,
  SearchWrapper,
  SearchInput,
  SearchIcon,
  ItemsList,
} from "./element";
import styled from "styled-components";

// New styled components for dropdown items
const DropdownItem = styled.div`
  padding: 10px 1.5rem;
  cursor: pointer;

  transition: background-color 0.2s;

  &:hover {
    background-color: #f3f4f6;
  }

  ${(props) =>
    props.$isSelected &&
    `
    background-color: #dbeafe;
    font-weight: 500;
    color: #1e40af;
  `}
`;

const ItemLabel = styled.span`
  font-size: 14px;
`;

const ItemCount = styled.span`
  float: right;
  color: #6b7280;
  font-size: 13px;
`;

// Simple Dropdown Filter Component (no checkboxes)
function FilterDropdown({
  title,
  items,
  selectedValue,
  onSelect,
  placeholder = "Select option",
  searchable = true,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = items.filter((item) =>
    item.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (value) => {
    onSelect(value);
    setIsOpen(false);
    setSearchTerm(""); // Reset search after selection
  };

  const selectedItem = items.find((item) => item.value === selectedValue);
  const displayText = selectedItem ? selectedItem.label : placeholder;

  return (
    <FilterCard>
      <FilterHeader onClick={() => setIsOpen(!isOpen)}>
        <FilterTitle>
          {title}
          {displayText}
        </FilterTitle>
        <ChevronIcon $isOpen={isOpen}>
          <ExpandMore />
        </ChevronIcon>
      </FilterHeader>

      {isOpen && (
        <DropdownContent>
          {searchable && (
            <SearchWrapper>
              <SearchIcon>
                <Search />
              </SearchIcon>
              <SearchInput
                type="text"
                placeholder="Type to search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </SearchWrapper>
          )}

          <ItemsList>
            {filteredItems.map((item) => (
              <DropdownItem
                key={item.value}
                $isSelected={selectedValue === item.value}
                onClick={() => handleSelect(item.value)}
              >
                <ItemLabel>{item.label}</ItemLabel>
                {item.count !== undefined && (
                  <ItemCount>{item.count}</ItemCount>
                )}
              </DropdownItem>
            ))}
          </ItemsList>
        </DropdownContent>
      )}
    </FilterCard>
  );
}

export default FilterDropdown;
