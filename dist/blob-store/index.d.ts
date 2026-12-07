/** @type {ReadyResource & TypedEmitter<BlobStoreEvents>} */
export class BlobStore extends ReadyResource {
    /**
     * @param {object} options
     * @param {import('../core-manager/index.js').CoreManager} options.coreManager
     * @param {boolean} [options.isArchiveDevice] Set to `true` if this is an archive device which should download all blobs, or just a selection of blobs
     * @param {import('../logger.js').Logger} [options.logger]
     */
    constructor({ coreManager, isArchiveDevice, logger }: {
        coreManager: import("../core-manager/index.js").CoreManager;
        isArchiveDevice?: boolean | undefined;
        logger?: Logger | undefined;
    });
    /**
     * @returns {string}
     */
    get writerDriveId(): string;
    get isArchiveDevice(): boolean;
    /**
     * @param {string} peerId
     * @returns {GenericBlobFilter | null}
     */
    getBlobFilter(peerId: string): GenericBlobFilter | null;
    /** @param {boolean} isArchiveDevice */
    setIsArchiveDevice(isArchiveDevice: boolean): void;
    /**
     * @param {BlobId} blobId
     * @param {object} opts
     * @param {false} [opts.wait=false] Set to `true` to wait for a blob to download, otherwise will throw if blob is not available locally
     * @param {never} [opts.timeout] Optional timeout to wait for a blob to download
     * @returns {Promise<Uint8Array>}
     */
    get({ type, variant, name, driveId }: BlobId, { wait, timeout }?: {
        wait?: false | undefined;
        timeout?: undefined;
    }): Promise<Uint8Array>;
    /**
     * @param {BlobId} blobId
     * @param {object} [options]
     * @param {boolean} [options.wait=false] Set to `true` to wait for a blob to download, otherwise will throw if blob is not available locally
     * @param {number} [options.timeout] Optional timeout to wait for a blob to download
     * @returns {Readable}
     */
    createReadStream({ type, variant, name, driveId }: BlobId, options?: {
        wait?: boolean | undefined;
        timeout?: number | undefined;
    } | undefined): Readable;
    /**
     * This is a low-level method to create a stream of entries from all drives.
     * It includes entries for unknown blob types and variants.
     *
     * @param {object} opts
     * @param {boolean} [opts.live=false] Set to `true` to get a live stream of entries
     * @param {import('./utils.js').GenericBlobFilter | null} [opts.filter] Filter blob types and/or variants in returned entries. Filter is { [BlobType]: BlobVariants[] }.
     * @returns {BlobStoreEntriesStream}
     */
    createEntriesReadStream({ live, filter }?: {
        live?: boolean | undefined;
        filter?: import("./utils.js").GenericBlobFilter | null | undefined;
    }): BlobStoreEntriesStream;
    /**
     * Optimization for creating the blobs read stream when you have
     * previously read the entry from Hyperdrive using `drive.entry`
     * @param {BlobId['driveId']} driveId Hyperdrive drive discovery id
     * @param {import('hyperdrive').HyperdriveEntry} entry Hyperdrive entry
     * @param {object} [options]
     * @param {boolean} [options.wait=false] Set to `true` to wait for a blob to download, otherwise will throw if blob is not available locally
     * @param {number} [options.start] Byte offset (relative to the blob) to start reading from
     * @param {number} [options.length] Number of bytes to read, starting from `options.start` (or the beginning of the blob)
     * @returns {Promise<Readable>}
     */
    createReadStreamFromEntry(driveId: BlobId["driveId"], entry: import("hyperdrive").HyperdriveEntry, options?: {
        wait?: boolean | undefined;
        start?: number | undefined;
        length?: number | undefined;
    } | undefined): Promise<Readable>;
    /**
     * @param {BlobId['driveId']} driveId Hyperdrive drive id
     * @param {import('hyperdrive').HyperdriveEntry} entry Hyperdrive entry
     * @param {object} [opts]
     * @param {number} [opts.length]
     * @returns {Promise<Buffer | null>}
     */
    getEntryBlob(driveId: BlobId["driveId"], entry: import("hyperdrive").HyperdriveEntry, { length }?: {
        length?: number | undefined;
    } | undefined): Promise<Buffer | null>;
    /**
     * Check if all the blocks for a given blob entry have been downloaded
     * @param {BlobId['driveId']} driveId Hyperdrive drive id
     * @param {import('hyperdrive').HyperdriveEntry} entry Hyperdrive entry
     * @returns {Promise<boolean>}
     */
    hasDownloadedBlobEntry(driveId: BlobId["driveId"], entry: import("hyperdrive").HyperdriveEntry): Promise<boolean>;
    /**
     *
     * @param {Omit<BlobId, 'driveId'>} blobId
     * @param {Buffer} blob
     * @param {object} [options]
     * @param {JsonObject} [options.metadata] Metadata to store with the blob
     * @returns {Promise<string>} discovery key as hex string of hyperdrive where blob is stored
     */
    put({ type, variant, name }: Omit<BlobId, "driveId">, blob: Buffer, options?: {
        metadata?: JsonObject | undefined;
    } | undefined): Promise<string>;
    /**
     * @param {Omit<BlobId, 'driveId'>} blobId
     * @param {object} [options]
     * @param {JsonObject} [options.metadata] Metadata to store with the blob
     * @returns {Writable & { driveId: string }}
     */
    createWriteStream({ type, variant, name }: Omit<BlobId, "driveId">, options?: {
        metadata?: JsonObject | undefined;
    } | undefined): Writable & {
        driveId: string;
    };
    /**
     * @param {BlobId} blobId
     * @param {object} [options]
     * @param {boolean} [options.follow=false] Set to `true` to follow symlinks (16 max or throws an error)
     * @param {false} [options.wait=false] Set to `true` to wait for a blob to download, otherwise will throw if blob is not available locally
     * @param {never} [options.timeout] Optional timeout to wait for a blob to download
     * @returns {Promise<import('hyperdrive').HyperdriveEntry | null>}
     */
    entry({ type, variant, name, driveId }: BlobId, options?: {
        follow?: boolean | undefined;
        wait?: false | undefined;
        timeout?: undefined;
    } | undefined): Promise<import("hyperdrive").HyperdriveEntry | null>;
    /**
     * @param {BlobId} blobId
     * @param {object} [options]
     * @param {boolean} [options.diff=false] Enable to return an object with a `block` property with number of bytes removed
     * @return {Promise<{ blocks: number } | null>}
     */
    clear({ type, variant, name, driveId }: BlobId, options?: {
        diff?: boolean | undefined;
    } | undefined): Promise<{
        blocks: number;
    } | null>;
    #private;
}
export type BlobStoreEvents = {
    "blob-filter": (peerId: string, blobFilter: GenericBlobFilter | null) => void;
    "want-blob-range": (opts: {
        peerId: string;
        start: number;
        length: number;
        blobCoreId: string;
    }) => void;
    error: (error: Error) => void;
};
export type Readable = NodeReadable | StreamxReadable;
export namespace SUPPORTED_BLOB_VARIANTS {
    let photo: readonly ["original", "preview", "thumbnail"];
    let audio: readonly ["original"];
    let video: readonly ["original"];
}
import ReadyResource from 'ready-resource';
import type { GenericBlobFilter } from '../types.js';
import type { BlobId } from '../types.js';
import type { BlobStoreEntriesStream } from '../types.js';
import type { JsonObject } from 'type-fest';
import type { Writable } from 'streamx';
import { Logger } from '../logger.js';
import type { Readable as NodeReadable } from 'node:stream';
import type { Readable as StreamxReadable } from 'streamx';
//# sourceMappingURL=index.d.ts.map