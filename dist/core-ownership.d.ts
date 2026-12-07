/**
 * - Validate that the doc is written to the core identified by doc.authCoreId
 * - Verify the signatures
 * - Remove the signatures (we don't add them to the indexer)
 * - Set doc.links to an empty array - this forces the indexer to treat every
 *   document as a fork, so getWinner is called for every doc, which resolves to
 *   the doc with the lowest index (e.g. the first)
 *
 * @param {CoreOwnershipWithSignatures} doc
 * @param {import('@comapeo/schema').VersionIdObject} version
 * @returns {import('@comapeo/schema').CoreOwnership}
 */
export function mapAndValidateCoreOwnership(doc: CoreOwnershipWithSignatures, { coreDiscoveryKey }: import("@comapeo/schema").VersionIdObject): import("@comapeo/schema").CoreOwnership;
export function getWinner<T extends import("@mapeo/sqlite-indexer").IndexableDocument, U extends import("@mapeo/sqlite-indexer").IndexableDocument>(docA: T, docB: U): T | U;
/**
 * @import {
 *   CoreOwnershipWithSignatures,
 *   CoreOwnershipWithSignaturesValue,
 *   KeyPair,
 *   Namespace
 * } from './types.js'
 */
/**
 * @typedef {object} CoreOwnershipEvents
 * @property {(docIds: Set<string>) => void} update Emitted when new coreOwnership records are indexed
 */
/**
 * @extends {TypedEmitter<CoreOwnershipEvents>}
 */
export class CoreOwnership extends TypedEmitter<CoreOwnershipEvents> {
    /**
     *
     * @param {object} opts
     * @param {import('./datatype/index.js').DataType<
     *   import('./datastore/index.js').DataStore<'auth'>,
     *   typeof import('./schema/project.js').coreOwnershipTable,
     *   'coreOwnership',
     *   import('@comapeo/schema').CoreOwnership,
     *   import('@comapeo/schema').CoreOwnershipValue
     * >} opts.dataType
     * @param {Record<Namespace, KeyPair>} opts.coreKeypairs
     * @param {KeyPair} opts.identityKeypair
     */
    constructor({ dataType, coreKeypairs, identityKeypair }: {
        dataType: import("./datatype/index.js").DataType<import("./datastore/index.js").DataStore<"auth">, typeof import("./schema/project.js").coreOwnershipTable, "coreOwnership", import("@comapeo/schema").CoreOwnership, import("@comapeo/schema").CoreOwnershipValue>;
        coreKeypairs: Record<Namespace, KeyPair>;
        identityKeypair: KeyPair;
    });
    /**
     * @param {string} coreId
     * @returns {Promise<string>} deviceId of device that owns the core
     */
    getOwner(coreId: string): Promise<string>;
    /**
     *
     * @param {string} deviceId
     * @param {Namespace} namespace
     * @returns {Promise<string>} coreId of core belonging to `deviceId` for `namespace`
     */
    getCoreId(deviceId: string, namespace: Namespace): Promise<string>;
    /**
     * Get capabilities for a given deviceId
     *
     * @param {string} deviceId
     */
    get(deviceId: string): Promise<{
        schemaName: "coreOwnership";
        authCoreId: string;
        configCoreId: string;
        dataCoreId: string;
        blobCoreId: string;
        blobIndexCoreId: string;
        docId: string;
        versionId: string;
        originalVersionId: string;
        createdAt: string;
        updatedAt: string;
        links: string[];
        deleted: boolean;
    } & import("./datatype/index.js").DerivedDocFields>;
    getAll(): Promise<({
        schemaName: "coreOwnership";
        authCoreId: string;
        configCoreId: string;
        dataCoreId: string;
        blobCoreId: string;
        blobIndexCoreId: string;
        docId: string;
        versionId: string;
        originalVersionId: string;
        createdAt: string;
        updatedAt: string;
        links: string[];
        deleted: boolean;
    } & import("./datatype/index.js").DerivedDocFields)[]>;
    #private;
}
export type CoreOwnershipEvents = {
    /**
     * Emitted when new coreOwnership records are indexed
     */
    update: (docIds: Set<string>) => void;
};
import type { CoreOwnershipWithSignatures } from './types.js';
import { TypedEmitter } from 'tiny-typed-emitter';
import type { Namespace } from './types.js';
import type { KeyPair } from './types.js';
//# sourceMappingURL=core-ownership.d.ts.map