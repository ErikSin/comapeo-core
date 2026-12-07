/**
 * @template {{ [ K in keyof TSchema['properties'] ]?: any }} TObjectType
 * @template {import('./types.js').JSONSchema7Object} TSchema
 * @template {string} TTableName
 * @template {Record<string, import('drizzle-orm').ColumnBuilderBase>} TColumnsMap
 * @template {keyof TSchema['properties']} TPrimaryKey
 * @param {TTableName} tableName
 * @param {TSchema} schema
 * @param {object} [opts]
 * @param {TColumnsMap} [opts.additionalColumns]
 * @param {TPrimaryKey} [opts.primaryKey] - Column name to use as primary key, if not specified in schema
 * @returns {import('./types.js').JsonSchemaToDrizzleSqliteTable<TObjectType, TSchema, TTableName, TColumnsMap, TPrimaryKey>}
 */
export function jsonSchemaToDrizzleSqliteTable<TObjectType extends { [K in keyof TSchema["properties"]]?: any; }, TSchema extends import("./types.js").JSONSchema7Object, TTableName extends string, TColumnsMap extends Record<string, import("drizzle-orm").ColumnBuilderBase>, TPrimaryKey extends keyof TSchema["properties"]>(tableName: TTableName, schema: TSchema, { additionalColumns, primaryKey }?: {
    additionalColumns?: TColumnsMap | undefined;
    primaryKey?: TPrimaryKey | undefined;
} | undefined): import("./types.js").JsonSchemaToDrizzleSqliteTable<TObjectType, TSchema, TTableName, TColumnsMap, TPrimaryKey>;
//# sourceMappingURL=json-schema-to-drizzle.d.ts.map