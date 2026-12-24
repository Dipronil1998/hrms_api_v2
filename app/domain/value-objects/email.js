class Email {
  constructor(address) {
    if (!Email.isValid(address) && address) {
      throw new Error('Invalid email address');
    }
    this.addressValue = address; // Use internal variable to store the value
  }

  static isValid(address) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address);
  }

  get address() {
    return this.addressValue; // Reference the internal variable, not the getter
  }

  toString() {
    return this.addressValue;
  }
}

module.exports = Email;
