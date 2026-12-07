/** @import { CoreOwnership as CoreOwnershipDoc } from '@comapeo/schema' */
/** @import * as http from 'node:http' */
/** @import { CoreOwnership } from '../core-ownership.js' */
/** @import { HypercorePeer, Namespace, ReplicationStream } from '../types.js' */
export const kHandleDiscoveryKey: unique symbol;
export const kSyncState: unique symbol;
export const kRequestFullStop: unique symbol;
export const kRescindFullStopRequest: unique symbol;
export const kWaitForSyncWithPeer: unique symbol;
/**
 * @typedef {'initial' | 'full'} SyncType
 */
/**
 * @typedef {'none' | 'presync' | 'all'} SyncEnabledState
 */
/**
 * @internal
 * @typedef {object} BlobWantRange
 * @property {number} start
 * @property {number} length
 * @property {string} blobCoreId
 * @property {string} peerId
 */
/**
 * @internal
 * @typedef {object} RemoteDeviceNamespaceGroupSyncState
 * @property {boolean} isSyncEnabled do we want to sync this namespace group?
 * @property {number} want number of blocks this device wants from us
 * @property {number} wanted number of blocks we want from this device
 */
/**
 * @internal
 * @typedef {object} RemoteDeviceSyncState state of sync for a remote peer
 * @property {RemoteDeviceNamespaceGroupSyncState} initial state of initial namespaces (auth, config, and blob index)
 * @property {RemoteDeviceNamespaceGroupSyncState} data state of data namespaces (data and blob)
 */
/**
 * @typedef {object} State
 * @property {{ isSyncEnabled: boolean }} initial state of initial namespace syncing (auth, config, and blob index) for local device
 * @property {{ isSyncEnabled: boolean }} data state of data namespace syncing (data and blob) for local device
 * @property {Record<string, RemoteDeviceSyncState>} remoteDeviceSyncState sync states for remote peers
 */
/**
 * @typedef {object} SyncEvents
 * @property {(syncState: State) => void} sync-state
 */
/**
 * @extends {TypedEmitter<SyncEvents>}
 */
