const CustomError = require('./CustomError');
const { JOI_VALIDATION_ERROR } = require('../constants/error-type.constant');
const { cleanText } = require('./sanitizer.utill');

const handleJoiError = (error) => {
  return new CustomError(
    JOI_VALIDATION_ERROR,
    'VALIDATION_ERROR',
    error.map((detail) => ({
      field: detail.field,
      message: cleanText(detail?.message),
    }))
  );
};

module.exports = {
  handleJoiError,
};
