import { useState } from "react";
import { ExpandMore, Search } from "@mui/icons-material";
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
  CheckboxItem,
  CheckboxLabel,
  Checkbox,
  ItemText,
  ItemCount,
  CheckAllItem,
} from "./element";

// Reusable Filter Component
function FilterCheckbox({
  title,
  items,
  selectedItems,
  onToggle,
  onToggleAll,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = items.filter((item) =>
    item.label.toLowerCase()?.includes(searchTerm.toLowerCase())
  );

  const allSelected = filteredItems.every((item) =>
    selectedItems?.includes(item.value)
  );
  const someSelected = filteredItems.some((item) =>
    selectedItems?.includes(item.value)
  );

  const handleCheckAll = () => {
    if (allSelected) {
      // Uncheck all filtered items
      const valuesToRemove = filteredItems.map((item) => item.value);
      onToggleAll(selectedItems.filter((val) => !valuesToRemove.includes(val)));
    } else {
      // Check all filtered items
      const newValues = [
        ...new Set([
          ...selectedItems,
          ...filteredItems.map((item) => item.value),
        ]),
      ];
      onToggleAll(newValues);
    }
  };

  const displayText =
    selectedItems.length > 0
      ? `${
          items.find((item) => item.value === selectedItems[0])?.label || ""
        } (${selectedItems.length})`
      : `Select ${title}`;

  return (
    <FilterCard>
      <FilterHeader onClick={() => setIsOpen(!isOpen)}>
        <FilterTitle>
          {title}: {displayText}
        </FilterTitle>
        <ChevronIcon $isOpen={isOpen}>
          <ExpandMore />
        </ChevronIcon>
      </FilterHeader>

      {isOpen && (
        <DropdownContent>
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

          <ItemsList>
            {/* Check All Option */}
            <CheckAllItem onClick={handleCheckAll}>
              <CheckboxLabel>
                <Checkbox
                  type="checkbox"
                  checked={allSelected}
                  indeterminate={someSelected && !allSelected}
                  onChange={handleCheckAll}
                />
                <ItemText style={{ fontWeight: "600" }}>
                  {allSelected ? "Uncheck All" : "Check All"}
                </ItemText>
              </CheckboxLabel>
            </CheckAllItem>

            {/* Items */}
            {filteredItems.map((item) => (
              <CheckboxItem key={item.value}>
                <CheckboxLabel>
                  <Checkbox
                    type="checkbox"
                    checked={selectedItems.includes(item.value)}
                    onChange={() => onToggle(item.value)}
                  />
                  <ItemText>{item.label}</ItemText>
                </CheckboxLabel>
                <ItemCount>{item.count}</ItemCount>
              </CheckboxItem>
            ))}
          </ItemsList>
        </DropdownContent>
      )}
    </FilterCard>
  );
}

export default FilterCheckbox;
