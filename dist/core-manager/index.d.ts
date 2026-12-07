export const kCoreManagerReplicate: unique symbol;
/** @typedef {Hypercore<'binary', Buffer>} Core */
/** @typedef {{ core: Core, key: Buffer, namespace: Namespace }} CoreRecord */
/**
 * @typedef {Object} Events
 * @property {(coreRecord: CoreRecord) => void} add-core
 * @property {(namespace: Namespace, msg: { coreDiscoveryId: string, peerId: string, start: number, bitfield: Uint32Array }) => void} peer-have
 * @property {(blobFilter: GenericBlobFilter | null, peerId: string) => void} peer-download-intent
 */
/**
 * @type {ReadyResource & TypedEmitter<Events>}
 */
export class CoreManager extends ReadyResource {
    static get namespaces(): readonly ["auth", "config", "data", "blobIndex", "blob"];
    /**
     * @param {Object} options
     * @param {import('drizzle-orm/better-sqlite3').BetterSQLite3Database} options.db Drizzle better-sqlite3 database instance
     * @param {import('@comapeo/crypto').KeyManager} options.keyManager mapeo/crypto KeyManager instance
     * @param {Buffer} options.projectKey 32-byte public key of the project creator core
     * @param {Buffer} [options.projectSecretKey] 32-byte secret key of the project creator core
     * @param {Partial<Record<Namespace, Buffer>>} [options.encryptionKeys] Encryption keys for each namespace
     * @param {import('hypercore').HypercoreStorage} options.storage Folder to store all hypercore data
     * @param {boolean} [options.autoDownload=true] Immediately start downloading cores - should only be set to false for tests
     * @param {Logger} [options.logger]
     */
    constructor({ db, keyManager, projectKey, projectSecretKey, encryptionKeys, storage, autoDownload, logger, }: {
        db: import("drizzle-orm/better-sqlite3").BetterSQLite3Database;
        keyManager: import("@comapeo/crypto").KeyManager;
        projectKey: Buffer;
        projectSecretKey?: Buffer | undefined;
        encryptionKeys?: Partial<Record<"auth" | "data" | "config" | "blobIndex" | "blob", Buffer>> | undefined;
        storage: import("hypercore").HypercoreStorage;
        autoDownload?: boolean | undefined;
        logger?: Logger | undefined;
    });
    get deviceId(): string;
    get creatorCore(): Core;
    get creatorCoreRecord(): CoreRecord;
    /**
     * Get the writer core for the given namespace
     *
     * @param {Namespace} namespace
     */
    getWriterCore(namespace: Namespace): CoreRecord;
    /**
     * Get an array of all cores in the given namespace
     *
     * @param {Namespace} namespace
     */
    getCores(namespace: Namespace): CoreRecord[];
    /**
     * Get a core by its public key
     *
     * @param {Buffer} key
     * @returns {Core | undefined}
     */
    getCoreByKey(key: Buffer): Core | undefined;
    /**
     * Get a core by its discovery key
     *
     * @param {Buffer} discoveryKey
     * @returns {CoreRecord | undefined}
     */
    getCoreByDiscoveryKey(discoveryKey: Buffer): CoreRecord | undefined;
    /**
     * Add a core to the manager (will be persisted across restarts)
     *
     * @param {Buffer} key 32-byte public key of core to add
     * @param {Namespace} namespace
     * @returns {CoreRecord}
     */
    addCore(key: Buffer, namespace: Namespace): CoreRecord;
    /**
     * @param {BlobFilter | null} blobFilter
     * @param {HypercorePeer} peer
     */
    sendDownloadIntents(blobFilter: BlobFilter | null, peer: HypercorePeer): void;
    /**
     * @param {Exclude<Namespace, 'auth'>} namespace
     * @returns {Promise<void>}
     */
    deleteOthersData(namespace: Exclude<Namespace, "auth">): Promise<void>;
    /**
     * ONLY FOR TESTING
     * Replicate all cores in core manager
     *
     * NB: Remote peers need to be manually added when unit testing core manager
     * without the Sync API
     *
     * @param {Parameters<Corestore['replicate']>[0]} stream
     */
    [kCoreManagerReplicate](stream: Parameters<Corestore["replicate"]>[0]): ReplicationStream;
    #private;
}
export type Core = Hypercore<"binary", Buffer>;
export type CoreRecord = {
    core: Core;
    key: Buffer;
    namespace: Namespace;
};
export type Events = {
    "add-core": (coreRecord: CoreRecord) => void;
    "peer-have": (namespace: Namespace, msg: {
        coreDiscoveryId: string;
        peerId: string;
        start: number;
        bitfield: Uint32Array;
    }) => void;
    "peer-download-intent": (blobFilter: GenericBlobFilter | null, peerId: string) => void;
};
export type HaveMsg = {
    discoveryKey: Buffer;
    start: number;
    bitfield: Uint32Array;
    namespace: Namespace;
};
import ReadyResource from 'ready-resource';
import type { Namespace } from '../types.js';
import type { BlobFilter } from '../types.js';
import type { HypercorePeer } from '../types.js';
import Corestore from 'corestore';
import { Logger } from '../logger.js';
import type Hypercore from 'hypercore';
import type { GenericBlobFilter } from '../types.js';
//# sourceMappingURL=index.d.ts.map