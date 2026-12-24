const validateSchema = (schema) => (data) => {
  const { error, value } = schema.validate(data, { abortEarly: false });
  if (error) {
    throw error.details.map((detail) => ({
      field: detail.path.join('.'),
      message: detail.message,
    }));
  }
  return value;
};

module.exports = {
  validateSchema,
};
