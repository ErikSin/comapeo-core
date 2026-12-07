/** @import { BlobId, BlobType } from './types.js' */
/**
 * @typedef {object} Metadata
 * @prop {string} mimeType
 */
export class BlobApi {
    /**
     * @param {object} options
     * @param {import('./blob-store/index.js').BlobStore} options.blobStore
     * @param {() => Promise<string>} options.getMediaBaseUrl
     */
    constructor({ blobStore, getMediaBaseUrl }: {
        blobStore: import("./blob-store/index.js").BlobStore;
        getMediaBaseUrl: () => Promise<string>;
    });
    /**
     * Get a url for a blob based on its BlobId
     * @param {BlobId} blobId
     * @returns {Promise<string>}
     */
    getUrl(blobId: BlobId): Promise<string>;
    /**
     * Write blobs for provided variants of a file
     * @param {{ original: string, preview?: string, thumbnail?: string }} filepaths
     * @param {Metadata} metadata
     * @returns {Promise<{ driveId: string, name: string, type: 'photo' | 'video' | 'audio', hash: string }>}
     */
    create(filepaths: {
        original: string;
        preview?: string;
        thumbnail?: string;
    }, metadata: Metadata): Promise<{
        driveId: string;
        name: string;
        type: "photo" | "video" | "audio";
        hash: string;
    }>;
    #private;
}
export type Metadata = {
    mimeType: string;
};
import type { BlobId } from './types.js';
//# sourceMappingURL=blob-api.d.ts.map