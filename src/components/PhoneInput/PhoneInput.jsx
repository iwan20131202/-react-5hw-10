import { Component } from "react";
import { Form, Input, Label, AddBtn, Typewriter } from './PhoneInput.styled';
export class PhoneInput extends Component {
  state = {
    contactName: "",
    phoneNumber: "",
  };

  onTyped = (event) => {
    const { name, value } = event.target;
    this.setState({ [name]: value });
  };

  onFormSubmit = (event) => {
    event.preventDefault();
    this.props.onSave(this.state.contactName, this.state.phoneNumber);
    this.setState({ contactName: "", phoneNumber: "" });
  };

render() {
    return (
      <Form onSubmit={this.onFormSubmit}>
        <Label>
          Contact Name
          {/* Використовуємо Input для введення даних */}
          <Input
            type="text"
            name="contactName"
            value={this.state.contactName}
            onChange={this.onTyped}
            pattern="^[a-zA-Zа-яА-Я]+(([' -][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
            required
          />
        </Label>

        <Label>
          Phone Number
          <Input
            type="tel"
            name="phoneNumber"
            value={this.state.phoneNumber}
            onChange={this.onTyped}
            pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
            required
          />
        </Label>

        <AddBtn type="submit">
      
          <Typewriter>Save to Phonebook</Typewriter>
        </AddBtn>
      </Form>
    );
  }
}