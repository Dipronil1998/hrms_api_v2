/* eslint-disable */

class QueryBuilder {
  constructor(relationshipHelper, modelRegistry) {
    this.relationshipHelper = relationshipHelper;
    this.modelRegistry = modelRegistry;
    this.reset();
  }

  reset() {
    this.paramCount = 1;
    this.joinParameters = [];
    return this;
  }
  _buildSimpleSelectQuery(table, options) {
    const {
      where,
      order,
      limit,
      offset,
      attributes,
      fields,
      group,
      having,
      distinct,
      paranoid = false,
    } = options;

    const distinctClause = distinct
      ? `DISTINCT ${Array.isArray(distinct) ? `ON (${distinct.join(', ')})` : ''}`
      : '';
    const selectClause = this._buildMainAttributesClause(table, attributes || fields);
    const { whereClause, parameters: whereParams } = this.buildWhereClause(where, table);
    const orderClause = this.buildOrderClause(order);
    const limitClause = limit ? `LIMIT ${limit}` : '';
    const offsetClause = offset ? `OFFSET ${offset}` : '';
    const groupClause = group ? `GROUP BY ${Array.isArray(group) ? group.join(', ') : group}` : '';
    const havingClause = having ? `HAVING ${having}` : '';

    const query = `
      SELECT ${distinctClause} ${selectClause}
      FROM ${table}
      ${whereClause ? `WHERE ${whereClause}` : ''}
      ${paranoid ? (whereClause ? 'AND' : 'WHERE') + ' deleted_at IS NULL' : ''}
      ${groupClause}
      ${havingClause}
      ${orderClause}
      ${limitClause}
      ${offsetClause}
    `.trim();

    return {
      text: query,
      values: whereParams,
    };
  }

  buildSelectQuery(table, options = {}) {
    const {
      where,
      order,
      limit,
      offset,
      include,
      attributes,
      fields,
      distinct,
      paranoid = false,
    } = options;

    if (!include?.length) {
      return this._buildSimpleSelectQuery(table, options);
    }

    const distinctClause = distinct
      ? `DISTINCT ${Array.isArray(distinct) ? `ON (${distinct.join(', ')})` : ''}`
      : '';

    // Get columns dynamically from the model
    const tableColumns = this.modelRegistry.getColumns(table);
    // Ensure we have columns to work with
    if (!tableColumns || tableColumns.length === 0) {
      throw new Error(`No columns found for table ${table}`);
    }

    // Use provided columns or fall back to all table columns
    const selectedColumns = (attributes || fields || tableColumns).filter(Boolean);

    // Ensure we have at least one column
    if (selectedColumns.length === 0) {
      throw new Error(`No columns selected for table ${table}`);
    }

    const mainSelect = selectedColumns.map((attr) => `${table}.${attr} AS "${attr}"`).join(', ');
    const groupByColumns = selectedColumns.map((attr) => `${table}.${attr}`);

    const relationSelects = [];
    const joinClauses = [];

    // Process each include
    include?.forEach((inclusion) => {
      const config = this.relationshipHelper.getRelationshipConfig(table, inclusion);
      const alias = config.as || config.model;

      if (config.relationship === 'hasMany' || config.relationship === 'manyToMany') {
        // Only include specified fields or required minimum
        const fields = inclusion.fields || ['id'];
        const selectFields = fields.map((field) => `'${field}', ${alias}.${field}`).join(',\n');

        relationSelects.push(`
          COALESCE(
            JSON_AGG(
              DISTINCT jsonb_build_object(
                ${selectFields}
              )
            ) FILTER (WHERE ${alias} IS NOT NULL),
            '[]'
          ) as "${alias}"
        `);

        const { joinTable, onClause } = this.relationshipHelper.buildJoinConditions(table, config);
        joinClauses.push(
          `LEFT JOIN ${joinTable} ${alias !== joinTable ? `AS ${alias}` : ''} ON ${onClause}`
        );
      } else {
        // Handle one-to-one relationships
        const oneToOneFields = inclusion.fields
          ? inclusion.fields.map((field) => `${alias}.${field} AS "${alias}.${field}"`)
          : [`${alias}.*`];

        relationSelects.push(oneToOneFields.join(',\n'));

        const { joinTable, onClause } = this.relationshipHelper.buildJoinConditions(table, config);
        const joinType = config.required !== false ? 'INNER JOIN' : 'LEFT JOIN';
        joinClauses.push(
          `${joinType} ${joinTable} ${alias !== joinTable ? `AS ${alias}` : ''} ON ${onClause}`
        );
      }

      // Handle where conditions for the relationship
      if (inclusion.where) {
        const { whereClause: includedWhere, parameters } = this.buildWhereClause(
          inclusion.where,
          alias,
          this.joinParameters.length
        );
        if (includedWhere) {
          joinClauses.push(`AND ${includedWhere}`);
          this.joinParameters.push(...parameters);
        }
      }
    });

    const { whereClause, parameters: whereParams } = this.buildWhereClause(where, table);
    const orderClause = this.buildOrderClause(order);
    const limitClause = limit ? `LIMIT ${limit}` : '';
    const offsetClause = offset ? `OFFSET ${offset}` : '';

    // Build the complete SELECT clause
    const selectClause = [mainSelect, ...relationSelects].filter(Boolean).join(',\n');

    // Ensure GROUP BY has columns
    const groupByClause = groupByColumns.length > 0 ? `GROUP BY ${groupByColumns.join(', ')}` : '';

    const query = `
      SELECT 
        ${distinctClause}
        ${selectClause}
      FROM ${table}
      ${joinClauses.join('\n')}
      ${whereClause ? `WHERE ${whereClause}` : ''}
      ${paranoid ? (whereClause ? 'AND' : 'WHERE') + ' deleted_at IS NULL' : ''}
      ${groupByClause}
      ${orderClause}
      ${limitClause}
      ${offsetClause}
    `.trim();

    return {
      text: query,
      values: [...whereParams, ...this.joinParameters],
    };
  }

