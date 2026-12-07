/** @import { Namespace } from '../types.js' */
/**
 * @typedef {Record<
 *  Namespace,
 *  import('./namespace-sync-state.js').SyncState
 * >} State
 */
/**
 * Emit sync state when it changes
 * @extends {TypedEmitter<{ state: (state: State) => void, update: () => void }>}
 */
export class SyncState extends TypedEmitter<{
    state: (state: State) => void;
    update: () => void;
}> {
    /**
     *
     * @param {object} opts
     * @param {import('../core-manager/index.js').CoreManager} opts.coreManager
     * @param {Map<string, import('./peer-sync-controller.js').PeerSyncController>} opts.peerSyncControllers
     * @param {import('../blob-store/index.js').BlobStore} opts.blobStore
     * @param {number} [opts.throttleMs]
     * @param {import('../logger.js').Logger} [opts.logger]
     */
    constructor({ coreManager, peerSyncControllers, blobStore, throttleMs, logger, }: {
        coreManager: import("../core-manager/index.js").CoreManager;
        peerSyncControllers: Map<string, import("./peer-sync-controller.js").PeerSyncController>;
        blobStore: import("../blob-store/index.js").BlobStore;
        throttleMs?: number | undefined;
        logger?: import("../logger.js").Logger | undefined;
    });
    /**
     * @param {string} peerId
     */
    addPeer(peerId: string): void;
    /**
     * @param {string} peerId
     */
    disconnectPeer(peerId: string): void;
    /**
     * @returns {State}
     */
    getState(): State;
    #private;
}
export type State = Record<Namespace, import("./namespace-sync-state.js").SyncState>;
import { TypedEmitter } from 'tiny-typed-emitter';
import type { Namespace } from '../types.js';
//# sourceMappingURL=sync-state.d.ts.map