import { Label, Input } from "./PhoneFilter.styled.js";

export const PhoneFilter = ({ searchValue, onSearchChange }) => {
  return (
    <div>
      <Label>Find phones by name</Label>
      <Input type="text" value={searchValue} onChange={onSearchChange} />
    </div>
  );
};