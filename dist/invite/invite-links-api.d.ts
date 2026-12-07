/** @import { BetterSQLite3Database } from 'drizzle-orm/better-sqlite3' */
/** @import { InviteOptions } from '../member-api.js' */
/**
 * @typedef {object} InviteLinkRecord
 * @property {string} inviteId Hex string invite ID (primary key)
 * @property {string} projectId Hex string of project
 * @property {Buffer} inviteIdBuffer Binary invite ID
 * @property {string} url Invite URL
 * @property {import('../roles.js').RoleIdForNewInvite} roleId
 * @property {string} [roleName]
 * @property {string} [roleDescription]
 * @property {number} createdAt Timestamp when created
 * @property {number} expiresAt Timestamp when the invite expires
 */
/**
 * @typedef {object} InviteLinkCreate
 * @property {string} projectId
 * @property {string} inviteId
 * @property {Buffer} inviteIdBuffer
 * @property {string} url
 * @property {InviteOptions} opts
 */
export const DEFAULT_INVITE_EXPIRY_MS: number;
export class InviteLinksApiForProject {
    /**
     *
     * @param {string} projectId
     * @param {InviteLinksApi} inviteLinksApi
     */
    constructor(projectId: string, inviteLinksApi: InviteLinksApi);
    /**
     * Create a new invite link record
     * @param {Omit<InviteLinkCreate, 'projectId'>} data
     * @returns {Promise<void>}
     */
    create(data: Omit<InviteLinkCreate, "projectId">): Promise<void>;
    /**
     * Get an invite link by invite ID
     * @param {string} inviteId
     * @returns {Promise<InviteLinkRecord | undefined>}
     */
    getById(inviteId: string): Promise<InviteLinkRecord | undefined>;
    /**
     * Get all invite links for the project
     * @returns {Promise<InviteLinkRecord[]>}
     */
    getAll(): Promise<InviteLinkRecord[]>;
    /**
     * Delete an invite link
     * @param {string} inviteId
     * @returns {Promise<void>}
     */
    delete(inviteId: string): Promise<void>;
    /**
     * Delete all invite links for the project
     * @returns {Promise<void>}
     */
    deleteAll(): Promise<void>;
    #private;
}
/**
 * API for CRUD operations on invite links over internet
 */
/**
 * @type {ReadyResource}
 */
export class InviteLinksApi extends ReadyResource {
    /**
     * @param {BetterSQLite3Database} db Drizzle database instance
     * @param {(shouldListen: boolean) => Promise<void>} setShouldListenOverInternet
     * @param {number} [expiryMs] milliseconds before invites expire (default: 24 hours)
     */
    constructor(db: BetterSQLite3Database, setShouldListenOverInternet: (shouldListen: boolean) => Promise<void>, expiryMs?: number | undefined);
    getSeedTime(): number;
    /**
     * Create a new invite link record
     * @param {InviteLinkCreate} data
     * @returns {Promise<void>}
     */
    create(data: InviteLinkCreate): Promise<void>;
    /**
     * Get a invite link by invite ID
     * @param {string} inviteId
     * @returns {Promise<InviteLinkRecord | undefined>}
     */
    getById(inviteId: string): Promise<InviteLinkRecord | undefined>;
    /**
     * Get all invite links
     * @returns {Promise<InviteLinkRecord[]>}
     */
    getAll(): Promise<InviteLinkRecord[]>;
    /**
     * Get all invite links
     * @param {string} projectId
     * @returns {Promise<InviteLinkRecord[]>}
     */
    getAllForProject(projectId: string): Promise<InviteLinkRecord[]>;
    /**
     * Delete a invite link
     * @param {string} inviteId
     * @returns {Promise<void>}
     */
    delete(inviteId: string): Promise<void>;
    /**
     * Delete all invite links
     * @returns {Promise<void>}
     */
    deleteAll(): Promise<void>;
    /**
     * Delete all invite links in a specific project
     * @param {string} projectId
     */
    deleteAllFrom(projectId: string): Promise<void>;
    #private;
}
export type InviteLinkRecord = {
    /**
     * Hex string invite ID (primary key)
     */
    inviteId: string;
    /**
     * Hex string of project
     */
    projectId: string;
    /**
     * Binary invite ID
     */
    inviteIdBuffer: Buffer;
    /**
     * Invite URL
     */
    url: string;
    roleId: import("../roles.js").RoleIdForNewInvite;
    roleName?: string | undefined;
    roleDescription?: string | undefined;
    /**
     * Timestamp when created
     */
    createdAt: number;
    /**
     * Timestamp when the invite expires
     */
    expiresAt: number;
};
export type InviteLinkCreate = {
    projectId: string;
    inviteId: string;
    inviteIdBuffer: Buffer;
    url: string;
    opts: InviteOptions;
};
import ReadyResource from 'ready-resource';
import type { BetterSQLite3Database } from 'drizzle-orm/better-sqlite3';
import type { InviteOptions } from '../member-api.js';
//# sourceMappingURL=invite-links-api.d.ts.map