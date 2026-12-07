/** @import {
  AcceptInviteOverInternet,
  DenyInviteOverInternet,
} from '../generated/invite.js' */
/** @import { InviteApi } from '../invite/invite-api.js' */
/** @import { InviteLinkRPC } from '../invite/invite-link-rpc.js' */
/** @import { KnownError } from '../errors.js' */
/**
 * @typedef {'connecting' | 'connected' | 'accepted' | 'completed' | 'failed'} JoinRequestStatus
 */
/**
 * @typedef {object} JoinRequestBase
 * @property {string} inviteId Hex invite ID
 * @property {string} swarmPublicKey Invitor's swarm public key
 * @property {string} url Original invite URL
 * @property {JoinRequestStatus} status Current status
 */
/** @typedef {JoinRequestBase & { status: 'connecting' }} JoinRequestConnecting */
/** @typedef {JoinRequestBase & { status: 'connected' }} JoinRequestConnected */
/** @typedef {JoinRequestBase & { status: 'accepted' }} JoinRequestAccepted */
/** @typedef {JoinRequestBase & { status: 'completed', projectId: string }} JoinRequestCompleted */
/** @typedef {JoinRequestBase & { status: 'failed', error: string }} JoinRequestFailed */
/**
 * A join request initiated via an invite URL. Listen to `join-request-update`
 * events for progress.
 *
 * `status` is a discriminant: `projectId` is only present when status is
 * `completed`, and `error` (an error code) is only present when status is
 * `failed`.
 *
 * @typedef {JoinRequestConnecting | JoinRequestConnected | JoinRequestAccepted | JoinRequestCompleted | JoinRequestFailed} JoinRequest
 */
/**
 * @typedef {object} ConnectPeerOptions
 * @property {number} [timeout]
 * @property {AbortSignal} [signal]
 */
/**
 * @typedef {object} RedeemInvite
 * @property {Buffer} inviteId
 */
/**
 * @typedef {object} InviteLinkJoinerOptions
 * @property {(swarmPublicKey: string, opts?: ConnectPeerOptions) => Promise<import('../lib/noise-secret-stream-helpers.js').AuthedNoiseStream>} options.connectPeer Connect to a remote peer
 * @property {Pick<InviteApi, 'on' | 'accept'>} options.inviteApi Invite API (on + accept only)
 * @property {Pick<InviteLinkRPC, 'once' | 'on'| 'acceptAck'|'denyAck'|'redeem'|'disconnect'|'waitForPeer'|'markReady'>} options.inviteLinkRPC
 * @property {() => Promise<{name?: string}>} options.getDeviceInfo Get the current user's device info (for the invitee name sent with the redeem)
 * @property {number} [options.defaultTimeout] Default timeout in ms for peer connection (default: 60_000)
 */
/**
 * @typedef {object} InviteLinkJoinerEvents
 * @property {(update: JoinRequest) => void} join-request-update
 * @property {(error: KnownError & { inviteId: string }) => void} join-request-error
 */
/**
 * @typedef {object} PendingJoinRequest
 * @property {AbortController} abortController
 * @property {JoinRequest} joinRequest
 */
/**
 * @extends {TypedEmitter<InviteLinkJoinerEvents>}
 */
