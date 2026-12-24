class Position {
  constructor(positionValue) {
    if (!positionValue) {
      throw new Error('Position cannot be empty');
    }
    this.positionValue = positionValue;
  }

  get position() {
    return this.positionValue;
  }

  toString() {
    return this.positionValue;
  }
}

module.exports = Position;
