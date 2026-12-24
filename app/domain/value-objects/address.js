class Address {
  constructor(street, city, state, zipCode) {
    this.street = street;
    this.city = city;
    this.state = state;
    this.zipCode = zipCode;
  }

  toString() {
    return `${this.street}, ${this.city}, ${this.state} ${this.zipCode}`;
  }
}
module.exports = Address;
