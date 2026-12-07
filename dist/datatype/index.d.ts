export const kCreateWithDocId: unique symbol;
export const kCreateOrUpdateWithDocId: unique symbol;
export const kSelect: unique symbol;
export const kTable: unique symbol;
export const kDataStore: unique symbol;
/**
 * @template {DataStore} TDataStore
 * @template {MapeoDocTables} TTable
 * @template {TTable['_']['name']} TSchemaName
 * @template {MapeoDocMap[TSchemaName]} TDoc
 * @template {MapeoValueMap[TSchemaName]} TValue
 * @extends {TypedEmitter<DataTypeEvents<TDoc> & DefaultEmitterEvents<DataTypeEvents<TDoc>>>}
 */
export class DataType<TDataStore extends DataStore, TTable extends MapeoDocTables, TSchemaName extends TTable["_"]["name"], TDoc extends MapeoDocMap[TSchemaName], TValue extends MapeoValueMap[TSchemaName]> extends TypedEmitter<DataTypeEvents<TDoc> & DefaultEmitterEvents<DataTypeEvents<TDoc>>> {
    /**
     *
     * @param {object} opts
     * @param {TTable} opts.table
     * @param {TDataStore} opts.dataStore
     * @param {import('drizzle-orm/better-sqlite3').BetterSQLite3Database} opts.db
     * @param {import('../translation-api.js').default['get']} [opts.getTranslations]
     * @param {(versionId: string) => Promise<string | undefined>} [opts.getDeviceIdForVersionId]
     */
    constructor({ dataStore, table, db, getTranslations, getDeviceIdForVersionId, }: {
        table: TTable;
        dataStore: TDataStore;
        db: import("drizzle-orm/better-sqlite3").BetterSQLite3Database;
        getTranslations?: ((value: import("type-fest").SetOptional<Omit<import("@comapeo/schema").TranslationValue, "schemaName" | "message" | "docRef">, "propertyRef" | "regionCode"> & {
            docRef: {
                docId: string;
                versionId?: string | undefined;
            };
        }) => Promise<import("@comapeo/schema").Translation[]>) | undefined;
        getDeviceIdForVersionId?: ((versionId: string) => Promise<string | undefined>) | undefined;
    });
    /** @returns {TSchemaName} */
    get schemaName(): TSchemaName;
    /** @returns {TDataStore['namespace']} */
    get namespace(): TDataStore["namespace"];
    /**
     * @template {Exact<ExcludeSchema<TValue, 'coreOwnership'>, T>} T
     * @param {T} value
     * @returns {Promise<TDoc & DerivedDocFields>}
     */
    create<T extends Exact<ExcludeSchema<TValue, "coreOwnership">, T>>(value: T): Promise<TDoc & DerivedDocFields>;
    /**
     * @overload
     * @param {string} docId
     * @param {object} [options]
     * @param {true} [options.mustBeFound]
     * @param {string} [options.lang]
     * @returns {Promise<TDoc & DerivedDocFields>}
     */
    getByDocId(docId: string, options?: {
        mustBeFound?: true | undefined;
        lang?: string | undefined;
    } | undefined): Promise<TDoc & DerivedDocFields>;
    /**
     * @overload
     * @param {string} docId
     * @param {object} [options]
     * @param {false} options.mustBeFound
     * @param {string} [options.lang]
     * @returns {Promise<null | (TDoc & DerivedDocFields)>}
     */
    getByDocId(docId: string, options?: {
        mustBeFound: false;
        lang?: string | undefined;
    } | undefined): Promise<null | (TDoc & DerivedDocFields)>;
    /**
     * @param {string} versionId
     * @param {{ lang?: string }} [opts]
     * @returns {Promise<TDoc & DerivedDocFields>}
     */
    getByVersionId(versionId: string, { lang }?: {
        lang?: string;
    } | undefined): Promise<TDoc & DerivedDocFields>;
    /**
     * @param {object} opts
     * @param {boolean} [opts.includeDeleted]
     * @param {string} [opts.lang]
     * @returns {Promise<Array<TDoc & DerivedDocFields>>}
     */
    getMany({ includeDeleted, lang }?: {
        includeDeleted?: boolean | undefined;
        lang?: string | undefined;
    }): Promise<Array<TDoc & DerivedDocFields>>;
    /**
     * @template {Exact<ExcludeSchema<TValue, 'coreOwnership'>, T>} T
     * @param {string | string[]} versionId
     * @param {T} value
     * @returns {Promise<TDoc & DerivedDocFields>}
     */
    update<T extends Exact<ExcludeSchema<TValue, "coreOwnership">, T>>(versionId: string | string[], value: T): Promise<TDoc & DerivedDocFields>;
    /**
     * @param {string} docId
     * @returns {Promise<TDoc & DerivedDocFields>}
     */
    delete(docId: string): Promise<TDoc & DerivedDocFields>;
    /** @returns {TTable} */
    get [kTable](): TTable;
    /** @returns {TDataStore} */
    get [kDataStore](): TDataStore;
    /**
     * @param {string} docId
     * @param {ExcludeSchema<TValue, 'coreOwnership'>} value
     * @returns {Promise<TDoc & DerivedDocFields>}
     */
    [kCreateOrUpdateWithDocId](docId: string, value: ExcludeSchema<TValue, "coreOwnership">): Promise<TDoc & DerivedDocFields>;
    /**
     * @param {string} docId
     * @param {ExcludeSchema<TValue, 'coreOwnership'> | CoreOwnershipWithSignaturesValue} value
     * @param {{ checkExisting?: boolean }} [opts] - only used internally to skip the checkExisting check when creating a document with a random ID (collisions should be too small probability to be worth checking for)
     * @returns {Promise<TDoc & DerivedDocFields>}
     */
    [kCreateWithDocId](docId: string, value: ExcludeSchema<TValue, "coreOwnership"> | CoreOwnershipWithSignaturesValue, { checkExisting }?: {
        checkExisting?: boolean;
    } | undefined): Promise<TDoc & DerivedDocFields>;
    [kSelect](): Promise<Omit<SQLiteSelectBase<import("drizzle-orm/query-builders/select.types").GetSelectTableName<TTable>, "sync", RunResult, import("drizzle-orm/query-builders/select.types").GetSelectTableSelection<TTable>, "single", import("drizzle-orm/query-builders/select.types").GetSelectTableName<TTable> extends infer T ? T extends import("drizzle-orm/query-builders/select.types").GetSelectTableName<TTable> ? T extends string ? Record<T, "not-null"> : {} : never : never, false, never, ((import("drizzle-orm/query-builders/select.types").GetSelectTableSelection<TTable> extends infer T_2 ? { [Key in keyof T_2]: import("drizzle-orm/query-builders/select.types").SelectResultField<import("drizzle-orm/query-builders/select.types").GetSelectTableSelection<TTable>[Key], true>; } : never) extends infer T_1 ? { [K in keyof T_1]: (import("drizzle-orm/query-builders/select.types").GetSelectTableSelection<TTable> extends infer T_2 ? { [Key in keyof T_2]: import("drizzle-orm/query-builders/select.types").SelectResultField<import("drizzle-orm/query-builders/select.types").GetSelectTableSelection<TTable>[Key], true>; } : never)[K]; } : never)[], import("drizzle-orm/query-builders/select.types").BuildSubquerySelection<import("drizzle-orm/query-builders/select.types").GetSelectTableSelection<TTable>, import("drizzle-orm/query-builders/select.types").GetSelectTableName<TTable> extends infer T ? T extends import("drizzle-orm/query-builders/select.types").GetSelectTableName<TTable> ? T extends string ? Record<T, "not-null"> : {} : never : never>>, "then" | "catch" | "finally"> & {
        then?: undefined;
        catch?: undefined;
        finally?: undefined;
    }>;
    #private;
}
export type MapeoDocTableName = `${MapeoDoc["schemaName"]}Table`;
export type GetMapeoDocTables<T> = T[(keyof T) & MapeoDocTableName];
/**
 * Union of Drizzle schema tables that correspond to MapeoDoc types (e.g. excluding backlink tables and other utility tables)
 */
