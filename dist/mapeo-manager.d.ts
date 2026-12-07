export const UNTRUSTED_TIMEOUT: 16000;
export const DEFAULT_FALLBACK_MAP_FILE_PATH: string;
export const DEFAULT_ONLINE_STYLE_URL: "https://demotiles.maplibre.org/style.json";
export const DEFAULT_IS_ARCHIVE_DEVICE: true;
/**
 * Symbol-gated method to force `addProject` to fail during initial sync.
 * Used exclusively in tests.
 *
 * @type {unique symbol}
 */
export const kForceAddProjectFail: unique symbol;
/**
 * @typedef {Omit<import('./local-peers.js').PeerInfo, 'protomux'>} PublicPeerInfo
 */
/**
 * @typedef {object} MapeoManagerEvents
 * @property {(peers: PublicPeerInfo[]) => void} local-peers Emitted when the list of connected peers changes (new ones added, or connection status changes)
 * @property {(mapShare: MapShare) => void} map-share Emitted when a project has recieved a map share request
 * @property {(e: Error, mapShare: MapShareExtension) => void} map-share-error - Emitted when an incoming map share fails to be recieved due to formatting issues
 * @property {(projectId: string, deviceId: string, inviteId: string, name: string) => void} invite-link-join-request Emitted when an invite over the internet link has been redeemed, accept the deviceId to add them, name is the invitee's device name
 * @property {(err: Error, deviceId: string, inviteId: string) => void} invite-link-join-request-error Emitted when an invite over the internet has failed to be redeemed
 */
/**
 * @extends {TypedEmitter<MapeoManagerEvents>}
 */
