/**
 * @import { JsonSchemaToDrizzleSqliteTable } from './types.js'
 * @import { SQLiteTextJsonBuilder } from 'drizzle-orm/sqlite-core'
 * @import { $Type } from 'drizzle-orm'
 * @import { MapeoDocMap } from '../types.js'
 */
/**
 * @typedef {typeof import('@comapeo/schema').dereferencedDocSchemas} ComapeoSchemaMap
 * @typedef {{ forks: $Type<SQLiteTextJsonBuilder, string[]> }} AdditionalColumns
 */
/**
 * @template {ComapeoSchemaMap[keyof ComapeoSchemaMap]} TSchema
 * @param {TSchema} schema
 * @returns {JsonSchemaToDrizzleSqliteTable<
 *   MapeoDocMap[TSchema['properties']['schemaName']['const']],
 *   TSchema,
 *   TSchema['properties']['schemaName']['const'],
 *   AdditionalColumns,
 *   'docId'
 * >}
 */
export function comapeoSchemaToDrizzleTable<TSchema extends ComapeoSchemaMap[keyof ComapeoSchemaMap]>(schema: TSchema): JsonSchemaToDrizzleSqliteTable<MapeoDocMap[TSchema["properties"]["schemaName"]["const"]], TSchema, TSchema["properties"]["schemaName"]["const"], AdditionalColumns, "docId">;
/**
 * Table for storing backlinks, used for indexing. There needs to be one for
 * each indexed document type, with a specific name `<datatype>_backlink`
 *
 * @param {import('@comapeo/schema').MapeoDoc['schemaName']} schemaName
 */
export function backlinkTable(schemaName: import("@comapeo/schema").MapeoDoc["schemaName"]): import("drizzle-orm/sqlite-core").SQLiteTableWithColumns<{
    name: string;
    schema: undefined;
    columns: {
        versionId: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: string;
            dataType: "string";
            data: string;
            driverParam: string;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: true;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: [string, ...string[]];
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
    };
    dialect: "sqlite";
}>;
/**
 * @param {string} tableName
 */
export function getBacklinkTableName(tableName: string): string;
export const BACKLINK_TABLE_POSTFIX: "_backlink";
export type ComapeoSchemaMap = typeof import("@comapeo/schema").dereferencedDocSchemas;
export type AdditionalColumns = {
    forks: $Type<SQLiteTextJsonBuilder, string[]>;
};
import type { MapeoDocMap } from '../types.js';
import type { JsonSchemaToDrizzleSqliteTable } from './types.js';
import type { SQLiteTextJsonBuilder } from 'drizzle-orm/sqlite-core';
import type { $Type } from 'drizzle-orm';
//# sourceMappingURL=comapeo-to-drizzle.d.ts.map