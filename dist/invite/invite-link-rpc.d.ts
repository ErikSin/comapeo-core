/** @import {AuthedNoiseStream} from '../lib/noise-secret-stream-helpers.js'*/
/** @typedef {ReturnType<typeof Protomux.prototype.createChannel>} Channel */
/** @import {PeerProtomux} from '../local-peers.js' */
export const INTERNET_INVITE_PROTOCOL: "comapeo/invite";
export const ACK_TIMEOUT: 5000;
export const PEER_WAIT_TIMEOUT: 1000;
/**
 * @typedef {object} InviteLinkEvents
 * @property {(redeemed: RedeemInviteOverInternet, deviceId: string) => void} redeemed
 * @property {(denied: DenyInviteOverInternet, deviceId: string) => void} denied
 * @property {(accepted: AcceptInviteOverInternet, deviceId: string) => void} accepted
 * @property {(ack: RedeemInviteOverInternetAck, deviceId: string) => void} redeem-ack
 * @property {(ack: DenyInviteOverInternetAck, deviceId: string) => void} deny-ack
 * @property {(ack: AcceptInviteOverInternetAck, deviceId: string) => void} accept-ack
 * @property {(connection: AuthedNoiseStream) => void} connection-ready
 * @property {(connection: AuthedNoiseStream, deviceId: string) => void} connection
 * @property {(deviceId: string) => void} disconnected Emitted when a peer's invite-link connection is closed or disconnected
 */
/**
 * @typedef {
 *   | RedeemInviteOverInternetAck
 *   | DenyInviteOverInternetAck
 *   | AcceptInviteOverInternetAck
 * } InviteAck
 */
/** @extends {TypedEmitter<InviteLinkEvents>}*/
export class InviteLinkRPC extends TypedEmitter<InviteLinkEvents> {
    constructor();
    /**
     * @param {AuthedNoiseStream} stream
     */
    handleConnection(stream: AuthedNoiseStream): Promise<void>;
    /**
     * @param {string} deviceId
     * @param {object} [options]
     * @param {number} [options.timeoutMs]
     */
    waitForPeer(deviceId: string, { timeoutMs }?: {
        timeoutMs?: number | undefined;
    } | undefined): Promise<void>;
    /**
     * @param {string} name
     * @param {Buffer} inviteId
     * @param {string} deviceId
     */
    redeem(name: string, inviteId: Buffer, deviceId: string): Promise<void>;
    /**
     * @param {Buffer} inviteId
     * @param {string} deviceId
     */
    redeemAck(inviteId: Buffer, deviceId: string): Promise<void>;
    /**
     * @param {Buffer} inviteId
     * @param {string} deviceId
     */
    accept(inviteId: Buffer, deviceId: string): Promise<void>;
    /**
     * @param {Buffer} inviteId
     * @param {string} deviceId
     */
    acceptAck(inviteId: Buffer, deviceId: string): Promise<void>;
    /**
     * @param {Buffer} inviteId
     * @param {string} deviceId
     * @param {DenyInviteOverInternet_DenyReason} [reason]
     */
    deny(inviteId: Buffer, deviceId: string, reason?: DenyInviteOverInternet_DenyReason | undefined): Promise<void>;
    /**
     * @param {Buffer} inviteId
     * @param {string} deviceId
     */
    denyAck(inviteId: Buffer, deviceId: string): Promise<void>;
    /**
     * @param {string} deviceId
     */
    disconnect(deviceId: string): Promise<void>;
    /**
     * Mark a connection as ready to be passed to local peer replication
     * @param {string} deviceId
     */
    markReady(deviceId: string): void;
    #private;
}
export type Channel = ReturnType<typeof Protomux.prototype.createChannel>;
export type InviteLinkEvents = {
    redeemed: (redeemed: RedeemInviteOverInternet, deviceId: string) => void;
    denied: (denied: DenyInviteOverInternet, deviceId: string) => void;
    accepted: (accepted: AcceptInviteOverInternet, deviceId: string) => void;
    "redeem-ack": (ack: RedeemInviteOverInternetAck, deviceId: string) => void;
    "deny-ack": (ack: DenyInviteOverInternetAck, deviceId: string) => void;
    "accept-ack": (ack: AcceptInviteOverInternetAck, deviceId: string) => void;
    "connection-ready": (connection: AuthedNoiseStream) => void;
    connection: (connection: AuthedNoiseStream, deviceId: string) => void;
    /**
     * Emitted when a peer's invite-link connection is closed or disconnected
     */
    disconnected: (deviceId: string) => void;
};
export type InviteAck = any | RedeemInviteOverInternetAck | DenyInviteOverInternetAck | AcceptInviteOverInternetAck;
import { TypedEmitter } from 'tiny-typed-emitter';
import type { AuthedNoiseStream } from '../lib/noise-secret-stream-helpers.js';
import { DenyInviteOverInternet_DenyReason } from '../generated/invite.js';
import Protomux from 'protomux';
import { RedeemInviteOverInternet } from '../generated/invite.js';
import { DenyInviteOverInternet } from '../generated/invite.js';
import { AcceptInviteOverInternet } from '../generated/invite.js';
import { RedeemInviteOverInternetAck } from '../generated/invite.js';
import { DenyInviteOverInternetAck } from '../generated/invite.js';
import { AcceptInviteOverInternetAck } from '../generated/invite.js';
//# sourceMappingURL=invite-link-rpc.d.ts.map