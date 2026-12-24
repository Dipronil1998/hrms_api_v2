/* eslint-disable */
/**
 * @typedef {Object} QueryOptions
 * @property {Object} [where] - Where conditions
 * @property {Array<Array<string>>} [order] - Order conditions
 * @property {number} [limit] - Result limit
 * @property {number} [offset] - Result offset
 * @property {Array<Object>} [include] - Included relations
 * @property {Array<string>} [attributes] - Selected attributes
 * @property {string|Array<string>} [group] - Group by clause
 * @property {Object} [having] - Having conditions
 * @property {boolean|Array<string>} [distinct] - Distinct clause
 * @property {boolean} [raw] - Return raw results
 * @property {boolean} [paranoid] - Include soft deleted records
 */

// utils/Constants.js
const OPERATORS = {
  eq: '=',
  ne: '!=',
  gt: '>',
  gte: '>=',
  lt: '<',
  lte: '<=',
  like: 'LIKE',
  ilike: 'ILIKE',
  notLike: 'NOT LIKE',
  in: 'IN',
  notIn: 'NOT IN',
  between: 'BETWEEN',
  notBetween: 'NOT BETWEEN',
  isNull: 'IS NULL',
  isNotNull: 'IS NOT NULL',
  raw: 'RAW',
};

const RELATIONSHIPS = {
  hasOne: 'hasOne',
  hasMany: 'hasMany',
  belongsTo: 'belongsTo',
  belongsToMany: 'belongsToMany',
};