export class MapeoManager extends TypedEmitter<MapeoManagerEvents> {
    /**
     * @param {Object} opts
     * @param {Buffer} opts.rootKey 16-bytes of random data that uniquely identify the device, used to derive a 32-byte master key, which is used to derive all the keypairs used for Mapeo
     * @param {Buffer} [opts.masterKey] Previously derived 32-byte master key for `opts.rootKey`; skips the expensive derivation. See `@comapeo/crypto`
     * @param {string} opts.dbFolder Folder for sqlite Dbs. Folder must exist. Use ':memory:' to store everything in-memory
     * @param {string} opts.projectMigrationsFolder path for drizzle migrations folder for project database
     * @param {string} opts.clientMigrationsFolder path for drizzle migrations folder for client database
     * @param {string | CoreStorage} opts.coreStorage Folder for hypercore storage or a function that returns a RandomAccessStorage instance
     * @param {import('fastify').FastifyInstance} opts.fastify Fastify server instance
     * @param {String} [opts.defaultConfigPath]
     * @param {string} [opts.customMapPath] File path to a locally stored Styled Map Package (SMP).
     * @param {string} [opts.fallbackMapPath] File path to a locally stored Styled Map Package (SMP)
     * @param {string} [opts.defaultOnlineStyleUrl] URL for an online-hosted StyleJSON asset.
     * @param {boolean} [opts.defaultIsArchiveDevice] Whether the node is an archive device by default
     * @param {number} [opts.untrustedTimeout] How long to wait before disconnecting an untrusted peer
     * @param {number} [opts.__testOnlyInitialSyncTimeoutMs] Warning: Do not use! Overrides how long initial sync after joining or leaving a project may go without progress before giving up
     * @param {(url: string) => WebSocket} [opts.makeWebsocket]
     * @param {import('hyperswarm').SwarmOpts} [opts.swarm]
     */
    constructor({ rootKey, masterKey, dbFolder, projectMigrationsFolder, clientMigrationsFolder, coreStorage, fastify, swarm, defaultConfigPath, customMapPath, fallbackMapPath, defaultOnlineStyleUrl, defaultIsArchiveDevice, untrustedTimeout, __testOnlyInitialSyncTimeoutMs, makeWebsocket, }: {
        rootKey: Buffer;
        masterKey?: Buffer | undefined;
        dbFolder: string;
        projectMigrationsFolder: string;
        clientMigrationsFolder: string;
        coreStorage: string | CoreStorage;
        fastify: import("fastify").FastifyInstance;
        defaultConfigPath?: string | undefined;
        customMapPath?: string | undefined;
        fallbackMapPath?: string | undefined;
        defaultOnlineStyleUrl?: string | undefined;
        defaultIsArchiveDevice?: boolean | undefined;
        untrustedTimeout?: number | undefined;
        __testOnlyInitialSyncTimeoutMs?: number | undefined;
        makeWebsocket?: ((url: string) => WebSocket) | undefined;
        swarm?: import("hyperswarm").SwarmOpts | undefined;
    });
    get deviceId(): string;
    /**
     * @returns {import('./invite/invite-link-joiner.js').InviteLinkJoiner}
     */
    get inviteLinks(): InviteLinkJoiner;
    /**
     * Create a new project.
     *
     * @param {{ name?: string, configPath?: string, projectColor?: string, projectDescription?: string }} [options]
     * @returns {Promise<string>} Project public id
     */
    createProject({ name, configPath, projectColor, projectDescription, }?: {
        name?: string;
        configPath?: string;
        projectColor?: string;
        projectDescription?: string;
    } | undefined): Promise<string>;
    /**
     * @param {string} projectPublicId
     * @returns {Promise<MapeoProject>}
     */
    getProject(projectPublicId: string): Promise<MapeoProject>;
    /**
     * @param {{ includeLeft?: boolean }} [opts]
     * @returns {Promise<Array<ListedProject>>}
     */
    listProjects({ includeLeft }?: {
        includeLeft?: boolean;
    } | undefined): Promise<Array<ListedProject>>;
    /**
     * Add a project to this device. After adding a project the client should
     * await `project.$waitForInitialSync()` to ensure that the device has
     * downloaded their proof of project membership and the project config.
     *
     * @param {ProjectToAddDetails} projectToAddDetails
     * @param {{ waitForSync?: boolean }} [opts] Set opts.waitForSync = false to not wait for sync during addProject()
     * @returns {Promise<string>}
     */
    addProject: ({ projectKey, encryptionKeys, projectName, projectColor, projectDescription, sendStats, invitorWroteDeviceInfo, leaveOnFail, }: ProjectToAddDetails, { waitForSync }?: {
        waitForSync?: boolean;
    } | undefined) => Promise<string>;
    /**
     * @typedef {import('./schema/client.js').DeviceInfoParam['deviceType']} RPCDeviceType
     */
    /**
     * @template {import('type-fest').Exact<
     * import('./schema/client.js').DeviceInfoParam & {deviceType?: RPCDeviceType}, T>} T
     * @param {T} deviceInfo
     */
    setDeviceInfo<T extends import("type-fest").Exact<import("./schema/client.js").DeviceInfoParam & {
        deviceType?: "UNRECOGNIZED" | "device_type_unspecified" | "mobile" | "tablet" | "desktop" | "selfHostedServer";
    }, T>>(deviceInfo: T): Promise<void>;
    /**
     * @returns {(
     *   {
     *     deviceId: string;
     *     deviceType: DeviceInfoParam['deviceType'];
     *   } & Partial<DeviceInfoParam>
     * )}
     */
    getDeviceInfo(): ({
        deviceId: string;
        deviceType: DeviceInfoParam["deviceType"];
    } & Partial<DeviceInfoParam>);
    /**
     * Set whether this device is an archive device. Archive devices will download
     * all media during sync, where-as non-archive devices will not download media
     * original variants, and only download preview and thumbnail variants.
     * @param {boolean} isArchiveDevice
     * @returns {void}
     */
    setIsArchiveDevice(isArchiveDevice: boolean): void;
    /**
     * Get whether this device is an archive device. Archive devices will download
     * all media during sync, where-as non-archive devices will not download media
     * original variants, and only download preview and thumbnail variants.
     * @returns {boolean} isArchiveDevice
     */
    getIsArchiveDevice(): boolean;
    /**
     * @returns {InviteApi}
     */
    get invite(): InviteApi;
    /** @returns {Promise<{ name: string, port: number }>} */
    startLocalPeerDiscoveryServer(): Promise<{
        name: string;
        port: number;
    }>;
    stopLocalPeerDiscoveryServer(opts?: {
        force?: boolean | undefined;
        timeout?: number | undefined;
    } | undefined): Promise<void>;
    connectLocalPeer({ address, port, name }: {
        address: string;
        port: number;
        name: string;
    }): void;
    /**
     * @returns {Promise<PublicPeerInfo[]>}
     */
    listLocalPeers(): Promise<PublicPeerInfo[]>;
    /**
     * Call this when the app goes into the background.
     *
     * Will gracefully shut down sync.
     *
     * @see {@link onForegrounded}
     * @returns {void}
     */
    onBackgrounded(): void;
    /**
     * Call this when the app goes into the foreground.
     *
     * Will undo the effects of `onBackgrounded`.
     *
     * @see {@link onBackgrounded}
     * @returns {void}
     */
    onForegrounded(): void;
    /**
     * @param {string} projectPublicId
     */
    leaveProject(projectPublicId: string): Promise<void>;
    /**
     * Send a map share offer to the peer with device ID `mapShare.receiverDeviceId`
     *
     * @param {MapShareSend} mapShare
     * @param {object} [options]
     * @param {boolean} [options.__testOnlyBypassValidation=false] Warning: Do not use!
     */
    sendMapShare(mapShare: MapShareSend, { __testOnlyBypassValidation }?: {
        __testOnlyBypassValidation?: boolean | undefined;
    } | undefined): Promise<void>;
    getMapStyleJsonUrl(): Promise<string>;
    /**
     * Cleans up open resorces and closes open projects
     * @returns {Promise<void>}
     */
    close(): Promise<void>;
    /**
     * Toggle whether the next `addProject` call fails during initial sync.
     * Test-only.
     * @param {boolean} shouldFail
     * @returns {void}
     */
    [kForceAddProjectFail](shouldFail: boolean): void;
    #private;
}
export type ValidatedProjectKeys = SetNonNullable<ProjectKeys, "encryptionKeys">;
export type ProjectToAddDetails = Pick<ProjectJoinDetails, "projectKey" | "encryptionKeys"> & {
    projectName: string;
    projectColor?: string;
    projectDescription?: string;
    sendStats?: boolean;
    invitorWroteDeviceInfo?: boolean;
    leaveOnFail?: boolean;
};
export type ListedProjectSettings = Pick<ProjectSettings, "createdAt" | "updatedAt" | "name" | "projectColor" | "projectDescription" | "sendStats">;
export type ListedProject = (ListedProjectSettings & {
    status: "joined";
    projectId: string;
}) | (ProjectInfo & {
    status: "joining" | "left";
    projectId: string;
});
export type AugmentedMapShareProperties = {
    /**
     * - Bounding box of the shared map [W, S, E, N].
     */
    bounds: readonly [number, number, number, number];
    /**
     * - URLs associated with the map share.
     */
    mapShareUrls: readonly [string, ...string[]];
    /**
     * - Timestamp when the map share was received.
     */
    mapShareReceivedAt: number;
    /**
     * - The ID of the device that sent the map share.
     */
    senderDeviceId: string;
    /**
     * - The name of the device that sent the map share.
     */
    senderDeviceName?: string | undefined;
    /**
     * - The deviceId of the peer the map share was sent to
     */
    receiverDeviceId: string;
};
export type MapShare = Omit<MapShareExtension, "bounds" | "mapShareUrls" | "receiverDeviceKey"> & AugmentedMapShareProperties;
export type MapShareSend = Omit<MapShare, "mapShareReceivedAt" | "senderDeviceId" | "senderDeviceName">;
export type PublicPeerInfo = Omit<import("./local-peers.js").PeerInfo, "protomux">;
export type MapeoManagerEvents = {
    /**
     * Emitted when the list of connected peers changes (new ones added, or connection status changes)
     */
    "local-peers": (peers: PublicPeerInfo[]) => void;
    /**
     * Emitted when a project has recieved a map share request
     */
    "map-share": (mapShare: MapShare) => void;
    /**
     * - Emitted when an incoming map share fails to be recieved due to formatting issues
     */
    "map-share-error": (e: Error, mapShare: MapShareExtension) => void;
    /**
     * Emitted when an invite over the internet link has been redeemed, accept the deviceId to add them, name is the invitee's device name
     */
    "invite-link-join-request": (projectId: string, deviceId: string, inviteId: string, name: string) => void;
    /**
     * Emitted when an invite over the internet has failed to be redeemed
     */
    "invite-link-join-request-error": (err: Error, deviceId: string, inviteId: string) => void;
};
import { TypedEmitter } from 'tiny-typed-emitter';
import { InviteLinkJoiner } from './invite/invite-link-joiner.js';
import { MapeoProject } from './mapeo-project.js';
import type { DeviceInfoParam } from './schema/client.js';
import { InviteApi } from './invite/invite-api.js';
import type { CoreStorage } from './types.js';
import { WebSocket } from 'ws';
import { ProjectKeys } from './generated/keys.js';
import type { SetNonNullable } from 'type-fest';
import type { ProjectJoinDetails } from './generated/rpc.js';
import type { ProjectSettings } from '@comapeo/schema';
import type { ProjectInfo } from './schema/client.js';
import type { MapShareExtension } from './generated/rpc.js';
//# sourceMappingURL=mapeo-manager.d.ts.map