  _buildMainAttributesClause(table, attributes) {
    if (!attributes) {
      return `${table}.*`;
    }
    return attributes.map((attr) => `${table}.${attr} AS "${attr}"`).join(', ');
  }

  buildInsertQuery(table, data, options = {}) {
    const { returning = '*' } = options;
    const columns = Object.keys(data);
    const values = Object.values(data);
    const placeholders = columns.map((_, i) => `$${i + 1}`);

    const query = `
      INSERT INTO ${table} (${columns.join(', ')})
      VALUES (${placeholders.join(', ')})
      RETURNING ${returning}
    `.trim();

    return {
      text: query,
      values,
    };
  }

  buildUpdateQuery(table, data, options = {}) {
    const { where, returning = '*' } = options;
    

    const setClauses = Object.entries(data).map(([key, value], index) => {
      if (value && typeof value === 'object' && value.raw) {
        return `${key} = ${value.raw}`;
      }
      return `${key} = $${index + 1}`;
    });
    const { whereClause, parameters: whereParams } = this.buildWhereClause(where, table, setClauses.length);
    

    const query = `
      UPDATE ${table}
      SET ${setClauses.join(', ')}
      ${whereClause ? `WHERE ${whereClause}` : ''}
      RETURNING ${returning}
    `.trim();
    
    return {
      text: query,
      values: [...Object.values(data), ...whereParams],
    };
  }

  buildDeleteQuery(table, options = {}) {
    const { where, returning = '*', force = false } = options;
    const { whereClause, parameters: whereParams } = this.buildWhereClause(where, table);

    // Handle soft delete if force is false
    if (!force) {
      return this.buildUpdateQuery(table, { deleted_at: new Date() }, options);
    }

    const query = `
      DELETE FROM ${table}
      ${whereClause ? `WHERE ${whereClause}` : ''}
      RETURNING ${returning}
    `.trim();

    return {
      text: query,
      values: whereParams,
    };
  }

  buildBulkInsertQuery(table, records, options = {}) {
    const { returning = '*', onConflict } = options;
    if (!records.length) return { text: '', values: [] };

    const columns = Object.keys(records[0]);
    const values = [];
    const placeholders = [];
    let paramCount = 1;

    records.forEach((record) => {
      const rowValues = columns.map((column) => record[column]);
      values.push(...rowValues);

      const rowPlaceholders = columns.map(() => `$${paramCount++}`);
      placeholders.push(`(${rowPlaceholders.join(', ')})`);
    });

    let query = `
      INSERT INTO ${table} (${columns.join(', ')})
      VALUES ${placeholders.join(', ')}
    `;

    if (onConflict) {
      const { fields, update } = onConflict;
      query += `
        ON CONFLICT (${fields.join(', ')})
        ${update ? `DO UPDATE SET ${update.map((field) => `${field} = EXCLUDED.${field}`).join(', ')}` : 'DO NOTHING'}
      `;
    }

    query += `RETURNING ${returning}`;

    return {
      text: query.trim(),
      values,
    };
  }

  buildCountQuery(table, options = {}) {
    const { where, include, distinct } = options;
    const { whereClause, parameters: whereParams } = this.buildWhereClause(where, table);
    const joinClause = this.buildJoinClause(table, include);

    const query = `
      SELECT COUNT(${distinct ? `DISTINCT ${table}.${distinct}` : '*'}) as count
      FROM ${table}
      ${joinClause}
      ${whereClause ? `WHERE ${whereClause}` : ''}
    `.trim();

    return {
      text: query,
      values: whereParams,
    };
  }

