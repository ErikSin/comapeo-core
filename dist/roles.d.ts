export const isRoleIdForNewInvite: (value: unknown) => value is "f7c150f5a3a9a855" | "012fd2d431c0bf60" | "9e6d29263cba36c9";
export const isRoleIdAssignableToOthers: (value: unknown) => value is "f7c150f5a3a9a855" | "012fd2d431c0bf60" | "9e6d29263cba36c9";
/**
 * @typedef {object} DocCapability
 * @property {boolean} readOwn - can read own data
 * @property {boolean} writeOwn - can write own data
 * @property {boolean} readOthers - can read other's data
 * @property {boolean} writeOthers - can edit or delete other's data
 */
/**
 * @template {RoleId} [T=RoleId]
 * @typedef {object} Role
 * @property {T} roleId
 * @property {string} name
 * @property {Record<import('@comapeo/schema').MapeoDoc['schemaName'], DocCapability>} docs
 * @property {RoleIdAssignableToOthers[]} roleAssignment
 * @property {Record<Namespace, 'allowed' | 'blocked'>} sync
 */
/**
 * This is currently the same as 'Coordinator' role, but defined separately
 * because the creator should always have ALL powers, but we could edit the
 * 'Coordinator' powers in the future.
 *
 * @type {Role<typeof CREATOR_ROLE_ID>}
 */
export const CREATOR_ROLE: Role<typeof CREATOR_ROLE_ID>;
/**
 * This is the role assumed for a device when no role record can be found. This
 * can happen when an invited device did not manage to sync with the device that
 * invited them, and they then try to sync with someone else. We want them to be
 * able to sync the auth and config store, because that way they may be able to
 * receive their role record, and they can get the project config so that they
 * can start collecting data.
 *
 * @type {Role<typeof NO_ROLE_ID>}
 */
export const NO_ROLE: Role<typeof NO_ROLE_ID>;
/** @type {{ [K in RoleId]: Role<K> }} */
export const ROLES: { [K in RoleId]: Role<K>; };
/**
 * @typedef {object} RolesEvents
 * @property {(docIds: Set<string>) => void} update Emitted when new role records are indexed
 */
/**
 * @extends {TypedEmitter<RolesEvents>}
 */
