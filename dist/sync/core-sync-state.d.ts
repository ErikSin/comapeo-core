/**
 * Derive count for each peer: "want"; "have"; "wanted".
 *
 * @param {InternalState} coreState
 *
 * @private
 * Only exporteed for testing
 */
export function deriveState(coreState: InternalState): {
    coreLength: number;
    localState: LocalCoreState;
    remoteStates: Record<string, PeerNamespaceState>;
};
/**
 * Apologies for the obscure code. From
 * https://stackoverflow.com/a/109025/903300
 * @param {number} n
 */
export function bitCount32(n: number): number;
/** @import { HypercorePeer, HypercoreRemoteBitfield, Namespace } from '../types.js' */
/**
 * @typedef {RemoteBitfield} Bitfield
 */
/**
 * @typedef {string} PeerId
 */
/**
 * @typedef {Object} InternalState
 * @property {number | undefined} length Core length, e.g. how many blocks in the core (including blocks that are not downloaded)
 * @property {PeerState} localState
 * @property {Map<PeerId, PeerState>} remoteStates
 * @property {Map<string, import('./peer-sync-controller.js').PeerSyncController>} peerSyncControllers
 * @property {Namespace} namespace
 */
/**
 * @typedef {object} LocalCoreState
 * @property {number} have blocks we have
 * @property {number} want unique blocks we want from any other peer
 * @property {number} wanted unique blocks any other peer wants from us
 */
/**
 * @typedef {object} PeerNamespaceState
 * @property {number} have blocks the peer has locally
 * @property {number} want blocks this peer wants from us
 * @property {number} wanted blocks we want from this peer
 * @property {'stopped' | 'starting' | 'started'} status
 */
/**
 * @typedef {object} DerivedState
 * @property {number} coreLength known (sparse) length of the core
 * @property {LocalCoreState} localState local state
 * @property {{ [peerId in PeerId]: PeerNamespaceState }} remoteStates map of state of all known peers
 */
/**
 * Track sync state for a core identified by `discoveryId`. Can start tracking
 * state before the core instance exists locally, via the "preHave" messages
 * received over the project creator core.
 *
 * Because deriving the state is expensive (it iterates through the bitfields of
 * all peers), this is designed to be pull-based: the onUpdate event signals
 * that the state is updated, but does not pass the state. The consumer can
 * "pull" the state when it wants it via `coreSyncState.getState()`.
 *
 * Each peer (including the local peer) has a state of:
 *
 * 1. `have` - number of blocks the peer has locally
 *
 * 2. `want` - number of blocks this peer wants. For local state, this is the
 *    number of unique blocks we want from anyone else. For remote peers, it is
 *    the number of blocks this peer wants from us.
 *
 * 3. `wanted` - number of blocks this peer has that's wanted by others. For
 *    local state, this is the number of unique blocks any of our peers want.
 *    For remote peers, it is the number of blocks we want from them.
 */
export class CoreSyncState {
    /**
     * @param {object} opts
     * @param {() => void} opts.onUpdate Called when a state update is available (via getState())
     * @param {Map<string, import('./peer-sync-controller.js').PeerSyncController>} opts.peerSyncControllers
     * @param {Namespace} opts.namespace
     * @param {string} opts.deviceId
     * @param {(peerId: string) => boolean} opts.hasDownloadFilter
     * @param {Logger} [opts.logger]
     */
    constructor({ onUpdate, peerSyncControllers, namespace, deviceId, hasDownloadFilter, logger, }: {
        onUpdate: () => void;
        peerSyncControllers: Map<string, import("./peer-sync-controller.js").PeerSyncController>;
        namespace: Namespace;
        deviceId: string;
        hasDownloadFilter: (peerId: string) => boolean;
        logger?: Logger | undefined;
    });
    getState(): DerivedState;
    /**
     * Attach a core. The sync state can be initialized without a core instance,
     * because we could receive peer want and have states via extension messages
     * before we have the core key that allows us to create a core instance.
     *
     * @param {import('hypercore')<'binary', Buffer>} core
     */
    attachCore(core: import("hypercore")<"binary", Buffer>): void;
    /**
     * Add a pre-emptive "have" bitfield for a peer. This is used when we receive
     * a peer "have" via extension message - it allows us to have a state for the
     * peer before the peer actually starts syncing this core
     *
     * @param {PeerId} peerId
     * @param {number} start
     * @param {Uint32Array} bitfield
     */
    insertPreHaves(peerId: PeerId, start: number, bitfield: Uint32Array): void;
    /**
     * Add a ranges of wanted blocks for a peer. By default a peer wants all
     * blocks in a core - calling this will change the peer to only want the
     * blocks/ranges that are added here
     *
     * @param {PeerId} peerId
     * @param {number} start
     * @param {number} length
     * @returns {void}
     */
    addWantRange(peerId: PeerId, start: number, length: number): void;
    /**
     * Set whether a peer wants everything or only blocks specified by addWantRange()
     * @param {PeerId} peerId
     * @param {boolean} wantsEverything
     */
    setWantsEverything(peerId: PeerId, wantsEverything: boolean): void;
    /**
     * @param {PeerId} peerId
     */
    addPeer(peerId: PeerId): void;
    /**
     * @param {PeerId} peerId
     */
    disconnectPeer(peerId: PeerId): void;
    #private;
}
/**
 * Sync state for a core for a peer. Uses an internal bitfield from Hypercore to
 * track which blocks the peer has. Default is that a peer wants all blocks, but
 * can set ranges of "wants". Setting a want range changes all other blocks to
 * "not wanted"
 *
 * @private
 * Only exported for testing
 */
