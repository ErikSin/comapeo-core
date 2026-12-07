/**
 * @param {GenericBlobFilter} filter
 * @param {string} filePath
 * @returns {boolean}
 */
export function filePathMatchesFilter(filter: GenericBlobFilter, filePath: string): boolean;
/** @type {import("../types.js").BlobStoreEntriesStream} */
export class FilterEntriesStream extends Transform {
    /** @param {GenericBlobFilter} filter */
    constructor(filter: GenericBlobFilter);
    /**
     * @param {import("hyperdrive").HyperdriveEntry} entry
     * @param {Parameters<Transform['_transform']>[1]} _
     * @param {Parameters<Transform['_transform']>[2]} callback
     */
    _transform(entry: import("hyperdrive").HyperdriveEntry, _: Parameters<Transform["_transform"]>[1], callback: Parameters<Transform["_transform"]>[2]): void;
    #private;
}
/**
 * This is a more generic version of the BlobFilter type that can filter unknown
 * blob types and variants from the blob store.
 */
export type GenericBlobFilter = {
    [type: string]: readonly string[];
};
import { Transform } from 'node:stream';
//# sourceMappingURL=utils.d.ts.map