export type MapeoDocTables = GetMapeoDocTables<typeof import("../schema/project.js")> | GetMapeoDocTables<typeof import("../schema/client.js")>;
export type MapeoDocTablesMap = { [K in MapeoDocTables["_"]["name"]]: Extract<MapeoDocTables, {
    _: {
        name: K;
    };
}>; };
export type OmitUnion<T, K extends keyof any> = T extends any ? Omit<T, K> : never;
export type ExcludeSchema<T extends MapeoValue, S extends MapeoValue["schemaName"]> = Exclude<T, {
    schemaName: S;
}>;
export type DataTypeEvents<TDoc extends MapeoDoc> = {
    "updated-docs": (docs: TDoc[]) => void;
};
export type DerivedDocFields = {
    forks: string[];
    createdBy?: string | undefined;
    updatedBy?: string | undefined;
};
import type { DataStore } from '../datastore/index.js';
import type { MapeoDocMap } from '../types.js';
import type { MapeoValueMap } from '../types.js';
import type { DefaultEmitterEvents } from '../types.js';
import { TypedEmitter } from 'tiny-typed-emitter';
import type { Exact } from 'type-fest';
import type { CoreOwnershipWithSignaturesValue } from '../types.js';
import type { RunResult } from 'better-sqlite3';
import type { SQLiteSelectBase } from 'drizzle-orm/sqlite-core';
import type { MapeoDoc } from '@comapeo/schema';
import type { MapeoValue } from '@comapeo/schema';
import type { MapeoDoc as MapeoDoc_1 } from '@comapeo/schema';
//# sourceMappingURL=index.d.ts.map