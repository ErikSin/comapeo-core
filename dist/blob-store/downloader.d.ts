/** @import { BlobFilter } from '../types.js' */
/** @import { HyperdriveEntry } from 'hyperdrive' */
/** @import { THyperdriveIndex } from './hyperdrive-index.js' */
/** @import { TypedEmitter } from 'tiny-typed-emitter' */
/**
 * Like hyperdrive.download() but 'live', and for multiple drives.
 *
 * Errors processing a single entry (e.g. a drive referenced in an entry is not
 * found, or core.has() throws) are logged and the entry is skipped, so that one
 * bad entry does not stop downloads for the whole project.
 *
 * Will emit an 'error' event for any unexpected errors. A consumer must attach
 * an error listener to avoid uncaught errors. Sources of errors include:
 *
 * - If the entries stream emits an error
 * - If core.download().done() throws, which should not happen according to
 *   current hypercore code.
 * - If the entries stream ends unexpectedly (it should be live and not end)
 *
 * NB: unlike hyperdrive.download(), this will also download deleted and
 * previous versions of blobs - we don't currently support editing or deleting
 * of blobs, so this should not be an issue, and if we do in the future,
 * downloading deleted and previous versions may be desirable behavior anyway
 *
 * @type {ReadyResource & TypedEmitter<{ error: (error: Error) => void }>}
 */
export class Downloader extends ReadyResource {
    /**
     * @param {THyperdriveIndex} driveIndex
     * @param {object} [options]
     * @param {BlobFilter | null} [options.filter] Filter blobs of specific types and/or sizes to download
     * @param {Logger} [options.logger]
     */
    constructor(driveIndex: THyperdriveIndex, { filter, logger }?: {
        filter?: import("type-fest/source/require-at-least-one.js")._RequireAtLeastOne<{
            photo: ("original" | "preview" | "thumbnail")[];
            video: "original"[];
            audio: "original"[];
        }, "photo" | "video" | "audio"> | null | undefined;
        logger?: Logger | undefined;
    } | undefined);
    #private;
}
import ReadyResource from 'ready-resource';
import type { THyperdriveIndex } from './hyperdrive-index.js';
import { Logger } from '../logger.js';
//# sourceMappingURL=downloader.d.ts.map