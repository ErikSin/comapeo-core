/**
 *
 * @param {THyperdriveIndex} driveIndex
 * @param {object} opts
 * @param {boolean} [opts.live=false]
 * @returns {BlobStoreEntriesStream}
 */
export function createEntriesStream(driveIndex: THyperdriveIndex, { live }?: {
    live?: boolean | undefined;
}): BlobStoreEntriesStream;
import type { THyperdriveIndex } from './hyperdrive-index.js';
import type { BlobStoreEntriesStream } from '../types.js';
//# sourceMappingURL=entries-stream.d.ts.map