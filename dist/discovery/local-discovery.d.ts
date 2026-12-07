export const ERR_DUPLICATE: "Duplicate connection";
/**
 * @typedef {Object} DiscoveryEvents
 * @property {(connection: AuthedNetNoiseStream) => void} connection
 */
/**
 * @extends {TypedEmitter<DiscoveryEvents>}
 */
export class LocalDiscovery extends TypedEmitter<DiscoveryEvents> {
    /**
     * @param {Object} opts
     * @param {Keypair} opts.identityKeypair
     * @param {Logger} [opts.logger]
     */
    constructor({ identityKeypair, logger }: {
        identityKeypair: Keypair;
        logger?: Logger | undefined;
    });
    /** @returns {Promise<{ name: string, port: number }>} */
    start(): Promise<{
        name: string;
        port: number;
    }>;
    /**
     * @param {object} peer
     * @param {string} peer.address
     * @param {number} peer.port
     * @param {string} peer.name
     * @returns {void}
     */
    connectPeer({ address, port, name }: {
        address: string;
        port: number;
        name: string;
    }): void;
    /**
     * Close all servers and stop multicast advertising and browsing. Will wait
     * for open sockets to close unless opts.force=true in which case open sockets
     * are force-closed after opts.timeout milliseconds
     *
     * @param {object} [opts]
     * @param {boolean} [opts.force=false] Force-close open sockets after timeout milliseconds
     * @param {number} [opts.timeout=0] Optional timeout when calling stop() with force=true
     * @returns {Promise<void>}
     */
    stop(opts?: {
        force?: boolean | undefined;
        timeout?: number | undefined;
    } | undefined): Promise<void>;
    #private;
}
export type Keypair = {
    publicKey: Buffer;
    secretKey: Buffer;
};
export type AuthedNetNoiseStream = AuthedNoiseStream & OpenedNoiseStream<net.Socket>;
export type DiscoveryEvents = {
    connection: (connection: AuthedNetNoiseStream) => void;
};
import { TypedEmitter } from 'tiny-typed-emitter';
import { Logger } from '../logger.js';
import type { AuthedNoiseStream } from '../lib/noise-secret-stream-helpers.js';
import net from 'node:net';
import type { OpenedNoiseStream } from '../lib/noise-secret-stream-helpers.js';
//# sourceMappingURL=local-discovery.d.ts.map