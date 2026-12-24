const { Pool } = require('pg');

// Create a connection pool
const pool = new Pool({
  user: process.env.DB_USERNAME,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: 5432,
});

// Utility functions
const insert = async (columns, values, tableName) => {
  const columnsStr = columns.join(', ');
  const placeholders = values.map((_, index) => `$${index + 1}`).join(', ');
  const query = `INSERT INTO ${tableName} (${columnsStr}) VALUES (${placeholders}) RETURNING *`;

  const result = await pool.query(query, values);
  return result.rows[0];
};

const update = async (columns, values, tableName, conditionColumn, conditionValue) => {
  const setClause = columns.map((col, index) => `${col} = $${index + 1}`).join(', ');
  const query = `UPDATE ${tableName} SET ${setClause} WHERE ${conditionColumn} = $${columns.length + 1} RETURNING *`;
  values.push(conditionValue);

  const result = await pool.query(query, values);
  return result.rows[0];
};

const find = async (tableName, columns = null, conditionColumn, conditionValue) => {
  const columnList = Array.isArray(columns) && columns.length > 0 ? columns.join(', ') : '*';
  const query = `SELECT ${columnList} 
                 FROM ${tableName} 
                 WHERE ${conditionColumn} = $1
                 LIMIT 1`;
  const result = await pool.query(query, [conditionValue]);
  return result.rows;
};

// Export pool and utility functions
module.exports = {
  pool,
  insert,
  update,
  find,
};
