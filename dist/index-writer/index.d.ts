/** @import { MapeoDoc, VersionIdObject } from '@comapeo/schema' */
/** @import { MapeoDocTables } from '../datatype/index.js' */
/**
 * @typedef {{ [K in MapeoDoc['schemaName']]?: string[] }} IndexedDocIds
 */
/**
 * @typedef {ReturnType<typeof decode>} MapeoDocInternal
 */
/**
 * @template {MapeoDocTables} [TTables=MapeoDocTables]
 */
export class IndexWriter<TTables extends MapeoDocTables = MapeoDocTables> {
    /**
     *
     * @param {object} opts
     * @param {import('better-sqlite3').Database} opts.sqlite
     * @param {TTables[]} opts.tables
     * @param {(doc: MapeoDocInternal, version: VersionIdObject) => MapeoDoc} [opts.mapDoc] optionally transform a document prior to indexing. Can also validate, if an error is thrown then the document will not be indexed
     * @param {typeof import('@mapeo/sqlite-indexer').defaultGetWinner} [opts.getWinner] custom function to determine the "winner" of two forked documents. Defaults to choosing the document with the most recent `updatedAt`
     * @param {Logger} [opts.logger]
     */
    constructor({ tables, sqlite, mapDoc, getWinner, logger }: {
        sqlite: import("better-sqlite3").Database;
        tables: TTables[];
        mapDoc?: ((doc: MapeoDocInternal, version: VersionIdObject) => MapeoDoc) | undefined;
        getWinner?: typeof import("@mapeo/sqlite-indexer").defaultGetWinner | undefined;
        logger?: Logger | undefined;
    });
    /**
     * @returns {Iterable<SchemaName>}
     */
    get schemas(): Iterable<TTables["_"]["name"]>;
    /**
     * @param {import('multi-core-indexer').Entry[]} entries
     * @returns {Promise<IndexedDocIds>} map of indexed docIds by schemaName
     */
    batch(entries: import("multi-core-indexer").Entry[]): Promise<IndexedDocIds>;
    /**
     * @param {SchemaName} schemaName
     */
    deleteSchema(schemaName: TTables["_"]["name"]): void;
    #private;
}
export type IndexedDocIds = { [K in MapeoDoc["schemaName"]]?: string[]; };
export type MapeoDocInternal = ReturnType<typeof decode>;
import type { MapeoDocTables } from '../datatype/index.js';
import type { VersionIdObject } from '@comapeo/schema';
import type { MapeoDoc } from '@comapeo/schema';
import { Logger } from '../logger.js';
import { decode } from '@comapeo/schema';
//# sourceMappingURL=index.d.ts.map