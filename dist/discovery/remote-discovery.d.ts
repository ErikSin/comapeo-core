/** @import {OpenedNoiseStream, AuthedNoiseStream} from '../lib/noise-secret-stream-helpers.js' */
/** @import {Keypair} from './local-discovery.js' */
/** @typedef {AuthedNoiseStream} RemoteAuthedNoiseStream */
/**
 * @typedef {Object} DiscoveryEvents
 * @property {(connection: RemoteAuthedNoiseStream) => void} connection
 * @property {(error: Error) => void} error
 */
export const kTestOnlyHandleHyperswarmConnection: unique symbol;
export const AUTH_PROTOCOL: "comapeo/auth";
export const AUTH_INITIATOR: Buffer;
export const AUTH_RESPONDER: Buffer;
/**
 * @extends {TypedEmitter<DiscoveryEvents>}
 */
export class RemoteDiscovery extends TypedEmitter<DiscoveryEvents> {
    /**
     * @param {Object} opts
     * @param {Keypair} opts.identityKeypair
     * @param {() => Keypair} opts.deriveSwarmIdentityKeypair
     * @param {Logger} [opts.logger]
     * @param {object} [opts.swarm] - Optional Hyperswarm constructor overrides (e.g. { dht })
     */
    constructor({ identityKeypair, deriveSwarmIdentityKeypair, logger, swarm: swarmOpts, }: {
        identityKeypair: Keypair;
        deriveSwarmIdentityKeypair: () => Keypair;
        logger?: Logger | undefined;
        swarm?: object | undefined;
    });
    /**
     * Start listening for incoming connections
     */
    start(): Promise<void>;
    /**
     * @param {object} [opts]
     * @param {boolean} [opts.force=false] Force-close open connections
     * @returns {Promise<void>}
     */
    stop(opts?: {
        force?: boolean | undefined;
    } | undefined): Promise<void>;
    close(): Promise<void>;
    /**
     * Disconnect from a peer by their NOISE public key
     * @param {string} publicKey
     */
    disconnectPeer(publicKey: string): Promise<void>;
    /**
     * Connect to another peer by their NOISE public key
     * @param {string} publicKey
     * @param {object} [opts]
     * @param {number} [opts.timeout]
     * @param {AbortSignal} [opts.signal]
     * @returns {Promise<RemoteAuthedNoiseStream>}
     */
    connectPeer(publicKey: string, { timeout, signal }?: {
        timeout?: number | undefined;
        signal?: AbortSignal | undefined;
    } | undefined): Promise<RemoteAuthedNoiseStream>;
    /**
     * @param {OpenedNoiseStream} socket
     */
    [kTestOnlyHandleHyperswarmConnection](socket: OpenedNoiseStream): Promise<void>;
    #private;
}
export type RemoteAuthedNoiseStream = AuthedNoiseStream;
export type DiscoveryEvents = {
    connection: (connection: RemoteAuthedNoiseStream) => void;
    error: (error: Error) => void;
};
import { TypedEmitter } from 'tiny-typed-emitter';
import type { OpenedNoiseStream } from '../lib/noise-secret-stream-helpers.js';
import type { Keypair } from './local-discovery.js';
import { Logger } from '../logger.js';
import type { AuthedNoiseStream } from '../lib/noise-secret-stream-helpers.js';
//# sourceMappingURL=remote-discovery.d.ts.map