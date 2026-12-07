export const kTestOnlySendRawInvite: unique symbol;
/**
 * @typedef {object} LocalPeersEvents
 * @property {(peers: PeerInfo[]) => void} peers Emitted whenever the connection status of peers changes. An array of peerInfo objects with a peer id and the peer connection status
 * @property {(peer: PeerInfoConnected) => void} peer-add Emitted when a new peer is connected
 * @property {(peer: PeerInfoDisconnected) => void} peer-remove Emitted when an existing peer is disconnected
 * @property {(peerId: string, invite: Invite) => void} invite Emitted when an invite is received
 * @property {(peerId: string, invite: InviteAck) => void} invite-ack Emitted when an invite acknowledgement is received
 * @property {(peerId: string, invite: InviteCancel) => void} invite-cancel Emitted when we receive a cancelation for an invite
 * @property {(peerId: string, invite: InviteCancelAck) => void} invite-cancel-ack Emitted when we receive a cancelation acknowledgement for an invite
 * @property {(peerId: string, inviteResponse: InviteResponse) => void} invite-response Emitted when an invite response is received
 * @property {(peerId: string, inviteResponse: InviteResponseAck) => void} invite-response-ack Emitted when an invite response acknowledgement is received
 * @property {(peerId: string, details: ProjectJoinDetails) => void} got-project-details Emitted when project details are received
 * @property {(peerId: string, details: ProjectJoinDetailsAck) => void} got-project-details-ack Emitted when project details are acknowledged as received
 * @property {(sender: PeerInfo, details: MapShareExtension) => void} map-share Emitted when a MapShare request is received
 * @property {(discoveryKey: Buffer, protomux: PeerProtomux) => void} discovery-key Emitted when a new hypercore is replicated (by a peer) to a peer protomux instance (passed as the second parameter)
 * @property {(messageType: string, errorMessage: import('./errors.js').KnownError) => void} failed-to-handle-message Emitted when we received a message we couldn't handle for some reason. Primarily useful for testing
 */