export class PeerState {
    constructor({ wantsEverything }?: {
        wantsEverything?: boolean | undefined;
    });
    /** @type {PeerNamespaceState['status']} */
    status: PeerNamespaceState["status"];
    get preHavesBitfield(): RemoteBitfield;
    /**
     * @param {number} start
     * @param {Uint32Array} bitfield
     */
    insertPreHaves(start: number, bitfield: Uint32Array): boolean;
    /**
     * @param {HypercoreRemoteBitfield} bitfield
     */
    setHavesBitfield(bitfield: HypercoreRemoteBitfield): void;
    /**
     * Add a range of blocks that a peer wants. This is not part of the Hypercore
     * protocol, so we need our own extension messages that a peer can use to
     * inform us which blocks they are interested in. For most cores peers always
     * want all blocks, but for blob cores peers may only want preview or
     * thumbnail versions of media
     *
     * @param {number} start
     * @param {number} length
     * @returns {void}
     */
    addWantRange(start: number, length: number): void;
    /**
     * Set whether this peer wants everything or only blocks specified by addWantRange()
     * @param {boolean} wantsEverything
     */
    setWantsEverything(wantsEverything: boolean): void;
    /**
     * Returns whether the peer has the block at `index`. If a pre-have bitfield
     * has been passed, this is used if no connected peer bitfield is available.
     * If neither bitfield is available then this defaults to `false`
     * @param {number} index
     */
    have(index: number): boolean;
    /**
     * Return the "haves" for the 32 blocks from `index`, as a 32-bit integer
     *
     * @param {number} index
     * @returns {number} 32-bit number representing whether the peer has or not
     * the 32 blocks from `index`
     */
    haveWord(index: number): number;
    /**
     * Returns whether this peer wants block at `index`. Defaults to `true` for
     * all blocks
     * @param {number} index
     */
    want(index: number): boolean;
    /**
     * Return the "wants" for the 32 blocks from `index`, as a 32-bit integer
     *
     * @param {number} index
     * @returns {number} 32-bit number representing whether the peer wants or not
     * the 32 blocks from `index`
     */
    wantWord(index: number): number;
    #private;
}
export type Bitfield = RemoteBitfield;
export type PeerId = string;
export type InternalState = {
    /**
     * Core length, e.g. how many blocks in the core (including blocks that are not downloaded)
     */
    length: number | undefined;
    localState: PeerState;
    remoteStates: Map<PeerId, PeerState>;
    peerSyncControllers: Map<string, import("./peer-sync-controller.js").PeerSyncController>;
    namespace: Namespace;
};
export type LocalCoreState = {
    /**
     * blocks we have
     */
    have: number;
    /**
     * unique blocks we want from any other peer
     */
    want: number;
    /**
     * unique blocks any other peer wants from us
     */
    wanted: number;
};
export type PeerNamespaceState = {
    /**
     * blocks the peer has locally
     */
    have: number;
    /**
     * blocks this peer wants from us
     */
    want: number;
    /**
     * blocks we want from this peer
     */
    wanted: number;
    status: "stopped" | "starting" | "started";
};
export type DerivedState = {
    /**
     * known (sparse) length of the core
     */
    coreLength: number;
    /**
     * local state
     */
    localState: LocalCoreState;
    /**
     * map of state of all known peers
     */
    remoteStates: { [peerId in PeerId]: PeerNamespaceState; };
};
import type { Namespace } from '../types.js';
import { Logger } from '../logger.js';
import RemoteBitfield from '../core-manager/remote-bitfield.js';
import type { HypercoreRemoteBitfield } from '../types.js';
//# sourceMappingURL=core-sync-state.d.ts.map