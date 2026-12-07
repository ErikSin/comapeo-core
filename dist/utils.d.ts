/**
 *
 * @param {Buffer|String} key
 * @returns {String}
 */
export function keyToId(key: Buffer | string): string;
/**
 * @returns {void}
 */
export function noop(): void;
/**
 * Return a function that itself returns whether a value is part of the set.
 *
 * Similar to binding `Set.prototype.has`, but (1) is shorter (2) refines the type.
 *
 * @template T
 * @param {Readonly<Set<T>>} set
 * @example
 * const mySet = new Set([1, 2, 3])
 * const isInMySet = setHas(mySet)
 *
 * console.log(isInMySet(2))
 * // => true
 */
export function setHas<T>(set: Readonly<Set<T>>): (value: unknown) => value is T;
/**
 * @template T
 * @param {undefined | T} value
 * @returns {value is T}
 */
export function isDefined<T>(value: undefined | T): value is T;
/**
 * When reading from SQLite, any optional properties are set to `null`. This
 * converts `null` back to `undefined` to match the input types (e.g. the types
 * defined in @comapeo/schema)
 * @template {{}} T
 * @param {T} obj
 * @returns {import('./types.js').NullableToOptional<T>}
 */
export function deNullify<T extends {}>(obj: T): import("./types.js").NullableToOptional<T>;
/**
 * __Mutating__
 * When reading from SQLite, any optional properties are set to `null`. This
 * converts `null` back to `undefined` to match the input types (e.g. the types
 * defined in @comapeo/schema)
 * @template {{}} T
 * @param {T} obj
 * @returns {import('./types.js').NullableToOptional<T>}
 */
export function mutatingDeNullify<T extends {}>(obj: T): import("./types.js").NullableToOptional<T>;
/**
 * @template {import('@comapeo/schema').MapeoDoc & { forks?: string[], createdBy?: string, updatedBy?: string }} T
 * @param {T} doc
 * @returns {Omit<T, 'docId' | 'versionId' | 'originalVersionId' | 'links' | 'forks' | 'createdAt' | 'updatedAt' | 'createdBy' | 'updatedBy' | 'deleted' >}
 */
export function valueOf<T extends import("@comapeo/schema").MapeoDoc & {
    forks?: string[];
    createdBy?: string;
    updatedBy?: string;
}>(doc: T): Omit<T, "docId" | "versionId" | "originalVersionId" | "links" | "forks" | "createdAt" | "updatedAt" | "createdBy" | "updatedBy" | "deleted">;
/**
 * Create an internal ID from a project key
 * @param {Buffer} projectKey
 * @returns {string}
 */
export function projectKeyToId(projectKey: Buffer): string;
/**
 * Create a public ID from a project key
 * @param {Buffer} projectKey
 * @returns {string}
 */
export function projectKeyToPublicId(projectKey: Buffer): string;
/**
 * Generate an invite ID from a project key
 * @param {Readonly<Buffer>} projectKey
 * @returns {Buffer}
 */
export function projectKeyToProjectInviteId(projectKey: Readonly<Buffer>): Buffer;
/**
 * @param {string} projectId Project internal ID
 * @returns {Buffer} 24-byte nonce (same length as sodium.crypto_aead_xchacha20poly1305_ietf_NPUBBYTES)
 */
export function projectIdToNonce(projectId: string): Buffer;
/**
 * @param {import('@comapeo/crypto').KeyManager} keyManager
 * @returns {string}
 */
export function getDeviceId(keyManager: import("@comapeo/crypto").KeyManager): string;
/**
 * Small helper to create a typed map
 *
 * @template {string} K
 * @template {any} V
 * @param {ReadonlyArray<K>} keys
 * @param {V} value
 * @returns {Record<K, V extends () => infer T ? T : V>} */
export function createMap<K extends string, V extends unknown>(keys: ReadonlyArray<K>, value: V): Record<K, V extends () => infer T ? T : V>;
/**
 * create a sha256 hash of an object using json-stable-stringify for deterministic results
 * @param {Object} obj
 * @returns {String} hash of the object
 */
export function hashObject(obj: Object): string;
/**
 * Convert attachments to BlobIds for use in the BlobStore, adapted from comapeo-mobile
 * @param {Attachment} attachment
 * @param {'original' | 'thumbnail' | 'preview'} requestedVariant
 * @returns {BlobId}
 */
export function buildBlobId(attachment: Attachment, requestedVariant: "original" | "thumbnail" | "preview"): BlobId;
/**
 * Get typed entries from an object. Use this only on objects that you are
 * certain have no extra properties - TS does not check for extra properties on
 * an object, which is why Object.entries is untyped by default.
 *
 * @template {Record<string, unknown>} T
 * @param {T} obj - The object to get entries from (must _not_ have extra properties)
 * @returns {import('type-fest').Entries<T>}
 */
export function typedEntries<T extends Record<string, unknown>>(obj: T): import("type-fest").Entries<T>;
/**
 * @template T
 * @param {Promise<T>} promise
 * @param {Parameters<typeof pTimeout<T>>[1]} opts
 * @returns {Promise<T>}
 */
export function timeoutPromise<T>(promise: Promise<T>, opts: Parameters<typeof pTimeout<T>>[1]): Promise<T>;
/**
 * Validate map share extension messages to check that all their parameters make sense
 * Does not validate device ID or device name
 *
 * @param {MapShareExtension} mapShare
 * @returns {asserts mapShare is { [K in keyof MapShareExtension]: import('./mapeo-manager.js').MapShare[K] }} - this validates the properties that MapShareExtension and MapShare have in common - bounds tuple and mapShareUrls
 */
export function validateMapShareExtension(mapShare: MapShareExtension): asserts mapShare is { [K in keyof MapShareExtension]: import("./mapeo-manager.js").MapShare[K]; };
export const MAX_BOUNDS: number[];
import type { Attachment } from "./types.js";
import type { BlobId } from "./types.js";
import pTimeout from 'p-timeout';
import type { MapShareExtension } from './generated/rpc.js';
//# sourceMappingURL=utils.d.ts.map