export class Roles extends TypedEmitter<RolesEvents> {
    static NO_ROLE: Role<"08e4251e36f6e7ed">;
    /**
     *
     * @param {object} opts
     * @param {import('./datatype/index.js').DataType<
     *   import('./datastore/index.js').DataStore<'auth'>,
     *   typeof import('./schema/project.js').roleTable,
     *   'role',
     *   import('@comapeo/schema').Role,
     *   import('@comapeo/schema').RoleValue
     * >} opts.dataType
     * @param {import('./core-ownership.js').CoreOwnership} opts.coreOwnership
     * @param {import('./core-manager/index.js').CoreManager} opts.coreManager
     * @param {Buffer} opts.projectKey
     * @param {Buffer} opts.deviceKey public key of this device
     */
    constructor({ dataType, coreOwnership, coreManager, projectKey, deviceKey }: {
        dataType: import("./datatype/index.js").DataType<import("./datastore/index.js").DataStore<"auth">, typeof import("./schema/project.js").roleTable, "role", import("@comapeo/schema").Role, import("@comapeo/schema").RoleValue>;
        coreOwnership: import("./core-ownership.js").CoreOwnership;
        coreManager: import("./core-manager/index.js").CoreManager;
        projectKey: Buffer;
        deviceKey: Buffer;
    });
    /**
     * Get the role for device `deviceId`.
     *
     * @param {string} deviceId
     * @returns {Promise<Role>}
     */
    getRole(deviceId: string): Promise<Role>;
    /**
     * Get the reason for the role of `deviceId` (if it exists).
     *
     * @param {string} deviceId
     * @returns {Promise<string | undefined>}
     */
    getRoleReason(deviceId: string): Promise<string | undefined>;
    /**
     * Get roles of all devices in the project. For your own device, if you have
     * not yet synced your own role record, the "no role" capabilties is
     * returned. The project creator will have the creator role unless a
     * different one has been assigned.
     *
     * @returns {Promise<Map<string, Role>>} Map of deviceId to Role
     */
    getAll(): Promise<Map<string, Role>>;
    /**
     * Assign a role to the specified `deviceId`. Devices without an assigned role
     * are unable to sync, except the project creator who can do anything. Only
     * the project creator can assign their own role. Will throw if the device's
     * role cannot assign the role by consulting `roleAssignment`.
     *
     * @param {string} deviceId
     * @param {RoleIdAssignableToAnyone} roleId
     * @param {object} [opts]
     * @param {string} opts.reason
     */
    assignRole(deviceId: string, roleId: RoleIdAssignableToAnyone, opts?: {
        reason: string;
    } | undefined): Promise<void>;
    #private;
}
export type ElementOf<T> = T extends Iterable<infer U> ? U : never;
export type RoleId = ElementOf<typeof ROLE_IDS>;
export type RoleIdForNewInvite = ElementOf<typeof ROLE_IDS_FOR_NEW_INVITE>;
export type RoleIdAssignableToOthers = ElementOf<typeof ROLE_IDS_ASSIGNABLE_TO_OTHERS>;
export type RoleIdAssignableToAnyone = ElementOf<typeof ROLE_IDS_ASSIGNABLE_TO_ANYONE>;
export type DocCapability = {
    /**
     * - can read own data
     */
    readOwn: boolean;
    /**
     * - can write own data
     */
    writeOwn: boolean;
    /**
     * - can read other's data
     */
    readOthers: boolean;
    /**
     * - can edit or delete other's data
     */
    writeOthers: boolean;
};
export type Role<T extends RoleId = "a12a6702b93bd7ff" | "f7c150f5a3a9a855" | "012fd2d431c0bf60" | "9e6d29263cba36c9" | "8ced989b1904606b" | "08e4251e36f6e7ed"> = {
    roleId: T;
    name: string;
    docs: Record<import("@comapeo/schema").MapeoDoc["schemaName"], DocCapability>;
    roleAssignment: RoleIdAssignableToOthers[];
    sync: Record<Namespace, "allowed" | "blocked">;
};
export type RolesEvents = {
    /**
     * Emitted when new role records are indexed
     */
    update: (docIds: Set<string>) => void;
};
import { CREATOR_ROLE_ID } from './role-ids.js';
import { COORDINATOR_ROLE_ID } from './role-ids.js';
import { MEMBER_ROLE_ID } from './role-ids.js';
import { BLOCKED_ROLE_ID } from './role-ids.js';
import { LEFT_ROLE_ID } from './role-ids.js';
import { NO_ROLE_ID } from './role-ids.js';
import { INACTIVE_MEMBER_ROLE_IDS } from './role-ids.js';
import { TypedEmitter } from 'tiny-typed-emitter';
/**
 * @typedef {T extends Iterable<infer U> ? U : never} ElementOf
 * @template T
 */
/** @typedef {ElementOf<typeof ROLE_IDS>} RoleId */
declare const ROLE_IDS: Set<"a12a6702b93bd7ff" | "f7c150f5a3a9a855" | "012fd2d431c0bf60" | "9e6d29263cba36c9" | "8ced989b1904606b" | "08e4251e36f6e7ed">;
/** @typedef {ElementOf<typeof ROLE_IDS_FOR_NEW_INVITE>} RoleIdForNewInvite */
declare const ROLE_IDS_FOR_NEW_INVITE: Set<"f7c150f5a3a9a855" | "012fd2d431c0bf60" | "9e6d29263cba36c9">;
/** @typedef {ElementOf<typeof ROLE_IDS_ASSIGNABLE_TO_OTHERS>} RoleIdAssignableToOthers */
declare const ROLE_IDS_ASSIGNABLE_TO_OTHERS: Set<"f7c150f5a3a9a855" | "012fd2d431c0bf60" | "9e6d29263cba36c9">;
/** @typedef {ElementOf<typeof ROLE_IDS_ASSIGNABLE_TO_ANYONE>} RoleIdAssignableToAnyone */
declare const ROLE_IDS_ASSIGNABLE_TO_ANYONE: Set<"f7c150f5a3a9a855" | "012fd2d431c0bf60" | "9e6d29263cba36c9" | "8ced989b1904606b">;
import type { Namespace } from './types.js';
export { CREATOR_ROLE_ID, COORDINATOR_ROLE_ID, MEMBER_ROLE_ID, BLOCKED_ROLE_ID, LEFT_ROLE_ID, NO_ROLE_ID, INACTIVE_MEMBER_ROLE_IDS };
//# sourceMappingURL=roles.d.ts.map