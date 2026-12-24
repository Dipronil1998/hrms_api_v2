class Name {
  constructor(firstName, lastName) {
    this.firstNameValue = firstName;
    this.lastNameValue = lastName;
  }

  get firstName() {
    return this.firstNameValue;
  }

  get lastName() {
    return this.lastNameValue;
  }

  get fullName() {
    return `${this.firstNameValue} ${this.lastNameValue}`;
  }

  toString() {
    return this.fullName;
  }
}

module.exports = Name;
