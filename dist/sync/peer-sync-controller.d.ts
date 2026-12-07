/** @import { CoreRecord } from '../core-manager/index.js' */
/** @import { Role } from '../roles.js' */
/** @import { SyncEnabledState } from './sync-api.js' */
/** @import { Namespace } from '../types.js' */
/** @import { OpenedNoiseStream } from '../lib/noise-secret-stream-helpers.js' */
/**
 * @typedef {Role['sync'][Namespace] | 'unknown'} SyncCapability
 */
export class PeerSyncController {
    /**
     * @param {object} opts
     * @param {import('protomux')<OpenedNoiseStream>} opts.protomux
     * @param {import("../core-manager/index.js").CoreManager} opts.coreManager
     * @param {import("./sync-state.js").SyncState} opts.syncState
     * @param {import('../roles.js').Roles} opts.roles
     * @param {Logger} [opts.logger]
     */
    constructor({ protomux, coreManager, syncState, roles, logger }: {
        protomux: import("protomux")<OpenedNoiseStream>;
        coreManager: import("../core-manager/index.js").CoreManager;
        syncState: import("./sync-state.js").SyncState;
        roles: import("../roles.js").Roles;
        logger?: Logger | undefined;
    });
    dispose(): void;
    get peerId(): string;
    get syncCapability(): Record<"auth" | "data" | "config" | "blobIndex" | "blob", SyncCapability>;
    /** @param {SyncEnabledState} syncEnabledState */
    setSyncEnabledState(syncEnabledState: SyncEnabledState): void;
    /**
     * @param {Buffer} discoveryKey
     */
    handleDiscoveryKey(discoveryKey: Buffer): void;
    #private;
}
export type PeerState = { [namespace in Namespace]?: import("./core-sync-state.js").PeerNamespaceState; };
export type SyncStatus = Record<Namespace, "unknown" | "syncing" | "synced">;
export type SyncCapability = Role["sync"][Namespace] | "unknown";
import type { SyncEnabledState } from './sync-api.js';
import type { OpenedNoiseStream } from '../lib/noise-secret-stream-helpers.js';
import { Logger } from '../logger.js';
import type { Namespace } from '../types.js';
import type { Role } from '../roles.js';
//# sourceMappingURL=peer-sync-controller.d.ts.map