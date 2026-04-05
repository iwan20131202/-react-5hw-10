import { Item, Name, DeleteBtn } from './PhoneCard.styled';
export const PhoneCard = ({ data, onErase }) => {
  return (
    <Item>
      <Name>
        {data.name}: {data.number}
      </Name>
      <DeleteBtn onClick={() => onErase(data.id)}>Delete</DeleteBtn>
    </Item>
  );
};