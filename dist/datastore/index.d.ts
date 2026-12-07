/** @import { MapeoDoc } from '@comapeo/schema' */
/**
 * For each schemaName in this dataStore, emits an array of docIds that have
 * been indexed whenever indexing finishes (becomes idle). `projectSettings`
 * currently not supported.
 *
 * @template {MapeoDoc['schemaName']} TSchemaName
 * @typedef {{
 *   [S in Exclude<TSchemaName, 'projectSettings'>]: (docIds: Set<string>) => void
 * }} DataStoreEvents
 */
/**
 * @template T
 * @template {keyof any} K
 * @typedef {T extends any ? Omit<T, K> : never} OmitUnion
 */
/**
 * @typedef {typeof NAMESPACE_SCHEMAS} NamespaceSchemas
 */
/**
 * @template {keyof NamespaceSchemas} [TNamespace=keyof NamespaceSchemas]
 * @template {NamespaceSchemas[TNamespace][number]} [TSchemaName=NamespaceSchemas[TNamespace][number]]
 * @extends {TypedEmitter<DataStoreEvents<TSchemaName>>}
 */
export class DataStore<TNamespace extends keyof NamespaceSchemas = "auth" | "data" | "config", TSchemaName extends NamespaceSchemas[TNamespace][number] = {
    readonly data: readonly ["observation", "track", "remoteDetectionAlert", "todo"];
    readonly config: readonly ["translation", "preset", "field", "projectSettings", "deviceInfo", "icon"];
    readonly auth: readonly ["coreOwnership", "role"];
}[TNamespace][number]> extends TypedEmitter<DataStoreEvents<TSchemaName>> {
    /**
     * @param {object} opts
     * @param {import('../core-manager/index.js').CoreManager} opts.coreManager
     * @param {TNamespace} opts.namespace
     * @param {(entries: MultiCoreIndexer.Entry<'binary'>[]) => Promise<import('../index-writer/index.js').IndexedDocIds>} opts.batch
     * @param {MultiCoreIndexer.StorageParam} opts.storage
     * @param {boolean} opts.reindex
     */
    constructor({ coreManager, namespace, batch, storage, reindex }: {
        coreManager: import("../core-manager/index.js").CoreManager;
        namespace: TNamespace;
        batch: (entries: MultiCoreIndexer.Entry<"binary">[]) => Promise<import("../index-writer/index.js").IndexedDocIds>;
        storage: MultiCoreIndexer.StorageParam;
        reindex: boolean;
    });
    get indexer(): MultiCoreIndexer<"binary">;
    get namespace(): TNamespace;
    get schemas(): ("observation" | "track" | "remoteDetectionAlert" | "todo")[] | ("translation" | "preset" | "field" | "projectSettings" | "deviceInfo" | "icon")[] | ("coreOwnership" | "role")[];
    get writerCore(): import("../core-manager/index.js").Core;
    /**
     * UNSAFE: Does not check links: [] refer to a valid doc - should only be used
     * internally.
     *
     * Write a doc, must be one of the schema types supported by the namespace of
     * this DataStore.
     * @template {Extract<Parameters<encode>[0], { schemaName: TSchemaName }>} TDoc
     * @param {TDoc} doc
     * @returns {Promise<Extract<MapeoDoc, TDoc>>}
     */
    write<TDoc extends Extract<Parameters<typeof encode>[0], {
        schemaName: TSchemaName;
    }>>(doc: TDoc): Promise<Extract<MapeoDoc, TDoc>>;
    /**
     *
     * @param {string} versionId
     * @returns {Promise<MapeoDoc>}
     */
    read(versionId: string): Promise<MapeoDoc>;
    /** @param {Buffer} buf */
    writeRaw(buf: Buffer): Promise<string>;
    /** @param {string} versionId */
    readRaw(versionId: string): Promise<Buffer>;
    close(): Promise<void>;
    /**
     * Unlink all index files. This should only be called after `close()` has resolved.
     */
    unlink(): Promise<void>;
    #private;
}
/**
 * For each schemaName in this dataStore, emits an array of docIds that have
 * been indexed whenever indexing finishes (becomes idle). `projectSettings`
 * currently not supported.
 */
export type DataStoreEvents<TSchemaName extends MapeoDoc["schemaName"]> = { [S in Exclude<TSchemaName, "projectSettings">]: (docIds: Set<string>) => void; };
export type OmitUnion<T, K extends keyof any> = T extends any ? Omit<T, K> : never;
export type NamespaceSchemas = typeof NAMESPACE_SCHEMAS;
import { TypedEmitter } from 'tiny-typed-emitter';
import MultiCoreIndexer from 'multi-core-indexer';
import { encode } from '@comapeo/schema';
import type { MapeoDoc } from '@comapeo/schema';
import { NAMESPACE_SCHEMAS } from '../constants.js';
//# sourceMappingURL=index.d.ts.map