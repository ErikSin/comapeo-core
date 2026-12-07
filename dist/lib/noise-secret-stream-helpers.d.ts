/** @import { Duplex as NodeDuplex } from 'node:stream' */
/** @import { Duplex as StreamxDuplex } from 'streamx' */
/** @import NoiseSecretStream from '@hyperswarm/secret-stream' */
/**
 * @internal
 * @typedef {NodeDuplex | StreamxDuplex} RawStream
 */
/**
 * A noise stream that has been authenticated with a stable public key.
 * Both LocalDiscovery and RemoteDiscovery emit streams of this shape,
 * so downstream code does not need runtime type checks.
 *
 * @typedef {OpenedNoiseStream & { authenticatedPublicKey: Buffer }} AuthedNoiseStream
 */
/**
 * @template {RawStream} [T=RawStream]
 * @typedef {NoiseSecretStream<T> & { destroyed: true }} DestroyedNoiseStream
 */
/**
 * @template {RawStream} [T=RawStream]
 * @typedef {NoiseSecretStream<T> & {
 *   publicKey: Buffer,
 *   remotePublicKey: Buffer,
 *   handshake: Buffer,
 *   destroyed: false
 * }} OpenedNoiseStream
 */
/**
 * Utility to await a NoiseSecretStream to open, that returns a stream with the
 * correct types for publicKey and remotePublicKey (which can be null before
 * stream is opened)
 *
 * @template {RawStream} T
 * @param {NoiseSecretStream<T>|AuthedNoiseStream} stream
 * @returns {Promise<OpenedNoiseStream<T> | DestroyedNoiseStream<T> | AuthedNoiseStream>}
 */
export function openedNoiseSecretStream<T extends RawStream>(stream: NoiseSecretStream<T> | AuthedNoiseStream): Promise<OpenedNoiseStream<T> | DestroyedNoiseStream<T> | AuthedNoiseStream>;
/**
 * @param {AuthedNoiseStream|OpenedNoiseStream} stream
 */
export function peerIdFromNoise(stream: AuthedNoiseStream | OpenedNoiseStream): string;
export type RawStream = NodeDuplex | StreamxDuplex;
/**
 * A noise stream that has been authenticated with a stable public key.
 * Both LocalDiscovery and RemoteDiscovery emit streams of this shape,
 * so downstream code does not need runtime type checks.
 */
export type AuthedNoiseStream = OpenedNoiseStream & {
    authenticatedPublicKey: Buffer;
};
export type DestroyedNoiseStream<T extends RawStream = RawStream> = NoiseSecretStream<T> & {
    destroyed: true;
};
export type OpenedNoiseStream<T extends RawStream = RawStream> = NoiseSecretStream<T> & {
    publicKey: Buffer;
    remotePublicKey: Buffer;
    handshake: Buffer;
    destroyed: false;
};
import type NoiseSecretStream from '@hyperswarm/secret-stream';
import type { Duplex as NodeDuplex } from 'node:stream';
import type { Duplex as StreamxDuplex } from 'streamx';
import type NoiseSecretStream_1 from '@hyperswarm/secret-stream';
//# sourceMappingURL=noise-secret-stream-helpers.d.ts.map