/** @import { Namespace } from '../types.js' */
/**
 * @typedef {Omit<import('./core-sync-state.js').DerivedState, 'coreLength'> & { dataToSync: boolean, coreCount: number }} SyncState
 */
/**
 * @template {Namespace} [TNamespace=Namespace]
 */
export class NamespaceSyncState<TNamespace extends Namespace = "auth" | "data" | "config" | "blobIndex" | "blob"> {
    /**
     * @param {object} opts
     * @param {TNamespace} opts.namespace
     * @param {import('../core-manager/index.js').CoreManager} opts.coreManager
     * @param {() => void} opts.onUpdate Called when a state update is available (via getState())
     * @param {Map<string, import('./peer-sync-controller.js').PeerSyncController>} opts.peerSyncControllers
     * @param {import('../blob-store/index.js').BlobStore} opts.blobStore
     * @param {Logger} [opts.logger]
     */
    constructor({ namespace, coreManager, onUpdate, peerSyncControllers, blobStore, logger, }: {
        namespace: TNamespace;
        coreManager: import("../core-manager/index.js").CoreManager;
        onUpdate: () => void;
        peerSyncControllers: Map<string, import("./peer-sync-controller.js").PeerSyncController>;
        blobStore: import("../blob-store/index.js").BlobStore;
        logger?: Logger | undefined;
    });
    get namespace(): TNamespace;
    /** @returns {SyncState} */
    getState(): SyncState;
    /**
     * @param {string} peerId
     */
    addPeer(peerId: string): void;
    /**
     * @param {string} peerId
     */
    disconnectPeer(peerId: string): void;
    #private;
}
export type SyncState = Omit<import("./core-sync-state.js").DerivedState, "coreLength"> & {
    dataToSync: boolean;
    coreCount: number;
};
import type { Namespace } from '../types.js';
import { Logger } from '../logger.js';
//# sourceMappingURL=namespace-sync-state.d.ts.map