class Gender {
  constructor(genderValue) {
    const validGenders = ['male', 'female', 'other'];
    if (!validGenders.includes(genderValue)) {
      throw new Error('Invalid gender');
    }
    this.genderValue = genderValue;
  }

  get gender() {
    return this.genderValue;
  }

  toString() {
    return this.genderValue;
  }
}

module.exports = Gender;