  buildAggregateQuery(table, field, aggregateFunction, options = {}) {
    const { where, having, group } = options;
    const { whereClause, parameters: whereParams } = this.buildWhereClause(where, table);

    const query = `
      SELECT ${aggregateFunction}(${field}) as result
      FROM ${table}
      ${whereClause ? `WHERE ${whereClause}` : ''}
      ${group ? `GROUP BY ${group}` : ''}
      ${having ? `HAVING ${having}` : ''}
    `.trim();

    return {
      text: query,
      values: whereParams,
    };
  }

  buildCreateTableQuery(table, schema, _options = {}) {
    const columns = Object.entries(schema)
      .map(([name, definition]) => `${name} ${definition}`)
      .join(',\n  ');

    const query = `
      CREATE TABLE IF NOT EXISTS ${table} (
        ${columns}
      )
    `.trim();

    return {
      text: query,
      values: [],
    };
  }

  buildTableStatsQuery() {
    const query = `
      SELECT 
        schemaname,
        relname,
        n_live_tup as row_count,
        pg_size_pretty(pg_total_relation_size(relid)) as total_size
      FROM pg_stat_user_tables
      ORDER BY n_live_tup DESC
    `.trim();

    return {
      text: query,
      values: [],
    };
  }

  buildWhereClause(where, tableAlias = null, startIndex = 0) {
    if (!where) return { whereClause: '', parameters: [] };

    const conditions = [];
    const parameters = [];
    let parameterIndex = startIndex + 1;

    Object.entries(where).forEach(([key, value]) => {
      const columnName = tableAlias ? `${tableAlias}.${key}` : key;

      if (value === null) {
        conditions.push(`${columnName} IS NULL`);
      } else if (Array.isArray(value)) {
        conditions.push(`${columnName} = ANY($${parameterIndex})`);
        parameters.push(value);
        parameterIndex++;
      } else if (typeof value === 'object') {
        // Handle operators
        const [operator, operand] = Object.entries(value)[0];
        switch (operator) {
          case 'in':
            conditions.push(`${columnName} = ANY($${parameterIndex})`);
            parameters.push(Array.isArray(operand) ? operand : [operand]);
            break;
          case 'gt':
            conditions.push(`${columnName} > $${parameterIndex}`);
            parameters.push(operand);
            break;
          case 'gte':
            conditions.push(`${columnName} >= $${parameterIndex}`);
            parameters.push(operand);
            break;
          case 'lt':
            conditions.push(`${columnName} < $${parameterIndex}`);
            parameters.push(operand);
            break;
          case 'lte':
            conditions.push(`${columnName} <= $${parameterIndex}`);
            parameters.push(operand);
            break;
          case 'ne':
            conditions.push(`${columnName} != $${parameterIndex}`);
            parameters.push(operand);
            break;
          default:
            conditions.push(`${columnName} = $${parameterIndex}`);
            parameters.push(operand);
        }
        parameterIndex++;
      } else {
        conditions.push(`${columnName} = $${parameterIndex}`);
        parameters.push(value);
        parameterIndex++;
      }
    });

    return {
      whereClause: conditions.join(' AND '),
      parameters,
    };
  }

  buildOrderClause(order) {
    if (!order?.length) return '';
    return `ORDER BY ${order
      .map(([column, direction]) => `${column} ${direction.toUpperCase()}`)
      .join(', ')}`;
  }

  buildSelectClause(table, attributes, include) {
    const mainAttributes = attributes
      ? attributes.map((attr) => `${table}.${attr} AS "${attr}"`)
      : [`${table}.*`];

    if (!include?.length) return mainAttributes.join(', ');

    const includedAttributes = include
      .map((inclusion) => {
        const config = this.relationshipHelper.getRelationshipConfig(table, inclusion);
        const alias = config.as || config.model;

        // Get the fields to select for this relationship
        const relationFields = config.fields || ['*'];

        return relationFields.map((field) => {
          if (field === '*') return `${alias}.*`;
          // Create aliased field names to avoid conflicts and make relationship clear
          return `${alias}.${field} AS "${alias}.${field}"`;
        });
      })
      .flat();

    return [...mainAttributes, ...includedAttributes].join(', ');
  }

  buildJoinClause(mainTable, include) {
    if (!include?.length) return '';

    return include
      .map((inclusion) => {
        const config = this.relationshipHelper.getRelationshipConfig(mainTable, inclusion);
        const { joinTable, alias, onClause } = this.relationshipHelper.buildJoinConditions(
          mainTable,
          config
        );
        const joinType = config.required !== false ? 'INNER JOIN' : 'LEFT JOIN';

        let whereClause = '';
        if (inclusion.where) {
          const { whereClause: parsedWhere, parameters } = this.buildWhereClause(
            inclusion.where,
            alias
          );
          if (parsedWhere) {
            whereClause = `AND ${parsedWhere}`;
            this.joinParameters.push(...parameters);
          }
        }

        return `${joinType} ${joinTable} ${alias !== joinTable ? `AS ${alias}` : ''} ON ${onClause} ${whereClause}`;
      })
      .join(' ');
  }
}

module.exports = QueryBuilder;
