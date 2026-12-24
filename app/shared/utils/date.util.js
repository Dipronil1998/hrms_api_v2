const { format, differenceInYears } = require('date-fns');

/**
 * Formats a date according to the specified format string.
 * @param {Date} date - The date to format.
 * @param {string} [formatString='yyyy-MM-dd'] - The format string to use.
 * @returns {string} The formatted date string.
 */
exports.formatDate = (date, formatString = 'yyyy-MM-dd') => format(date, formatString);

/**
 * Calculates the age based on the birth date.
 * @param {Date} birthDate - The birth date to calculate the age from.
 * @returns {number} The calculated age in years.
 */
exports.calculateAge = (birthDate) => differenceInYears(new Date(), birthDate);

/**
 * Checks if a given date falls on a weekend.
 * @param {Date} date - The date to check.
 * @returns {boolean} True if the date is a weekend, false otherwise.
 */
exports.isWeekend = (date) => {
  const day = date.getDay();
  return day === 0 || day === 6;
};