/** @extends {TypedEmitter<LocalPeersEvents>} */
export class LocalPeers extends TypedEmitter<LocalPeersEvents> {
    /**
     *
     * @param {object} [opts]
     * @param {Logger} [opts.logger]
     */
    constructor({ logger }?: {
        logger?: Logger | undefined;
    } | undefined);
    get peers(): ((PeerInfoBase & {
        status: "connected";
        connectedAt: number;
        protomux: PeerProtomux;
    }) | (PeerInfoBase & {
        status: "disconnected";
        disconnectedAt: number;
    }))[];
    /**
     * @param {string} deviceId
     * @param {MapShareExtension} mapShare
     * @returns {Promise<void>}
     */
    sendMapShare(deviceId: string, mapShare: MapShareExtension): Promise<void>;
    /**
     * @param {string} deviceId
     * @param {Invite} invite
     * @returns {Promise<void>}
     */
    sendInvite(deviceId: string, invite: Invite): Promise<void>;
    /**
     * @param {string} deviceId
     * @param {InviteCancel} inviteCancel
     * @returns {Promise<void>}
     */
    sendInviteCancel(deviceId: string, inviteCancel: InviteCancel): Promise<void>;
    /**
     * Respond to an invite from a peer
     *
     * @param {string} deviceId id of the peer you want to respond to (publicKey of peer as hex string)
     * @param {InviteResponse} inviteResponse
     */
    sendInviteResponse(deviceId: string, inviteResponse: InviteResponse): Promise<void>;
    /**
     * @param {string} deviceId
     * @param {ProjectJoinDetails} details
     */
    sendProjectJoinDetails(deviceId: string, details: ProjectJoinDetails): Promise<void>;
    /**
     *
     * @param {string} deviceId id of the peer you want to send to (publicKey of peer as hex string)
     * @param {DeviceInfo} deviceInfo device info to send
     */
    sendDeviceInfo(deviceId: string, deviceInfo: DeviceInfo): Promise<void>;
    /**
     * Connect to a peer over an existing NoiseSecretStream
     *
     * @param {NoiseStream<any>|AuthedNoiseStream} stream
     * @returns {import('./types.js').ReplicationStream}
     */
    connect(stream: NoiseStream<any> | AuthedNoiseStream): import("./types.js").ReplicationStream;
    /**
     * @param {string} deviceId
     * @param {Buffer} buf
     */
    [kTestOnlySendRawInvite](deviceId: string, buf: Buffer): Promise<void>;
    #private;
}
export type PeerProtomux = Protomux<OpenedNoiseStream | AuthedNoiseStream>;
export type AckResponse = InviteAck | InviteCancelAck | InviteResponseAck | ProjectJoinDetailsAck;
export type AckFilter = (ack: AckResponse) => boolean;
export type AckWaiter = {
    filter: AckFilter;
    deferred: DeferredPromise<void>;
};
export type PeerSupportedFeatures = {
    /**
     * True when this peer supports receiving Map Share requests
     */
    mapShare: boolean;
};
export type PeerInfoBase = {
    deviceId: string;
    name: string | undefined;
    deviceType: import("./generated/rpc.js").DeviceInfo["deviceType"];
    supportedFeatures: PeerSupportedFeatures;
};
export type PeerInfoConnecting = PeerInfoBase & {
    status: "connecting";
};
export type PeerInfoConnected = PeerInfoBase & {
    status: "connected";
    connectedAt: number;
    protomux: PeerProtomux;
};
export type PeerInfoDisconnected = PeerInfoBase & {
    status: "disconnected";
    disconnectedAt: number;
};
export type PeerInfoInternal = PeerInfoConnecting | PeerInfoConnected | PeerInfoDisconnected;
export type PeerInfo = PeerInfoConnected | PeerInfoDisconnected;
export type PeerState = PeerInfoInternal["status"];
export type LocalPeersEvents = {
    /**
     * Emitted whenever the connection status of peers changes. An array of peerInfo objects with a peer id and the peer connection status
     */
    peers: (peers: PeerInfo[]) => void;
    /**
     * Emitted when a new peer is connected
     */
    "peer-add": (peer: PeerInfoConnected) => void;
    /**
     * Emitted when an existing peer is disconnected
     */
    "peer-remove": (peer: PeerInfoDisconnected) => void;
    /**
     * Emitted when an invite is received
     */
    invite: (peerId: string, invite: Invite) => void;
    /**
     * Emitted when an invite acknowledgement is received
     */
    "invite-ack": (peerId: string, invite: InviteAck) => void;
    /**
     * Emitted when we receive a cancelation for an invite
     */
    "invite-cancel": (peerId: string, invite: InviteCancel) => void;
    /**
     * Emitted when we receive a cancelation acknowledgement for an invite
     */
    "invite-cancel-ack": (peerId: string, invite: InviteCancelAck) => void;
    /**
     * Emitted when an invite response is received
     */
    "invite-response": (peerId: string, inviteResponse: InviteResponse) => void;
    /**
     * Emitted when an invite response acknowledgement is received
     */
    "invite-response-ack": (peerId: string, inviteResponse: InviteResponseAck) => void;
    /**
     * Emitted when project details are received
     */
    "got-project-details": (peerId: string, details: ProjectJoinDetails) => void;
    /**
     * Emitted when project details are acknowledged as received
     */
    "got-project-details-ack": (peerId: string, details: ProjectJoinDetailsAck) => void;
    /**
     * Emitted when a MapShare request is received
     */
    "map-share": (sender: PeerInfo, details: MapShareExtension) => void;
    /**
     * Emitted when a new hypercore is replicated (by a peer) to a peer protomux instance (passed as the second parameter)
     */
    "discovery-key": (discoveryKey: Buffer, protomux: PeerProtomux) => void;
    /**
     * Emitted when we received a message we couldn't handle for some reason. Primarily useful for testing
     */
    "failed-to-handle-message": (messageType: string, errorMessage: import("./errors.js").KnownError) => void;
};
import { TypedEmitter } from 'tiny-typed-emitter';
import { MapShareExtension } from './generated/rpc.js';
import { Invite } from './generated/rpc.js';
import { InviteCancel } from './generated/rpc.js';
import { InviteResponse } from './generated/rpc.js';
import { ProjectJoinDetails } from './generated/rpc.js';
import { DeviceInfo } from './generated/rpc.js';
import type NoiseStream from '@hyperswarm/secret-stream';
import type { AuthedNoiseStream } from "./lib/noise-secret-stream-helpers.js";
import { Logger } from './logger.js';
import Protomux from 'protomux';
import type { OpenedNoiseStream } from './lib/noise-secret-stream-helpers.js';
import { InviteAck } from './generated/rpc.js';
import { InviteCancelAck } from './generated/rpc.js';
import { InviteResponseAck } from './generated/rpc.js';
import { ProjectJoinDetailsAck } from './generated/rpc.js';
import type { DeferredPromise } from 'p-defer';
//# sourceMappingURL=local-peers.d.ts.map