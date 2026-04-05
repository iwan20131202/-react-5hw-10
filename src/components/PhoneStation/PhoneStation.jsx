import { Component } from "react";
import { nanoid } from "nanoid";
import { PhoneInput } from "../PhoneInput/PhoneInput.jsx";
import { PhoneList } from "../PhoneList/PhoneList.jsx";
import { PhoneFilter } from "../PhoneFilter/PhoneFilter.jsx";

import { Wrapper as StationWrapper, Title as MainTitle, Subtitle as SectionTitle } from './PhoneStation.styled';
import { BsTelephonePlus } from "react-icons/bs";
import { RiContactsBook3Line } from "react-icons/ri";

export class PhoneStation extends Component {
  state = {
    phonebook: [
      { id: "id-1", name: "Ліанора Зефіра", number: "+380 97 345 78 21" },
      { id: "id-2", name: "Тавіан Орсен", number: "+380 66 512 44 99" },
      { id: "id-3", name: "Елісандра Флора", number: "+380 50 876 12 33" },
      { id: "id-4", name: "Ксанфей Морвін", number: "+380 63 998 55 77" },
      { id: "id-5", name: "Ауреліо Вейлан", number: "+380 68 234 90 11" },
    ],
    search: "",
  };

  addEntry = (name, number) => {
    const isDuplicate = this.state.phonebook.some(
      (contact) => contact.name.toLowerCase() === name.toLowerCase(),
    );

    if (isDuplicate) {
      alert(`${name} is already in your phonebook.`);
      return;
    }

    const entry = { id: nanoid(), name, number };
    this.setState((prev) => ({
      phonebook: [...prev.phonebook, entry],
    }));
  };

  removeEntry = (id) => {
    this.setState((prev) => ({
      phonebook: prev.phonebook.filter((item) => item.id !== id),
    }));
  };

  handleSearch = (event) => {
    this.setState({ search: event.target.value });
  };

  getFilteredPhones = () => {
    const { phonebook, search } = this.state;
    return phonebook.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase()),
    );
  };

  render() {
    return (
      <StationWrapper>
        <MainTitle>
          Phone Station <BsTelephonePlus />
        </MainTitle>
        <PhoneInput onSave={this.addEntry} />

        <SectionTitle>
          Stored Numbers <RiContactsBook3Line />
        </SectionTitle>
        <PhoneFilter 
          searchValue={this.state.search} 
          onSearchChange={this.handleSearch} 
        />
        <PhoneList
          collection={this.getFilteredPhones()}
          onDelete={this.removeEntry}
        />
      </StationWrapper>
    );
  }
}