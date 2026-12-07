export const kHandleRedeemInviteOverInternet: unique symbol;
/**
 * @import {
 *   DeviceInfo,
 *   DeviceInfoValue,
 *   ProjectSettings,
 *   ProjectSettingsValue,
 * } from '@comapeo/schema'
 */
/** @import { Invite, InviteResponse } from './generated/rpc.js' */
/** @import { DataType } from './datatype/index.js' */
/** @import { DataStore } from './datastore/index.js' */
/** @import { deviceInfoTable } from './schema/project.js' */
/** @import { projectSettingsTable } from './schema/client.js' */
/** @import { Namespace, ReplicationStream, MapeoValueMap } from './types.js' */
/** @import { InviteLinkRecord } from './invite/invite-links-api.js' */
/** @import { InviteLinksApiForProject } from './invite/invite-links-api.js' */
/** @import { InviteLinkRPC } from './invite/invite-link-rpc.js'*/
/** @typedef {DataType<DataStore<'config'>, typeof deviceInfoTable, "deviceInfo", DeviceInfo, DeviceInfoValue>} DeviceInfoDataType */
/** @typedef {DataType<DataStore<'config'>, typeof projectSettingsTable, "projectSettings", ProjectSettings, ProjectSettingsValue>} ProjectDataType */
/** @typedef {import('./datatype/index.js').ExcludeSchema<MapeoValueMap['deviceInfo'], 'coreOwnership'>} NewDeviceInfo */
/**
 * @typedef {object} MemberInfo
 * @prop {string} deviceId
 * @prop {import('./roles.js').Role} role
 * @prop {DeviceInfo['name']} [name]
 * @prop {DeviceInfo['deviceType']} [deviceType]
 * @prop {DeviceInfo['createdAt']} [joinedAt]
 * @prop {object} [selfHostedServerDetails]
 * @prop {string} selfHostedServerDetails.baseUrl
 */
/**
 * @typedef {Pick<DeviceInfo, 'name'|'deviceType'|'selfHostedServerDetails'|'createdAt'>} MemberDeviceInfo
 */
/**
 * @typedef {object} InvitePeerInfo
 * @prop {DeviceInfo['name']} name
 * @prop {DeviceInfo['deviceType']} deviceType
 */
/**
 * @typedef {Pick<InviteLinkRecord, 'url' | 'inviteId' | 'createdAt' | 'expiresAt' | 'roleId'>} InviteLink
 */
/**
 * @typedef {object} InviteOptions
 * @prop {import('./roles.js').RoleIdForNewInvite} opts.roleId
 * @prop {string} [roleName]
 * @prop {string} [roleDescription]
 * @prop {boolean} [leaveOnFail]
 * @prop {Buffer} [__testOnlyInviteId] Hard-code the invite ID. Only for tests.
 * @prop {number} [initialSyncTimeoutMs=5000]
 * @prop {InvitePeerInfo} [peerInfo]
 */
/**
 * @typedef {(
 *   typeof InviteResponse_Decision.ACCEPT |
 *   typeof InviteResponse_Decision.REJECT |
 *   typeof InviteResponse_Decision.ALREADY
 * )} InviteDecision
 */
/**
 * @typedef {Omit<MemberInfo, 'role'> & {role: import('./roles.js').Role<typeof MEMBER_ROLE_ID | typeof COORDINATOR_ROLE_ID | typeof CREATOR_ROLE_ID>}} ActiveMemberInfo
 */
/**
 * @typedef {object} MemberEvents
 */
/**
 * @extends {TypedEmitter<MemberEvents>}
 */
