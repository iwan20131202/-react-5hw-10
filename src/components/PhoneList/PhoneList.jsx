import { PhoneCard } from "../PhoneCard/PhoneCard.jsx";
import { List } from "./PhoneList.styled.js";

export const PhoneList = ({ collection, onDelete }) => {
  return (
    <List>
      {collection.map((item) => (
        <PhoneCard key={item.id} data={item} onErase={onDelete} />
      ))}
    </List>
  );
};