export class SyncApi extends TypedEmitter<SyncEvents> {
    /**
     * @param {object} opts
     * @param {import('../core-manager/index.js').CoreManager} opts.coreManager
     * @param {CoreOwnership} opts.coreOwnership
     * @param {import('../roles.js').Roles} opts.roles
     * @param {(url: string) => WebSocket} [opts.makeWebsocket]
     * @param {() => Promise<Iterable<string>>} opts.getServerWebsocketUrls
     * @param {() => ReplicationStream} opts.getReplicationStream
     * @param {import('../blob-store/index.js').BlobStore} opts.blobStore
     * @param {number} [opts.throttleMs]
     * @param {Logger} [opts.logger]
     */
    constructor({ coreManager, throttleMs, roles, makeWebsocket, getServerWebsocketUrls, getReplicationStream, logger, coreOwnership, blobStore, }: {
        coreManager: import("../core-manager/index.js").CoreManager;
        coreOwnership: CoreOwnership;
        roles: import("../roles.js").Roles;
        makeWebsocket?: ((url: string) => WebSocket) | undefined;
        getServerWebsocketUrls: () => Promise<Iterable<string>>;
        getReplicationStream: () => ReplicationStream;
        blobStore: import("../blob-store/index.js").BlobStore;
        throttleMs?: number | undefined;
        logger?: Logger | undefined;
    });
    /**
     * Get the current sync state (initial and full). Also emitted via the 'sync-state' event
     * @returns {State}
     */
    getState(): State;
    /**
     * @returns {void}
     */
    connectServers(): void;
    /**
     * @returns {void}
     */
    disconnectServers(): void;
    /**
     * Start syncing data cores.
     *
     * If the app is backgrounded and sync has already completed, this will do
     * nothing until the app is foregrounded.
     *
     * @param {object} [options]
     * @param {null | number} [options.autostopDataSyncAfter] If no data sync
     * happens after this duration in milliseconds, sync will be automatically
     * stopped as if {@link stop} was called.
     */
    start({ autostopDataSyncAfter }?: {
        autostopDataSyncAfter?: number | null | undefined;
    } | undefined): void;
    /**
     * Stop syncing data cores.
     *
     * Pre-sync cores will continue syncing unless the app is backgrounded.
     */
    stop(): void;
    /**
     * @param {null | number} autostopDataSyncAfter
     * @returns {void}
     */
    setAutostopDataSyncTimeout(autostopDataSyncAfter: null | number): void;
    /**
     * Wait until nothing is left to sync with the connected peers. Rejects with
     * `PeerDisconnectedError` if all peers disconnect while waiting.
     *
     * @param {SyncType} type
     * @param {object} [options]
     * @param {number} [options.timeoutMs] Timeout in milliseconds for max time
     * to wait between sync state updates before giving up. As long as syncing is
     * happening, this will never timeout, but if more than timeoutMs passes
     * without any sync activity, then this will reject.
     * @param {boolean} [options.errorOnNoPeers] Whether to quickly exit when no
     * remote states for peers are detected.
     * @param {number} [options.initialPeerWaitMs] How long to wait for at least
     * one peer to appear before giving up when `errorOnNoPeers` is true.
     * @returns {Promise<void>}
     */
    waitForSync(type: SyncType, { timeoutMs, errorOnNoPeers, initialPeerWaitMs }?: {
        timeoutMs?: number | undefined;
        errorOnNoPeers?: boolean | undefined;
        initialPeerWaitMs?: number | undefined;
    } | undefined): Promise<void>;
    [kHandleDiscoveryKey](discoveryKey: Buffer, protomux: import("../local-peers.js").PeerProtomux): void;
    /**
     * Request a graceful stop to all sync.
     */
    [kRequestFullStop](): void;
    /**
     * Rescind any requests for a full stop.
     */
    [kRescindFullStopRequest](): void;
    /**
     * Wait until one peer has synced the given namespaces with us. Unlike
     * {@link waitForSync}, this waits for a single peer.
     *
     * @param {string} deviceId
     * @param {ReadonlyArray<Namespace>} namespaces
     * @param {AbortSignal} abortSignal
     * @returns {Promise<void>}
     */
    [kWaitForSyncWithPeer](deviceId: string, namespaces: ReadonlyArray<Namespace>, abortSignal: AbortSignal): Promise<void>;
    [kSyncState]: SyncState;
    #private;
}
export type SyncType = "initial" | "full";
export type SyncEnabledState = "none" | "presync" | "all";
export type BlobWantRange = {
    start: number;
    length: number;
    blobCoreId: string;
    peerId: string;
};
export type RemoteDeviceNamespaceGroupSyncState = {
    /**
     * do we want to sync this namespace group?
     */
    isSyncEnabled: boolean;
    /**
     * number of blocks this device wants from us
     */
    want: number;
    /**
     * number of blocks we want from this device
     */
    wanted: number;
};
/**
 * state of sync for a remote peer
 */
export type RemoteDeviceSyncState = {
    /**
     * state of initial namespaces (auth, config, and blob index)
     */
    initial: RemoteDeviceNamespaceGroupSyncState;
    /**
     * state of data namespaces (data and blob)
     */
    data: RemoteDeviceNamespaceGroupSyncState;
};
export type State = {
    /**
     * state of initial namespace syncing (auth, config, and blob index) for local device
     */
    initial: {
        isSyncEnabled: boolean;
    };
    /**
     * state of data namespace syncing (data and blob) for local device
     */
    data: {
        isSyncEnabled: boolean;
    };
    /**
     * sync states for remote peers
     */
    remoteDeviceSyncState: Record<string, RemoteDeviceSyncState>;
};
export type SyncEvents = {
    "sync-state": (syncState: State) => void;
};
import { TypedEmitter } from 'tiny-typed-emitter';
import type { Namespace } from '../types.js';
import { SyncState } from './sync-state.js';
import type { CoreOwnership } from '../core-ownership.js';
import WebSocket from 'ws';
import type { ReplicationStream } from '../types.js';
import { Logger } from '../logger.js';
//# sourceMappingURL=sync-api.d.ts.map