export class MemberApi extends TypedEmitter<object> {
    /**
     * @param {Object} opts
     * @param {string} opts.deviceId public key of this device as hex string
     * @param {() => Buffer} opts.getSwarmPublicKey
     * @param {Pick<import('./roles.js').Roles, 'getAll' | 'assignRole' | 'getRole'>} opts.roles
     * @param {import('./generated/keys.js').EncryptionKeys} opts.encryptionKeys
     * @param {Buffer} opts.projectKey
     * @param {import('./local-peers.js').LocalPeers} opts.rpc
     * @param {Pick<InviteLinksApiForProject,'create'|'delete'|'deleteAll'|'getAll'|'getById'>} opts.inviteLinks
     * @param {Pick<InviteLinkRPC, 'on'|'removeListener'|'redeemAck'|'disconnect'|'markReady'|'accept'|'deny'>} opts.inviteLinkRPC
     * @param {(url: string) => WebSocket} [opts.makeWebsocket]
     * @param {() => ReplicationStream} opts.getReplicationStream
     * @param {(deviceId: string, namespaces: ReadonlyArray<Namespace>, abortSignal: AbortSignal) => Promise<void>} opts.waitForSyncWithPeer
     * @param {() => Promise<import('./mapeo-project.js').EditableProjectSettings>} opts.getProjectSettings
     * @param {(deviceId: string) => Promise<MemberDeviceInfo>} opts.getDeviceInfo
     * @param {(deviceId: string, deviceInfo: NewDeviceInfo) => Promise<void>} opts.setDeviceInfo
     * @param {Logger} [opts.logger]
     */
    constructor({ deviceId, roles, encryptionKeys, projectKey, rpc, inviteLinks, inviteLinkRPC, makeWebsocket, getReplicationStream, waitForSyncWithPeer, getProjectSettings, getDeviceInfo, setDeviceInfo, getSwarmPublicKey, logger, }: {
        deviceId: string;
        getSwarmPublicKey: () => Buffer;
        roles: Pick<import("./roles.js").Roles, "getAll" | "assignRole" | "getRole">;
        encryptionKeys: import("./generated/keys.js").EncryptionKeys;
        projectKey: Buffer;
        rpc: import("./local-peers.js").LocalPeers;
        inviteLinks: Pick<InviteLinksApiForProject, "create" | "delete" | "deleteAll" | "getAll" | "getById">;
        inviteLinkRPC: Pick<InviteLinkRPC, "on" | "removeListener" | "redeemAck" | "disconnect" | "markReady" | "accept" | "deny">;
        makeWebsocket?: ((url: string) => WebSocket) | undefined;
        getReplicationStream: () => ReplicationStream;
        waitForSyncWithPeer: (deviceId: string, namespaces: ReadonlyArray<Namespace>, abortSignal: AbortSignal) => Promise<void>;
        getProjectSettings: () => Promise<import("./mapeo-project.js").EditableProjectSettings>;
        getDeviceInfo: (deviceId: string) => Promise<MemberDeviceInfo>;
        setDeviceInfo: (deviceId: string, deviceInfo: NewDeviceInfo) => Promise<void>;
        logger?: Logger | undefined;
    });
    close(): Promise<void>;
    /**
     * Start inviting somone over the internet. Returns a URL for the recipient to load.
     * @param {InviteOptions} opts
     */
    createInviteLink(opts: InviteOptions): Promise<string>;
    /**
     * Cancel an invite over internet attempt. Omit the specific URL to cancel all instances
     * @param {string} [inviteId]
     */
    cancelInviteLink(inviteId?: string | undefined): Promise<void>;
    /**
     * Get the list of pending invites over the internet
     * @returns {Promise<InviteLink[]>}
     */
    listInviteLinks(): Promise<InviteLink[]>;
    /**
     * Accept a specific device's attempt at redeeming an invite.
     * @param {string} inviteId
     * @param {string} deviceId
     * @returns {Promise<InviteDecision>}
     */
    acceptInviteLinkRequest(inviteId: string, deviceId: string): Promise<InviteDecision>;
    /**
     * Deny a specific device's attempt at redeeming an invite.
     * @param {string} inviteId
     * @param {string} deviceId
     * @param {DenyInviteOverInternet_DenyReason} [reason] Reason for denying the request
     * @returns {Promise<void>}
     */
    denyInviteLinkRequest(inviteId: string, deviceId: string, reason?: DenyInviteOverInternet_DenyReason | undefined): Promise<void>;
    /**
     * Send an invite. Resolves when receiving a response. Rejects if the invite
     * is canceled, or if something else goes wrong.
     *
     * @param {string} deviceId
     * @param {InviteOptions} opts
     * @returns {Promise<InviteDecision>}
     */
    invite(deviceId: string, { roleId, roleName, roleDescription, leaveOnFail, __testOnlyInviteId, initialSyncTimeoutMs, peerInfo, }: InviteOptions): Promise<InviteDecision>;
    /**
     * Attempt to cancel an outbound invite, if it exists.
     *
     * No-op if we weren't inviting this device.
     *
     * @param {string} deviceId
     * @returns {void}
     */
    requestCancelInvite(deviceId: string): void;
    /**
     * Add a server peer.
     *
     * Can reject with any of the following error codes (accessed via `err.code`):
     *
     * - `INVALID_URL`: the base URL is invalid, likely due to user error.
     * - `MISSING_DATA`: some required data is missing in order to add the server
     *   peer. For example, the project must have a name.
     * - `NETWORK_ERROR`: there was an issue connecting to the server. Is the
     *   device online? Is the server online?
     * - `SERVER_HAS_TOO_MANY_PROJECTS`: the server limits the number of projects
     *   it can have, and it's at the limit.
     * - `PROJECT_NOT_IN_SERVER_ALLOWLIST`: the server only allows specific
     *   projects to be added and ours wasn't one of them.
     * - `INVALID_SERVER_RESPONSE`: we connected to the server but it returned
     *   an unexpected response. Is the server running a compatible version of
     *   CoMapeo Cloud?
     *
     * If `err.code` is not specified, that indicates a bug in this module.
     *
     * @param {string} baseUrl
     * @param {object} [options]
     * @param {boolean} [options.dangerouslyAllowInsecureConnections] Allow insecure network connections. Should only be used in tests.
     * @returns {Promise<void>}
     */
    addServerPeer(baseUrl: string, { dangerouslyAllowInsecureConnections }?: {
        dangerouslyAllowInsecureConnections?: boolean | undefined;
    } | undefined): Promise<void>;
    /**
     * Remove a member from the project
     * @param {string} deviceId Device id of member to remove
     * @param {object} [opts]
     * @param {string} opts.reason
     */
    remove(deviceId: string, opts?: {
        reason: string;
    } | undefined): Promise<void>;
    /**
     * Remove a server peer. Only works when the peer is reachable
     *
     * @param {string} serverDeviceId
     * @param {object} [options]
     * @param {boolean} [options.dangerouslyAllowInsecureConnections] Allow insecure network connections. Should only be used in tests.
     * @returns {Promise<void>}
     */
    removeServerPeer(serverDeviceId: string, { dangerouslyAllowInsecureConnections }?: {
        dangerouslyAllowInsecureConnections?: boolean | undefined;
    } | undefined): Promise<void>;
    /**
     * @param {string} deviceId
     * @returns {Promise<MemberInfo>}
     */
    getById(deviceId: string): Promise<MemberInfo>;
    /**
     * @overload
     * @returns {Promise<Array<ActiveMemberInfo>>}
     */
    getMany(): Promise<Array<ActiveMemberInfo>>;
    /**
     * @template {boolean} [T=false]
     *
     * @overload
     * @param {Object} opts
     * @param {T} [opts.includeLeft=false]
     *
     * @returns {Promise<T extends true ? Array<MemberInfo> : Array<ActiveMemberInfo>>}
     *
     */
    getMany<T extends boolean = false>(opts: {
        includeLeft?: T | undefined;
    }): Promise<T extends true ? Array<MemberInfo> : Array<ActiveMemberInfo>>;
    /**
     * @param {string} deviceId
     * @param {import('./roles.js').RoleIdAssignableToOthers} roleId
     * @returns {Promise<void>}
     */
    assignRole(deviceId: string, roleId: import("./roles.js").RoleIdAssignableToOthers): Promise<void>;
    /**
     * Handle an incoming redeem attempt from the RPC layer.
     * @param {string} peerId
     * @param {InviteLinkRecord} invite
     */
    [kHandleRedeemInviteOverInternet](peerId: string, invite: InviteLinkRecord): Promise<string>;
    #private;
}
export type DeviceInfoDataType = DataType<DataStore<"config">, typeof deviceInfoTable, "deviceInfo", DeviceInfo, DeviceInfoValue>;
export type ProjectDataType = DataType<DataStore<"config">, typeof projectSettingsTable, "projectSettings", ProjectSettings, ProjectSettingsValue>;
export type NewDeviceInfo = import("./datatype/index.js").ExcludeSchema<MapeoValueMap["deviceInfo"], "coreOwnership">;
export type MemberInfo = {
    deviceId: string;
    role: import("./roles.js").Role;
    name?: string | undefined;
    deviceType?: "UNRECOGNIZED" | "device_type_unspecified" | "mobile" | "tablet" | "desktop" | "selfHostedServer" | undefined;
    joinedAt?: string | undefined;
    selfHostedServerDetails?: {
        baseUrl: string;
    } | undefined;
};
export type MemberDeviceInfo = Pick<DeviceInfo, "name" | "deviceType" | "selfHostedServerDetails" | "createdAt">;
export type InvitePeerInfo = {
    name: DeviceInfo["name"];
    deviceType: DeviceInfo["deviceType"];
};
export type InviteLink = Pick<InviteLinkRecord, "url" | "inviteId" | "createdAt" | "expiresAt" | "roleId">;
export type InviteOptions = {
    roleId: import("./roles.js").RoleIdForNewInvite;
    roleName?: string | undefined;
    roleDescription?: string | undefined;
    leaveOnFail?: boolean | undefined;
    /**
     * Hard-code the invite ID. Only for tests.
     */
    __testOnlyInviteId?: Buffer | undefined;
    initialSyncTimeoutMs?: number | undefined;
    peerInfo?: InvitePeerInfo | undefined;
};
export type InviteDecision = (typeof InviteResponse_Decision.ACCEPT | typeof InviteResponse_Decision.REJECT | typeof InviteResponse_Decision.ALREADY);
export type ActiveMemberInfo = Omit<MemberInfo, "role"> & {
    role: import("./roles.js").Role<typeof MEMBER_ROLE_ID | typeof COORDINATOR_ROLE_ID | typeof CREATOR_ROLE_ID>;
};
export type MemberEvents = object;
import { TypedEmitter } from 'tiny-typed-emitter';
import { DenyInviteOverInternet_DenyReason } from './generated/invite.js';
import type { InviteLinkRecord } from './invite/invite-links-api.js';
import type { InviteLinksApiForProject } from './invite/invite-links-api.js';
import type { InviteLinkRPC } from './invite/invite-link-rpc.js';
import WebSocket from 'ws';
import type { ReplicationStream } from './types.js';
import type { Namespace } from './types.js';
import { Logger } from './logger.js';
import type { DataStore } from './datastore/index.js';
import type { deviceInfoTable } from './schema/project.js';
import type { DeviceInfo } from '@comapeo/schema';
import type { DeviceInfoValue } from '@comapeo/schema';
import type { DataType } from './datatype/index.js';
import type { projectSettingsTable } from './schema/client.js';
import type { ProjectSettings } from '@comapeo/schema';
import type { ProjectSettingsValue } from '@comapeo/schema';
import type { MapeoValueMap } from './types.js';
import { InviteResponse_Decision } from './generated/rpc.js';
import { MEMBER_ROLE_ID } from './roles.js';
import { COORDINATOR_ROLE_ID } from './roles.js';
import { CREATOR_ROLE_ID } from './roles.js';
//# sourceMappingURL=member-api.d.ts.map