export class InviteLinkJoiner extends TypedEmitter<InviteLinkJoinerEvents> {
    /**
     * @param {InviteLinkJoinerOptions} options
     */
    constructor({ connectPeer, inviteApi, inviteLinkRPC, getDeviceInfo, defaultTimeout, }: InviteLinkJoinerOptions);
    /**
     * Create and start a join request from an invite URL.
     *
     * An in-flight request for the same invite ID throws
     * `ExistingJoinRequestError`. A finished (`failed`/`completed`) request for
     * the same invite ID is replaced with a fresh attempt, and finished
     * requests for other invite IDs are left in place.
     *
     * @param {string} url Invite URL
     * @param {object} [opts]
     * @param {number} [opts.timeout] Connection timeout in ms
     * @returns {JoinRequest}
     * @throws {ExistingJoinRequestError}
     * @throws {InviteExpiredError}
     */
    createJoinRequest(url: string, { timeout }?: {
        timeout?: number | undefined;
    } | undefined): JoinRequest;
    /**
     * Get a join request by invite ID.
     *
     * @param {string} inviteId Hex invite ID
     * @returns {JoinRequest}
     * @throws {JoinRequestNotFoundError}
     */
    getJoinRequestById(inviteId: string): JoinRequest;
    /**
     * Get all join requests, both in-flight and finished (`failed`/`completed`).
     * Finished requests persist until their entry is replaced by a new
     * {@link InviteLinkJoiner.createJoinRequest} for the same invite ID.
     *
     * @returns {JoinRequest[]}
     */
    getJoinRequests(): JoinRequest[];
    /**
     * Cancel an in-flight join request.
     *
     * The request transitions to `failed` (with `JoinProjectCancelledError`) and
     * remains in the list — it is not removed.
     *
     * @param {string} inviteId Hex invite ID
     * @param {Error} [reason] Reason for cancellation. Defaults to a generic cancellation error.
     * @returns {void}
     */
    cancelJoinRequest(inviteId: string, reason?: Error | undefined): void;
    #private;
}
export type JoinRequestStatus = "connecting" | "connected" | "accepted" | "completed" | "failed";
export type JoinRequestBase = {
    /**
     * Hex invite ID
     */
    inviteId: string;
    /**
     * Invitor's swarm public key
     */
    swarmPublicKey: string;
    /**
     * Original invite URL
     */
    url: string;
    /**
     * Current status
     */
    status: JoinRequestStatus;
};
export type JoinRequestConnecting = JoinRequestBase & {
    status: "connecting";
};
export type JoinRequestConnected = JoinRequestBase & {
    status: "connected";
};
export type JoinRequestAccepted = JoinRequestBase & {
    status: "accepted";
};
export type JoinRequestCompleted = JoinRequestBase & {
    status: "completed";
    projectId: string;
};
export type JoinRequestFailed = JoinRequestBase & {
    status: "failed";
    error: string;
};
/**
 * A join request initiated via an invite URL. Listen to `join-request-update`
 * events for progress.
 *
 * `status` is a discriminant: `projectId` is only present when status is
 * `completed`, and `error` (an error code) is only present when status is
 * `failed`.
 */
export type JoinRequest = JoinRequestConnecting | JoinRequestConnected | JoinRequestAccepted | JoinRequestCompleted | JoinRequestFailed;
export type ConnectPeerOptions = {
    timeout?: number | undefined;
    signal?: AbortSignal | undefined;
};
export type RedeemInvite = {
    inviteId: Buffer;
};
export type InviteLinkJoinerOptions = {
    /**
     * Connect to a remote peer
     */
    connectPeer: (swarmPublicKey: string, opts?: ConnectPeerOptions) => Promise<import("../lib/noise-secret-stream-helpers.js").AuthedNoiseStream>;
    /**
     * Invite API (on + accept only)
     */
    inviteApi: Pick<InviteApi, "on" | "accept">;
    inviteLinkRPC: Pick<InviteLinkRPC, "once" | "on" | "acceptAck" | "denyAck" | "redeem" | "disconnect" | "waitForPeer" | "markReady">;
    /**
     * Get the current user's device info (for the invitee name sent with the redeem)
     */
    getDeviceInfo: () => Promise<{
        name?: string;
    }>;
    /**
     * Default timeout in ms for peer connection (default: 60_000)
     */
    defaultTimeout?: number | undefined;
};
export type InviteLinkJoinerEvents = {
    "join-request-update": (update: JoinRequest) => void;
    "join-request-error": (error: KnownError & {
        inviteId: string;
    }) => void;
};
export type PendingJoinRequest = {
    abortController: AbortController;
    joinRequest: JoinRequest;
};
import { TypedEmitter } from 'tiny-typed-emitter';
import type { InviteApi } from '../invite/invite-api.js';
import type { InviteLinkRPC } from '../invite/invite-link-rpc.js';
import type { KnownError } from '../errors.js';
//# sourceMappingURL=invite-link-joiner.d.ts.map