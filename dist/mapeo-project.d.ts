/**
 * @param {string} baseUrl
 * @param {string} projectPublicId
 * @returns {string}
 */
export function baseUrlToWS(baseUrl: string, projectPublicId: string): string;
export const kCoreManager: unique symbol;
export const kCoreOwnership: unique symbol;
export const kSetOwnDeviceInfo: unique symbol;
export const kBlobStore: unique symbol;
export const kProjectReplicate: unique symbol;
export const kDataTypes: unique symbol;
export const kProjectLeave: unique symbol;
export const kClearData: unique symbol;
export const kSetIsArchiveDevice: unique symbol;
export const kIsArchiveDevice: unique symbol;
export class MapeoProject extends ReadyResource {
    static EMPTY_PROJECT_SETTINGS: Readonly<{
        sendStats: false;
    }>;
    /**
     * @param {Object} opts
     * @param {string} opts.dbPath Path to store project sqlite db. Use `:memory:` for memory storage
     * @param {string} opts.projectMigrationsFolder path for drizzle migration folder for project
     * @param {import('@comapeo/crypto').KeyManager} opts.keyManager mapeo/crypto KeyManager instance
     * @param {Buffer} opts.projectKey 32-byte public key of the project creator core
     * @param {() => Buffer} opts.getSwarmPublicKey Get the current 32 byte public key used for hyperswarm connections
     * @param {Buffer} [opts.projectSecretKey] 32-byte secret key of the project creator core
     * @param {import('./generated/keys.js').EncryptionKeys} opts.encryptionKeys Encryption keys for each namespace
     * @param {import('drizzle-orm/better-sqlite3').BetterSQLite3Database} opts.sharedDb
     * @param {IndexWriter} opts.sharedIndexWriter
     * @param {CoreStorage} opts.coreStorage Folder to store all hypercore data
     * @param {(mediaType: 'blobs' | 'icons') => Promise<string>} opts.getMediaBaseUrl
     * @param {(url: string) => WebSocket} [opts.makeWebsocket]
     * @param {import('./local-peers.js').LocalPeers} opts.localPeers
     * @param {import('./invite/invite-links-api.js').InviteLinksApi} opts.inviteLinks
     * @param {import('./invite/invite-link-rpc.js').InviteLinkRPC} opts.inviteLinkRPC
     * @param {boolean} opts.isArchiveDevice Whether this device is an archive device
     * @param {() => import('./schema/client.js').ProjectInfo | undefined} opts.getFallbackProjectInfo
     * @param {Logger} [opts.logger]
     *
     */
    constructor({ dbPath, projectMigrationsFolder, sharedDb, sharedIndexWriter, coreStorage, keyManager, projectKey, projectSecretKey, encryptionKeys, getMediaBaseUrl, makeWebsocket, localPeers, inviteLinks, inviteLinkRPC, logger, isArchiveDevice, getFallbackProjectInfo, getSwarmPublicKey, }: {
        dbPath: string;
        projectMigrationsFolder: string;
        keyManager: import("@comapeo/crypto").KeyManager;
        projectKey: Buffer;
        getSwarmPublicKey: () => Buffer;
        projectSecretKey?: Buffer | undefined;
        encryptionKeys: import("./generated/keys.js").EncryptionKeys;
        sharedDb: import("drizzle-orm/better-sqlite3").BetterSQLite3Database;
        sharedIndexWriter: IndexWriter;
        coreStorage: CoreStorage;
        getMediaBaseUrl: (mediaType: "blobs" | "icons") => Promise<string>;
        makeWebsocket?: ((url: string) => WebSocket) | undefined;
        localPeers: import("./local-peers.js").LocalPeers;
        inviteLinks: import("./invite/invite-links-api.js").InviteLinksApi;
        inviteLinkRPC: import("./invite/invite-link-rpc.js").InviteLinkRPC;
        isArchiveDevice: boolean;
        getFallbackProjectInfo: () => import("./schema/client.js").ProjectInfo | undefined;
        logger?: Logger | undefined;
    });
    get deviceId(): string;
    get observation(): DataType<DataStore<"data", "observation" | "track" | "remoteDetectionAlert" | "todo">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
        schemaName: "observation";
        lat?: number | undefined;
        lon?: number | undefined;
        attachments: import("@comapeo/schema/dist/schema/observation.js").Attachment[];
        tags: {
            [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
        };
        metadata?: {
            manualLocation?: boolean;
            position?: import("@comapeo/schema/dist/schema/observation.js").Position;
            lastSavedPosition?: import("@comapeo/schema/dist/schema/observation.js").Position;
            positionProvider?: {
                gpsAvailable?: boolean;
                passiveAvailable?: boolean;
                locationServicesEnabled: boolean;
                networkAvailable
                /**
                 * @template T
                 * @param {T} target
                 * @returns {T}
                 */
                ? /**
                 * @template T
                 * @param {T} target
                 * @returns {T}
                 */: boolean;
            };
        } | undefined;
        presetRef?: {
            docId: string;
            versionId: string;
        } | undefined;
        docId: string;
        versionId: string;
        originalVersionId: string;
        createdAt: string;
        updatedAt: string;
        links: string[];
        deleted: boolean;
    }, {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/observation/v1.json";
        readonly title: "Observation";
        readonly description: "An observation is something that has been observed at a particular time and place. It is a subjective statement of 'I saw/heard this, here'";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `observation`";
                readonly type: "string";
                readonly const: "observation";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly lat: {
                readonly description: "latitude of the observation";
                readonly type: "number";
                readonly minimum: -90;
                readonly maximum: 90;
            };
            readonly lon: {
                readonly description: "longitude of the observation";
                readonly type: "number";
                readonly minimum: -180;
                readonly maximum: 180;
            };
            readonly attachments: {
                readonly type: "array";
                readonly description: "media or other data that are attached to this observation";
                readonly items: {
                    readonly oneOf: readonly [{
                        readonly type: "object";
                        readonly properties: {
                            readonly driveDiscoveryId: {
                                readonly type: "string";
                                readonly description: "core discovery id for the drive that the attachment belongs to";
                                readonly minLength: 1;
                            };
                            readonly name: {
                                readonly type: "string";
                                readonly description: "name of the attachment";
                                readonly minLength: 1;
                            };
                            readonly type: {
                                readonly type: "string";
                                readonly description: "string that describes the type of the attachment";
                                readonly const: "photo";
                            };
                            readonly hash: {
                                readonly type: "string";
                                readonly description: "SHA256 hash of the attachment";
                                readonly minLength: 1;
                            };
                            readonly photoExif: {
                                readonly type: "object";
                                readonly description: "EXIF data from an image. https://exiftool.org/TagNames/EXIF.html";
                                readonly properties: {
                                    readonly ApertureValue: {
                                        readonly type: "number";
                                    };
                                    readonly ExposureTime: {
                                        readonly type: "number";
                                    };
                                    readonly Flash: {
                                        readonly type: "number";
                                    };
                                    readonly FNumber: {
                                        readonly type: "number";
                                    };
                                    readonly FocalLength: {
                                        readonly type: "number";
                                    };
                                    readonly ISOSpeedRatings: {
                                        readonly type: "number";
                                    };
                                    readonly ImageLength: {
                                        readonly type: "number";
                                    };
                                    readonly ImageWidth: {
                                        readonly type: "number";
                                    };
                                    readonly Make: {
                                        readonly type: "string";
                                    };
                                    readonly Model: {
                                        readonly type: "string";
                                    };
                                    readonly Orientation: {
                                        readonly type: "number";
                                    };
                                    readonly ShutterSpeedValue: {
                                        readonly type: "number";
                                    };
                                };
                            };
                            readonly createdAt: {
                                readonly description: "RFC3339-formatted datetime of when the first version of the attachment was created";
                                readonly type: "string";
                                readonly format: "date-time";
                            };
                            readonly position: {
                                readonly description: "Position details";
                                readonly type: "object";
                                readonly required: readonly ["timestamp", "coords"];
                                readonly properties: {
                                    readonly timestamp: {
                                        readonly description: "Timestamp of when the current position was obtained";
                                        readonly type: "string";
                                        readonly format: "date-time";
                                    };
                                    readonly mocked: {
                                        readonly description: "`true` if the position was mocked";
                                        readonly type: "boolean";
                                        readonly default: false;
                                    };
                                    readonly coords: {
                                        readonly description: "Position details, should be self explanatory. Units in meters";
                                        readonly type: "object";
                                        readonly required: readonly ["latitude", "longitude"];
                                        readonly properties: {
                                            readonly latitude: {
                                                readonly type: "number";
                                            };
                                            readonly longitude: {
                                                readonly type: "number";
                                            };
                                            readonly altitude: {
                                                readonly type: "number";
                                            };
                                            readonly altitudeAccuracy: {
                                                readonly type: "number";
                                            };
                                            readonly heading: {
                                                readonly type: "number";
                                            };
                                            readonly speed: {
                                                readonly type: "number";
                                            };
                                            readonly accuracy: {
                                                readonly type: "number";
                                            };
                                        };
                                    };
                                };
                            };
                            readonly external: {
                                readonly description: "Indicates whether the associated media was created from a source outside of CoMapeo";
                                readonly type: "boolean";
                            };
                        };
                        readonly required: readonly ["driveDiscoveryId", "name", "type", "hash", "external"];
                    }, {
                        readonly type: "object";
                        readonly properties: {
                            readonly driveDiscoveryId: {
                                readonly type: "string";
                                readonly description: "core discovery id for the drive that the attachment belongs to";
                                readonly minLength: 1;
                            };
                            readonly name: {
                                readonly type: "string";
                                readonly description: "name of the attachment";
                                readonly minLength: 1;
                            };
                            readonly type: {
                                readonly type: "string";
                                readonly description: "string that describes the type of the attachment";
                                readonly "meta:enum": {
                                    readonly UNRECOGNIZED: "future attachment type";
                                };
                                readonly enum: readonly ["attachment_type_unspecified", "video", "audio", "UNRECOGNIZED"];
                            };
                            readonly hash: {
                                readonly type: "string";
                                readonly description: "SHA256 hash of the attachment";
                                readonly minLength: 1;
                            };
                            readonly createdAt: {
                                readonly description: "RFC3339-formatted datetime of when the first version of the attachment was created";
                                readonly type: "string";
                                readonly format: "date-time";
                            };
                            readonly position: {
                                readonly description: "Position details";
                                readonly type: "object";
                                readonly required: readonly ["timestamp", "coords"];
                                readonly properties: {
                                    readonly timestamp: {
                                        readonly description: "Timestamp of when the current position was obtained";
                                        readonly type: "string";
                                        readonly format: "date-time";
                                    };
                                    readonly mocked: {
                                        readonly description: "`true` if the position was mocked";
                                        readonly type: "boolean";
                                        readonly default: false;
                                    };
                                    readonly coords: {
                                        readonly description: "Position details, should be self explanatory. Units in meters";
                                        readonly type: "object";
                                        readonly required: readonly ["latitude", "longitude"];
                                        readonly properties: {
                                            readonly latitude: {
                                                readonly type: "number";
                                            };
                                            readonly longitude: {
                                                readonly type: "number";
                                            };
                                            readonly altitude: {
                                                readonly type: "number";
                                            };
                                            readonly altitudeAccuracy: {
                                                readonly type: "number";
                                            };
                                            readonly heading: {
                                                readonly type: "number";
                                            };
                                            readonly speed: {
                                                readonly type: "number";
                                            };
                                            readonly accuracy: {
                                                readonly type: "number";
                                            };
                                        };
                                    };
                                };
                            };
                            readonly external: {
                                readonly description: "Indicates whether the associated media was created from a source outside of CoMapeo";
                                readonly type: "boolean";
                            };
                        };
                        readonly required: readonly ["driveDiscoveryId", "name", "type", "hash", "external"];
                    }];
                };
            };
            readonly tags: {
                readonly type: "object";
                readonly description: "User-defined key-value pairs relevant to this observation";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
            };
            readonly metadata: {
                readonly description: "Additional metadata associated with the observation (e.g. location precision, altitude, heading)";
                readonly type: "object";
                readonly properties: {
                    readonly manualLocation: {
                        readonly description: "Whether location has been set manually";
                        readonly type: "boolean";
                        readonly default: false;
                    };
                    readonly position: {
                        readonly description: "Position details";
                        readonly type: "object";
                        readonly required: readonly ["timestamp", "coords"];
                        readonly properties: {
                            readonly timestamp: {
                                readonly description: "Timestamp of when the current position was obtained";
                                readonly type: "string";
                                readonly format: "date-time";
                            };
                            readonly mocked: {
                                readonly description: "`true` if the position was mocked";
                                readonly type: "boolean";
                                readonly default: false;
                            };
                            readonly coords: {
                                readonly description: "Position details, should be self explanatory. Units in meters";
                                readonly type: "object";
                                readonly required: readonly ["latitude", "longitude"];
                                readonly properties: {
                                    readonly latitude: {
                                        readonly type: "number";
                                    };
                                    readonly longitude: {
                                        readonly type: "number";
                                    };
                                    readonly altitude: {
                                        readonly type: "number";
                                    };
                                    readonly altitudeAccuracy: {
                                        readonly type: "number";
                                    };
                                    readonly heading: {
                                        readonly type: "number";
                                    };
                                    readonly speed: {
                                        readonly type: "number";
                                    };
                                    readonly accuracy: {
                                        readonly type: "number";
                                    };
                                };
                            };
                        };
                    };
                    readonly lastSavedPosition: {
                        readonly description: "Position details";
                        readonly type: "object";
                        readonly required: readonly ["timestamp", "coords"];
                        readonly properties: {
                            readonly timestamp: {
                                readonly description: "Timestamp of when the current position was obtained";
                                readonly type: "string";
                                readonly format: "date-time";
                            };
                            readonly mocked: {
                                readonly description: "`true` if the position was mocked";
                                readonly type: "boolean";
                                readonly default: false;
                            };
                            readonly coords: {
                                readonly description: "Position details, should be self explanatory. Units in meters";
                                readonly type: "object";
                                readonly required: readonly ["latitude", "longitude"];
                                readonly properties: {
                                    readonly latitude: {
                                        readonly type: "number";
                                    };
                                    readonly longitude: {
                                        readonly type: "number";
                                    };
                                    readonly altitude: {
                                        readonly type: "number";
                                    };
                                    readonly altitudeAccuracy: {
                                        readonly type: "number";
                                    };
                                    readonly heading: {
                                        readonly type: "number";
                                    };
                                    readonly speed: {
                                        readonly type: "number";
                                    };
                                    readonly accuracy: {
                                        readonly type: "number";
                                    };
                                };
                            };
                        };
                    };
                    readonly positionProvider: {
                        readonly description: "Details of the location providers that were available on the device when the observation was recorded";
                        readonly type: "object";
                        readonly required: readonly ["locationServicesEnabled"];
                        readonly properties: {
                            readonly gpsAvailable: {
                                readonly description: "Whether the user has enabled GPS for device location (this is not the same as whether location is turned on or off, this is a device setting whether to use just wifi and bluetooth or use GPS for location)";
                                readonly type: "boolean";
                            };
                            readonly passiveAvailable: {
                                readonly description: "Whether the device is configured to lookup location based on wifi and bluetooth networks";
                                readonly type: "boolean";
                            };
                            readonly locationServicesEnabled: {
                                readonly description: "Has the user enabled location services on the device (this is often turned off when the device is in airplane mode)";
                                readonly type: "boolean";
                            };
                            readonly networkAvailable: {
                                readonly description: "Whether the device can lookup location based on cell phone towers";
                                readonly type: "boolean";
                            };
                        };
                    };
                };
                readonly additionalProperties: false;
            };
            readonly presetRef: {
                readonly type: "object";
                readonly description: "References to the preset that this observation is related to.";
                readonly properties: {
                    readonly docId: {
                        readonly description: "hex-encoded id of the element that this observation references";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                    readonly versionId: {
                        readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["docId", "versionId"];
            };
        };
        readonly required: readonly ["schemaName", "tags", "attachments", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    }, "observation", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "observation", {
        schemaName: "observation";
        lat?: number | undefined;
        lon?: number | undefined;
        attachments: import("@comapeo/schema/dist/schema/observation.js").Attachment[];
        tags: {
            [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
        };
        metadata?: {
            manualLocation?: boolean;
            position?: import("@comapeo/schema/dist/schema/observation.js").Position;
            lastSavedPosition?: import("@comapeo/schema/dist/schema/observation.js").Position;
            positionProvider?: {
                gpsAvailable?: boolean;
                passiveAvailable?: boolean;
                locationServicesEnabled: boolean;
                networkAvailable
                /**
                 * @template T
                 * @param {T} target
                 * @returns {T}
                 */
                ? /**
                 * @template T
                 * @param {T} target
                 * @returns {T}
                 */: boolean;
            };
        } | undefined;
        presetRef?: {
            docId: string;
            versionId: string;
        } | undefined;
        docId: string;
        versionId: string;
        originalVersionId: string;
        createdAt: string;
        updatedAt: string;
        links: string[];
        deleted: boolean;
    }, {
        schemaName: "observation";
        lat?: number | undefined;
        lon?: number | undefined;
        attachments: import("@comapeo/schema/dist/schema/observation.js").Attachment[];
        tags: {
            [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
        };
        metadata?: {
            manualLocation?: boolean;
            position?: import("@comapeo/schema/dist/schema/observation.js").Position;
            lastSavedPosition?: import("@comapeo/schema/dist/schema/observation.js").Position;
            positionProvider?: {
                gpsAvailable?: boolean;
                passiveAvailable?: boolean;
                locationServicesEnabled: boolean;
                networkAvailable
                /**
                 * @template T
                 * @param {T} target
                 * @returns {T}
                 */
                ? /**
                 * @template T
                 * @param {T} target
                 * @returns {T}
                 */: boolean;
            };
        } | undefined;
        presetRef?: {
            docId: string;
            versionId: string;
        } | undefined;
    }>;
    get track(): DataType<DataStore<"data", "observation" | "track" | "remoteDetectionAlert" | "todo">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
        schemaName: "track";
        locations: [import("@comapeo/schema/dist/schema/track.js").Position, import("@comapeo/schema/dist/schema/track.js").Position, ...import("@comapeo/schema/dist/schema/track.js").Position[]];
        observationRefs: {
            docId: string;
            versionId: string;
        }[];
        tags: {
            [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
        };
        presetRef?: {
            docId: string;
            versionId: string;
        } | undefined;
        docId: string;
        versionId: string;
        originalVersionId: string;
        createdAt: string;
        updatedAt: string;
        links: string[];
        deleted: boolean;
    }, {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/track/v1.json";
        readonly title: "Track";
        readonly description: "A track is a recording of positions over time, with associated tags, similar to an observation";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `track`";
                readonly type: "string";
                readonly const: "track";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly locations: {
                readonly type: "array";
                readonly description: "Array of positions along the track";
                readonly items: {
                    readonly description: "Position details";
                    readonly type: "object";
                    readonly required: readonly ["timestamp", "mocked", "coords"];
                    readonly properties: {
                        readonly timestamp: {
                            readonly description: "Timestamp (ISO date string) of when the current position was obtained";
                            readonly type: "string";
                            readonly format: "date-time";
                        };
                        readonly mocked: {
                            readonly description: "`true` if the position was mocked";
                            readonly type: "boolean";
                            readonly default: false;
                        };
                        readonly coords: {
                            readonly description: "Position details, should be self explanatory. Units in meters";
                            readonly type: "object";
                            readonly required: readonly ["latitude", "longitude"];
                            readonly properties: {
                                readonly latitude: {
                                    readonly type: "number";
                                };
                                readonly longitude: {
                                    readonly type: "number";
                                };
                                readonly altitude: {
                                    readonly type: "number";
                                };
                                readonly heading: {
                                    readonly type: "number";
                                };
                                readonly speed: {
                                    readonly type: "number";
                                };
                                readonly accuracy: {
                                    readonly type: "number";
                                };
                            };
                        };
                    };
                };
                readonly minItems: 2;
            };
            readonly observationRefs: {
                readonly type: "array";
                readonly description: "References to any observations that this track is related to.";
                readonly items: {
                    readonly type: "object";
                    readonly properties: {
                        readonly docId: {
                            readonly description: "hex-encoded id of the element that this track references";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly versionId: {
                            readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                    };
                    readonly required: readonly ["docId", "versionId"];
                };
            };
            readonly tags: {
                readonly type: "object";
                readonly description: "User-defined key-value pairs relevant to this track";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
            };
            readonly presetRef: {
                readonly type: "object";
                readonly description: "References to the preset that this track is related to.";
                readonly properties: {
                    readonly docId: {
                        readonly description: "hex-encoded id of the element that this track references";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                    readonly versionId: {
                        readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["docId", "versionId"];
            };
        };
        readonly required: readonly ["schemaName", "locations", "tags", "observationRefs", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    }, "track", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "track", {
        schemaName: "track";
        locations: [import("@comapeo/schema/dist/schema/track.js").Position, import("@comapeo/schema/dist/schema/track.js").Position, ...import("@comapeo/schema/dist/schema/track.js").Position[]];
        observationRefs: {
            docId: string;
            versionId: string;
        }[];
        tags: {
            [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
        };
        presetRef?: {
            docId: string;
            versionId: string;
        } | undefined;
        docId: string;
        versionId: string;
        originalVersionId: string;
        createdAt: string;
        updatedAt: string;
        links: string[];
        deleted: boolean;
    }, {
        schemaName: "track";
        locations: [import("@comapeo/schema/dist/schema/track.js").Position, import("@comapeo/schema/dist/schema/track.js").Position, ...import("@comapeo/schema/dist/schema/track.js").Position[]];
        observationRefs: {
            docId: string;
            versionId: string;
        }[];
        tags: {
            [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
        };
        presetRef?: {
            docId: string;
            versionId: string;
        } | undefined;
    }>;
    get preset(): DataType<DataStore<"config", "translation" | "preset" | "field" | "projectSettings" | "deviceInfo" | "icon">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
        schemaName: "preset";
        name: string;
        geometry: ("point" | "vertex" | "line" | "area" | "relation")[];
        tags: import("@comapeo/schema/dist/schema/preset.js").Tags;
        addTags: import("@comapeo/schema/dist/schema/preset.js").Tags1;
        removeTags: import("@comapeo/schema/dist/schema/preset.js").Tags2;
        fieldRefs: {
            docId: string;
            versionId: string;
        }[];
        iconRef?: {
            docId: string;
            versionId: string;
        } | undefined;
        terms: string[];
        color?: string | undefined;
        docId: string;
        versionId: string;
        originalVersionId: string;
        createdAt: string;
        updatedAt: string;
        links: string[];
        deleted: boolean;
    }, {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/preset/v1.json";
        readonly title: "Preset";
        readonly description: "Presets define how map entities are displayed to the user. They define the icon used on the map, and the fields / questions shown to the user when they create or edit the entity on the map. The `tags` property of a preset is used to match the preset with observations, nodes, ways and relations. If multiple presets match, the one that matches the most tags is used.";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `preset`";
                readonly type: "string";
                readonly const: "preset";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly name: {
                readonly description: "Name for the feature in default language.";
                readonly type: "string";
            };
            readonly geometry: {
                readonly description: "Valid geometry types for the feature - this preset will only match features of this geometry type `\"point\", \"vertex\", \"line\", \"area\", \"relation\"`";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                    readonly enum: readonly ["point", "vertex", "line", "area", "relation"];
                };
            };
            readonly tags: {
                readonly type: "object";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
                readonly description: "The tags are used to match the preset to existing map entities. You can match based on multiple tags E.g. if you have existing points with the tags `nature:tree` and `species:oak` then you can add both these tags here in order to match only oak trees.";
            };
            readonly addTags: {
                readonly type: "object";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
                readonly description: "Tags that are added when changing to the preset (default is the same value as 'tags')";
            };
            readonly removeTags: {
                readonly type: "object";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
                readonly description: "Tags that are removed when changing to another preset (default is the same value as 'addTags' which in turn defaults to 'tags')";
            };
            readonly fieldRefs: {
                readonly type: "array";
                readonly description: "References to any fields that this preset is related to.";
                readonly items: {
                    readonly type: "object";
                    readonly properties: {
                        readonly docId: {
                            readonly description: "hex-encoded id of the element that this observation references";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly versionId: {
                            readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                    };
                    readonly required: readonly ["docId", "versionId"];
                };
            };
            readonly iconRef: {
                readonly type: "object";
                readonly description: "References to the icon that this preset is related to.";
                readonly properties: {
                    readonly docId: {
                        readonly description: "hex-encoded id of the element that this observation references";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                    readonly versionId: {
                        readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                        readonly type: "string";
                        readonly minLength: 1;
                    };
                };
                readonly required: readonly ["docId", "versionId"];
            };
            readonly terms: {
                readonly description: "Synonyms or related terms (used for search)";
                readonly type: "array";
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly color: {
                readonly description: "string representation of a color in 24 bit (#rrggbb)";
                readonly type: "string";
                readonly pattern: "^#[a-fA-F0-9]{6}$";
            };
        };
        readonly required: readonly ["name", "geometry", "tags", "addTags", "removeTags", "fieldRefs", "schemaName", "terms", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    }, "preset", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "preset", {
        schemaName: "preset";
        name: string;
        geometry: ("point" | "vertex" | "line" | "area" | "relation")[];
        tags: import("@comapeo/schema/dist/schema/preset.js").Tags;
        addTags: import("@comapeo/schema/dist/schema/preset.js").Tags1;
        removeTags: import("@comapeo/schema/dist/schema/preset.js").Tags2;
        fieldRefs: {
            docId: string;
            versionId: string;
        }[];
        iconRef?: {
            docId: string;
            versionId: string;
        } | undefined;
        terms: string[];
        color?: string | undefined;
        docId: string;
        versionId: string;
        originalVersionId: string;
        createdAt: string;
        updatedAt: string;
        links: string[];
        deleted: boolean;
    }, {
        schemaName: "preset";
        name: string;
        geometry: ("point" | "vertex" | "line" | "area" | "relation")[];
        tags: import("@comapeo/schema/dist/schema/preset.js").Tags;
        addTags: import("@comapeo/schema/dist/schema/preset.js").Tags1;
        removeTags: import("@comapeo/schema/dist/schema/preset.js").Tags2;
        fieldRefs: {
            docId: string;
            versionId: string;
        }[];
        iconRef?: {
            docId: string;
            versionId: string;
        } | undefined;
        terms: string[];
        color?: string | undefined;
    }>;
    get field(): DataType<DataStore<"config", "translation" | "preset" | "field" | "projectSettings" | "deviceInfo" | "icon">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
        schemaName: "field";
        tagKey: string;
        type: "type_unspecified" | "text" | "number" | "selectOne" | "selectMultiple" | "date" | "UNRECOGNIZED";
        label: string;
        appearance?: ("appearance_unspecified" | "singleline" | "multiline" | "UNRECOGNIZED") | undefined;
        snakeCase?: boolean | undefined;
        options?: {
            label: string;
            value: string | boolean | number | null;
        }[] | undefined;
        universal?: boolean | undefined;
        placeholder?: string | undefined;
        helperText?: string | undefined;
        docId: string;
        versionId: string;
        originalVersionId: string;
        createdAt: string;
        updatedAt: string;
        links: string[];
        deleted: boolean;
    }, {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/field/v1.json";
        readonly title: "Field";
        readonly description: "A field defines a form field that will be shown to the user when creating or editing a map entity. Presets define which fields are shown to the user for a particular map entity. The field definition defines whether the field should show as a text box, multiple choice, single-select, etc. It defines what tag-value is set when the field is entered.";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `field`";
                readonly type: "string";
                readonly const: "field";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly tagKey: {
                readonly description: "They key in a tags object that this field applies to";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly type: {
                readonly description: "Type of field - defines how the field is displayed to the user.";
                readonly type: "string";
                readonly "meta:enum": {
                    readonly type_unspecified: "for backwards compatibility, unspecified type of appearance";
                    readonly text: "Freeform text field";
                    readonly number: "Allows only numbers";
                    readonly selectOne: "Select one item from a list of pre-defined options";
                    readonly selectMultiple: "Select any number of items from a list of pre-defined options";
                    readonly date: "Allows Dates encoded as ISO strings";
                };
                readonly enum: readonly ["type_unspecified", "text", "number", "selectOne", "selectMultiple", "date", "UNRECOGNIZED"];
            };
            readonly label: {
                readonly description: "Default language label for the form field label";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly appearance: {
                readonly description: "For text fields, display as a single-line or multi-line field";
                readonly type: "string";
                readonly "meta:enum": {
                    readonly appearance_unspecified: "for backwards compatibility, unspecified type of appearance";
                    readonly singleline: "Text will be cut-off if more than one line";
                    readonly multiline: "Text will wrap to multiple lines within text field";
                };
                readonly enum: readonly ["appearance_unspecified", "singleline", "multiline", "UNRECOGNIZED"];
                readonly default: "multiline";
            };
            readonly snakeCase: {
                readonly description: "Convert field value into snake_case (replace spaces with underscores and convert to lowercase)";
                readonly type: "boolean";
                readonly default: false;
            };
            readonly options: {
                readonly description: "List of options the user can select for single- or multi-select fields";
                readonly type: "array";
                readonly items: {
                    readonly type: "object";
                    readonly properties: {
                        readonly label: {
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly value: {
                            readonly anyOf: readonly [{
                                readonly type: "string";
                            }, {
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    };
                    readonly required: readonly ["label", "value"];
                };
            };
            readonly universal: {
                readonly description: "If true, this field will appear in the Add Field list for all presets";
                readonly type: "boolean";
                readonly default: false;
            };
            readonly placeholder: {
                readonly description: "Displayed as a placeholder in an empty text or number field before the user begins typing. Use 'helperText' for important information, because the placeholder is not visible after the user has entered data.";
                readonly type: "string";
            };
            readonly helperText: {
                readonly description: "Additional context about the field, e.g. hints about how to answer the question.";
                readonly type: "string";
            };
        };
        readonly required: readonly ["tagKey", "type", "label", "schemaName", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    }, "field", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "field", {
        schemaName: "field";
        tagKey: string;
        type: "type_unspecified" | "text" | "number" | "selectOne" | "selectMultiple" | "date" | "UNRECOGNIZED";
        label: string;
        appearance?: ("appearance_unspecified" | "singleline" | "multiline" | "UNRECOGNIZED") | undefined;
        snakeCase?: boolean | undefined;
        options?: {
            label: string;
            value: string | boolean | number | null;
        }[] | undefined;
        universal?: boolean | undefined;
        placeholder?: string | undefined;
        helperText?: string | undefined;
        docId: string;
        versionId: string;
        originalVersionId: string;
        createdAt: string;
        updatedAt: string;
        links: string[];
        deleted: boolean;
    }, {
        schemaName: "field";
        tagKey: string;
        type: "type_unspecified" | "text" | "number" | "selectOne" | "selectMultiple" | "date" | "UNRECOGNIZED";
        label: string;
        appearance?: ("appearance_unspecified" | "singleline" | "multiline" | "UNRECOGNIZED") | undefined;
        snakeCase?: boolean | undefined;
        options?: {
            label: string;
            value: string | boolean | number | null;
        }[] | undefined;
        universal?: boolean | undefined;
        placeholder?: string | undefined;
        helperText?: string | undefined;
    }>;
    get remoteDetectionAlert(): DataType<DataStore<"data", "observation" | "track" | "remoteDetectionAlert" | "todo">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
        schemaName: "remoteDetectionAlert";
        detectionDateStart: string;
        detectionDateEnd: string;
        sourceId: string;
        metadata: {
            [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
        };
        geometry: import("@comapeo/schema/dist/schema/remoteDetectionAlert.js").Geometry;
        docId: string;
        versionId: string;
        originalVersionId: string;
        createdAt: string;
        updatedAt: string;
        links: string[];
        deleted: boolean;
    }, {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/remoteDetectionAlert/v1.json";
        readonly title: "RemoteDetectionAlert";
        readonly description: "A remote detection alert is a type of element in the map that relates to an alert (regarding an urgent event that happened on the territory)";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `remoteDetectionAlert`";
                readonly type: "string";
                readonly const: "remoteDetectionAlert";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly detectionDateStart: {
                readonly type: "string";
                readonly format: "date-time";
                readonly description: "Timestamp of when the detected alert started";
            };
            readonly detectionDateEnd: {
                readonly type: "string";
                readonly format: "date-time";
                readonly description: "Timestamp of when the detected alert ended";
            };
            readonly sourceId: {
                readonly type: "string";
                readonly description: "unique string identifiying this alert, different from the `docId`";
            };
            readonly metadata: {
                readonly type: "object";
                readonly description: "Additional metadata related to this alert. It is a map from a string to any element (including lists)";
                readonly properties: {};
                readonly additionalProperties: {
                    readonly anyOf: readonly [{
                        readonly type: "boolean";
                    }, {
                        readonly type: "number";
                    }, {
                        readonly type: "string";
                    }, {
                        readonly type: "null";
                    }, {
                        readonly type: "array";
                        readonly items: {
                            readonly anyOf: readonly [{
                                readonly type: "boolean";
                            }, {
                                readonly type: "number";
                            }, {
                                readonly type: "string";
                            }, {
                                readonly type: "null";
                            }];
                        };
                    }];
                };
            };
            readonly geometry: {
                readonly $schema: "http://json-schema.org/draft-07/schema#";
                readonly $id: "http://comapeo.app/schemas/shared/geometry.json";
                readonly title: "Geometry";
                readonly type: "object";
                readonly description: "A subset of the GeoJSON geometry object.";
                readonly oneOf: readonly [{
                    readonly title: "Point";
                    readonly type: "object";
                    readonly required: readonly ["type", "coordinates"];
                    readonly properties: {
                        readonly type: {
                            readonly type: "string";
                            readonly enum: readonly ["Point"];
                        };
                        readonly coordinates: {
                            readonly title: "Position";
                            readonly type: "array";
                            readonly minItems: 2;
                            readonly maxItems: 2;
                            readonly items: readonly [{
                                readonly type: "number";
                                readonly description: "longitude";
                                readonly minimum: -180;
                                readonly maximum: 180;
                            }, {
                                readonly type: "number";
                                readonly description: "latitude";
                                readonly minimum: -90;
                                readonly maximum: 90;
                            }];
                            readonly description: "@minItems 2\n@maxItems 2";
                        };
                    };
                    readonly additionalProperties: false;
                }, {
                    readonly title: "LineString";
                    readonly type: "object";
                    readonly required: readonly ["type", "coordinates"];
                    readonly properties: {
                        readonly type: {
                            readonly type: "string";
                            readonly enum: readonly ["LineString"];
                        };
                        readonly coordinates: {
                            readonly type: "array";
                            readonly items: readonly [{
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            }, {
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            }];
                            readonly minItems: 2;
                            readonly description: "@minItems 2";
                            readonly additionalItems: {
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            };
                        };
                    };
                    readonly additionalProperties: false;
                }, {
                    readonly title: "MultiLineString";
                    readonly type: "object";
                    readonly required: readonly ["type", "coordinates"];
                    readonly properties: {
                        readonly type: {
                            readonly type: "string";
                            readonly enum: readonly ["MultiLineString"];
                        };
                        readonly coordinates: {
                            readonly type: "array";
                            readonly items: readonly [{
                                readonly type: "array";
                                readonly items: readonly [{
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }];
                                readonly minItems: 2;
                                readonly description: "@minItems 2";
                                readonly additionalItems: {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                };
                            }];
                            readonly minItems: 1;
                            readonly description: "@minItems 1";
                            readonly additionalItems: {
                                readonly type: "array";
                                readonly items: readonly [{
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }];
                                readonly minItems: 2;
                                readonly description: "@minItems 2";
                                readonly additionalItems: {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                };
                            };
                        };
                    };
                    readonly additionalProperties: false;
                }, {
                    readonly title: "Polygon";
                    readonly type: "object";
                    readonly required: readonly ["type", "coordinates"];
                    readonly properties: {
                        readonly type: {
                            readonly type: "string";
                            readonly enum: readonly ["Polygon"];
                        };
                        readonly coordinates: {
                            readonly type: "array";
                            readonly items: readonly [{
                                readonly title: "LinearRing";
                                readonly type: "array";
                                readonly minItems: 4;
                                readonly items: readonly [{
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }];
                                readonly description: "@minItems 4";
                                readonly additionalItems: {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                };
                            }];
                            readonly minItems: 1;
                            readonly description: "@minItems 1";
                            readonly additionalItems: {
                                readonly title: "LinearRing";
                                readonly type: "array";
                                readonly minItems: 4;
                                readonly items: readonly [{
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }];
                                readonly description: "@minItems 4";
                                readonly additionalItems: {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                };
                            };
                        };
                    };
                    readonly additionalProperties: false;
                }, {
                    readonly title: "MultiPoint";
                    readonly type: "object";
                    readonly required: readonly ["type", "coordinates"];
                    readonly properties: {
                        readonly type: {
                            readonly type: "string";
                            readonly enum: readonly ["MultiPoint"];
                        };
                        readonly coordinates: {
                            readonly type: "array";
                            readonly items: readonly [{
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            }];
                            readonly minItems: 1;
                            readonly description: "@minItems 1";
                            readonly additionalItems: {
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            };
                        };
                    };
                    readonly additionalProperties: false;
                }, {
                    readonly title: "MultiPolygon";
                    readonly type: "object";
                    readonly required: readonly ["type", "coordinates"];
                    readonly properties: {
                        readonly type: {
                            readonly type: "string";
                            readonly enum: readonly ["MultiPolygon"];
                        };
                        readonly coordinates: {
                            readonly type: "array";
                            readonly items: readonly [{
                                readonly type: "array";
                                readonly items: readonly [{
                                    readonly title: "LinearRing";
                                    readonly type: "array";
                                    readonly minItems: 4;
                                    readonly items: readonly [{
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }];
                                    readonly description: "@minItems 4";
                                    readonly additionalItems: {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    };
                                }];
                                readonly minItems: 1;
                                readonly description: "@minItems 1";
                                readonly additionalItems: {
                                    readonly title: "LinearRing";
                                    readonly type: "array";
                                    readonly minItems: 4;
                                    readonly items: readonly [{
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }];
                                    readonly description: "@minItems 4";
                                    readonly additionalItems: {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    };
                                };
                            }];
                            readonly minItems: 1;
                            readonly description: "@minItems 1";
                            readonly additionalItems: {
                                readonly type: "array";
                                readonly items: readonly [{
                                    readonly title: "LinearRing";
                                    readonly type: "array";
                                    readonly minItems: 4;
                                    readonly items: readonly [{
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }];
                                    readonly description: "@minItems 4";
                                    readonly additionalItems: {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    };
                                }];
                                readonly minItems: 1;
                                readonly description: "@minItems 1";
                                readonly additionalItems: {
                                    readonly title: "LinearRing";
                                    readonly type: "array";
                                    readonly minItems: 4;
                                    readonly items: readonly [{
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }];
                                    readonly description: "@minItems 4";
                                    readonly additionalItems: {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    };
                                };
                            };
                        };
                    };
                    readonly additionalProperties: false;
                }];
                readonly required: readonly [];
                readonly additionalProperties: false;
                readonly $defs: {
                    readonly position: {
                        readonly title: "Position";
                        readonly type: "array";
                        readonly minItems: 2;
                        readonly maxItems: 2;
                        readonly items: readonly [{
                            readonly type: "number";
                            readonly description: "longitude";
                            readonly minimum: -180;
                            readonly maximum: 180;
                        }, {
                            readonly type: "number";
                            readonly description: "latitude";
                            readonly minimum: -90;
                            readonly maximum: 90;
                        }];
                        readonly description: "@minItems 2\n@maxItems 2";
                    };
                    readonly linearRing: {
                        readonly title: "LinearRing";
                        readonly type: "array";
                        readonly minItems: 4;
                        readonly items: readonly [{
                            readonly title: "Position";
                            readonly type: "array";
                            readonly minItems: 2;
                            readonly maxItems: 2;
                            readonly items: readonly [{
                                readonly type: "number";
                                readonly description: "longitude";
                                readonly minimum: -180;
                                readonly maximum: 180;
                            }, {
                                readonly type: "number";
                                readonly description: "latitude";
                                readonly minimum: -90;
                                readonly maximum: 90;
                            }];
                            readonly description: "@minItems 2\n@maxItems 2";
                        }, {
                            readonly title: "Position";
                            readonly type: "array";
                            readonly minItems: 2;
                            readonly maxItems: 2;
                            readonly items: readonly [{
                                readonly type: "number";
                                readonly description: "longitude";
                                readonly minimum: -180;
                                readonly maximum: 180;
                            }, {
                                readonly type: "number";
                                readonly description: "latitude";
                                readonly minimum: -90;
                                readonly maximum: 90;
                            }];
                            readonly description: "@minItems 2\n@maxItems 2";
                        }, {
                            readonly title: "Position";
                            readonly type: "array";
                            readonly minItems: 2;
                            readonly maxItems: 2;
                            readonly items: readonly [{
                                readonly type: "number";
                                readonly description: "longitude";
                                readonly minimum: -180;
                                readonly maximum: 180;
                            }, {
                                readonly type: "number";
                                readonly description: "latitude";
                                readonly minimum: -90;
                                readonly maximum: 90;
                            }];
                            readonly description: "@minItems 2\n@maxItems 2";
                        }, {
                            readonly title: "Position";
                            readonly type: "array";
                            readonly minItems: 2;
                            readonly maxItems: 2;
                            readonly items: readonly [{
                                readonly type: "number";
                                readonly description: "longitude";
                                readonly minimum: -180;
                                readonly maximum: 180;
                            }, {
                                readonly type: "number";
                                readonly description: "latitude";
                                readonly minimum: -90;
                                readonly maximum: 90;
                            }];
                            readonly description: "@minItems 2\n@maxItems 2";
                        }];
                        readonly description: "@minItems 4";
                        readonly additionalItems: {
                            readonly title: "Position";
                            readonly type: "array";
                            readonly minItems: 2;
                            readonly maxItems: 2;
                            readonly items: readonly [{
                                readonly type: "number";
                                readonly description: "longitude";
                                readonly minimum: -180;
                                readonly maximum: 180;
                            }, {
                                readonly type: "number";
                                readonly description: "latitude";
                                readonly minimum: -90;
                                readonly maximum: 90;
                            }];
                            readonly description: "@minItems 2\n@maxItems 2";
                        };
                    };
                };
            };
        };
        readonly required: readonly ["schemaName", "detectionDateStart", "detectionDateEnd", "sourceId", "metadata", "geometry", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    }, "remoteDetectionAlert", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "remoteDetectionAlert", {
        schemaName: "remoteDetectionAlert";
        detectionDateStart: string;
        detectionDateEnd: string;
        sourceId: string;
        metadata: {
            [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
        };
        geometry: import("@comapeo/schema/dist/schema/remoteDetectionAlert.js").Geometry;
        docId: string;
        versionId: string;
        originalVersionId: string;
        createdAt: string;
        updatedAt: string;
        links: string[];
        deleted: boolean;
    }, {
        schemaName: "remoteDetectionAlert";
        detectionDateStart: string;
        detectionDateEnd: string;
        sourceId: string;
        metadata: {
            [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
        };
        geometry: import("@comapeo/schema/dist/schema/remoteDetectionAlert.js").Geometry;
    }>;
    get todo(): DataType<DataStore<"data", "observation" | "track" | "remoteDetectionAlert" | "todo">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
        schemaName: "todo";
        title: string;
        done: boolean;
        notes?: string | undefined;
        dueDate?: string | undefined;
        docId: string;
        versionId: string;
        originalVersionId: string;
        createdAt: string;
        updatedAt: string;
        links: string[];
        deleted: boolean;
    }, {
        readonly $schema: "http://json-schema.org/draft-07/schema#";
        readonly $id: "http://mapeo.world/schemas/todo/v1.json";
        readonly title: "Todo";
        readonly description: "A to-do item within a project";
        readonly type: "object";
        readonly properties: {
            readonly docId: {
                readonly description: "Hex-encoded 32-byte buffer";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly versionId: {
                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly originalVersionId: {
                readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                readonly type: "string";
                readonly minLength: 1;
            };
            readonly schemaName: {
                readonly description: "Must be `todo`";
                readonly type: "string";
                readonly const: "todo";
            };
            readonly createdAt: {
                readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly updatedAt: {
                readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                readonly type: "string";
                readonly format: "date-time";
            };
            readonly links: {
                readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                readonly type: "array";
                readonly uniqueItems: true;
                readonly items: {
                    readonly type: "string";
                };
            };
            readonly deleted: {
                readonly description: "Indicates whether the document has been deleted";
                readonly type: "boolean";
            };
            readonly title: {
                readonly type: "string";
                readonly description: "The to-do item's title";
                readonly minLength: 1;
            };
            readonly done: {
                readonly type: "boolean";
                readonly description: "Whether the to-do item has been completed";
            };
            readonly notes: {
                readonly type: "string";
                readonly description: "Optional free-form notes";
            };
            readonly dueDate: {
                readonly type: "string";
                readonly format: "date-time";
                readonly description: "Optional due date";
            };
        };
        readonly required: readonly ["schemaName", "title", "done", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        readonly additionalProperties: false;
    }, "todo", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "todo", {
        schemaName: "todo";
        title: string;
        done: boolean;
        notes?: string | undefined;
        dueDate?: string | undefined;
        docId: string;
        versionId: string;
        originalVersionId: string;
        createdAt: string;
        updatedAt: string;
        links: string[];
        deleted: boolean;
    }, {
        schemaName: "todo";
        title: string;
        done: boolean;
        notes?: string | undefined;
        dueDate?: string | undefined;
    }>;
    get $blobs(): BlobApi;
    get $member(): MemberApi;
    get $sync(): SyncApi;
    get $translation(): TranslationApi;
    /**
     * @param {Partial<EditableProjectSettings>} settings
     * @returns {Promise<EditableProjectSettings>}
     */
    $setProjectSettings(settings: Partial<EditableProjectSettings>): Promise<EditableProjectSettings>;
    /**
     * @returns {Promise<EditableProjectSettings>}
     */
    $getProjectSettings(): Promise<EditableProjectSettings>;
    /**
     * @returns {Promise<boolean>}
     */
    $hasSyncedProjectSettings(): Promise<boolean>;
    /**
     * @returns {Promise<Role & {reason: string | undefined}>}
     */
    $getOwnRole(): Promise<Role & {
        reason: string | undefined;
    }>;
    /**
     * @deprecated
     * @param {string} originalVersionId The `originalVersionId` from a document.
     * @returns {Promise<string>} The device ID for this creator.
     * @throws When device ID cannot be found.
     */
    $originalVersionIdToDeviceId(originalVersionId: string): Promise<string>;
    /**
     * @returns {import('./icon-api.js').IconApi}
     */
    get $icons(): IconApi;
    /**
     * @returns {ProjectStats}
     */
    $getStats(): ProjectStats;
    /**
     * Export observations and/or tracks as a GeoJSON file
     * @param {string} exportFolder Path to save the file. The file name is auto-generated
     * @param {Object} [options={}]
     * @param {boolean} [options.observations=true] Whether observations should be exported
     * @param {boolean} [options.tracks=true] Whether all tracks and their observations should be exported
     * @param {string} [options.lang]
     * @returns {Promise<string>} The full path that the file was exported at
     */
    exportGeoJSONFile(exportFolder: string, { observations, tracks, lang }?: {
        observations?: boolean | undefined;
        tracks?: boolean | undefined;
        lang?: string | undefined;
    } | undefined): Promise<string>;
    /**
     * Export observations, tracks, and/or attachments as a zip file.
     * @param {string} exportFolder Path to save the file. The file name is auto-generated
     * @param {Object} [options={}]
     * @param {boolean} [options.observations=true] Whether observations should be exported
     * @param {boolean} [options.tracks=true] Whether all tracks and their observations should be exported
     * @param {boolean} [options.attachments=true] Whether all attachments for observations should be exported
     * @param {string} [options.lang]
     * @returns {Promise<string>} The full path that the file was exported at
     */
    exportZipFile(exportFolder: string, { observations, tracks, attachments, lang }?: {
        observations?: boolean | undefined;
        tracks?: boolean | undefined;
        attachments?: boolean | undefined;
        lang?: string | undefined;
    } | undefined): Promise<string>;
    /**
     * @deprecated
     * @param {object} opts
     * @param {string} opts.configPath
     * @returns {Promise<Error[]>}
     */
    importConfig({ configPath }: {
        configPath: string;
    }): Promise<Error[]>;
    /**
     * @param {object} opts
     * @param {string} opts.filePath
     * @returns {Promise<void>}
     */
    $importCategories({ filePath }: {
        filePath: string;
    }): Promise<void>;
    /**
     * CoreManager instance, used for tests
     */
    get [kCoreManager](): CoreManager;
    /**
     * CoreOwnership instance, used for tests
     */
    get [kCoreOwnership](): CoreOwnership;
    /**
     * DataTypes object mappings, used for tests
     */
    get [kDataTypes](): {
        observation: DataType<DataStore<"data", "observation" | "track" | "remoteDetectionAlert" | "todo">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
            schemaName: "observation";
            lat?: number | undefined;
            lon?: number | undefined;
            attachments: import("@comapeo/schema/dist/schema/observation.js").Attachment[];
            tags: {
                [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
            };
            metadata?: {
                manualLocation?: boolean;
                position?: import("@comapeo/schema/dist/schema/observation.js").Position;
                lastSavedPosition?: import("@comapeo/schema/dist/schema/observation.js").Position;
                positionProvider?: {
                    gpsAvailable?: boolean;
                    passiveAvailable?: boolean;
                    locationServicesEnabled: boolean;
                    networkAvailable
                    /**
                     * @template T
                     * @param {T} target
                     * @returns {T}
                     */
                    ? /**
                     * @template T
                     * @param {T} target
                     * @returns {T}
                     */: boolean;
                };
            } | undefined;
            presetRef?: {
                docId: string;
                versionId: string;
            } | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            readonly $schema: "http://json-schema.org/draft-07/schema#";
            readonly $id: "http://mapeo.world/schemas/observation/v1.json";
            readonly title: "Observation";
            readonly description: "An observation is something that has been observed at a particular time and place. It is a subjective statement of 'I saw/heard this, here'";
            readonly type: "object";
            readonly properties: {
                readonly docId: {
                    readonly description: "Hex-encoded 32-byte buffer";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly versionId: {
                    readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly originalVersionId: {
                    readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly schemaName: {
                    readonly description: "Must be `observation`";
                    readonly type: "string";
                    readonly const: "observation";
                };
                readonly createdAt: {
                    readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly updatedAt: {
                    readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly links: {
                    readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                    readonly type: "array";
                    readonly uniqueItems: true;
                    readonly items: {
                        readonly type: "string";
                    };
                };
                readonly deleted: {
                    readonly description: "Indicates whether the document has been deleted";
                    readonly type: "boolean";
                };
                readonly lat: {
                    readonly description: "latitude of the observation";
                    readonly type: "number";
                    readonly minimum: -90;
                    readonly maximum: 90;
                };
                readonly lon: {
                    readonly description: "longitude of the observation";
                    readonly type: "number";
                    readonly minimum: -180;
                    readonly maximum: 180;
                };
                readonly attachments: {
                    readonly type: "array";
                    readonly description: "media or other data that are attached to this observation";
                    readonly items: {
                        readonly oneOf: readonly [{
                            readonly type: "object";
                            readonly properties: {
                                readonly driveDiscoveryId: {
                                    readonly type: "string";
                                    readonly description: "core discovery id for the drive that the attachment belongs to";
                                    readonly minLength: 1;
                                };
                                readonly name: {
                                    readonly type: "string";
                                    readonly description: "name of the attachment";
                                    readonly minLength: 1;
                                };
                                readonly type: {
                                    readonly type: "string";
                                    readonly description: "string that describes the type of the attachment";
                                    readonly const: "photo";
                                };
                                readonly hash: {
                                    readonly type: "string";
                                    readonly description: "SHA256 hash of the attachment";
                                    readonly minLength: 1;
                                };
                                readonly photoExif: {
                                    readonly type: "object";
                                    readonly description: "EXIF data from an image. https://exiftool.org/TagNames/EXIF.html";
                                    readonly properties: {
                                        readonly ApertureValue: {
                                            readonly type: "number";
                                        };
                                        readonly ExposureTime: {
                                            readonly type: "number";
                                        };
                                        readonly Flash: {
                                            readonly type: "number";
                                        };
                                        readonly FNumber: {
                                            readonly type: "number";
                                        };
                                        readonly FocalLength: {
                                            readonly type: "number";
                                        };
                                        readonly ISOSpeedRatings: {
                                            readonly type: "number";
                                        };
                                        readonly ImageLength: {
                                            readonly type: "number";
                                        };
                                        readonly ImageWidth: {
                                            readonly type: "number";
                                        };
                                        readonly Make: {
                                            readonly type: "string";
                                        };
                                        readonly Model: {
                                            readonly type: "string";
                                        };
                                        readonly Orientation: {
                                            readonly type: "number";
                                        };
                                        readonly ShutterSpeedValue: {
                                            readonly type: "number";
                                        };
                                    };
                                };
                                readonly createdAt: {
                                    readonly description: "RFC3339-formatted datetime of when the first version of the attachment was created";
                                    readonly type: "string";
                                    readonly format: "date-time";
                                };
                                readonly position: {
                                    readonly description: "Position details";
                                    readonly type: "object";
                                    readonly required: readonly ["timestamp", "coords"];
                                    readonly properties: {
                                        readonly timestamp: {
                                            readonly description: "Timestamp of when the current position was obtained";
                                            readonly type: "string";
                                            readonly format: "date-time";
                                        };
                                        readonly mocked: {
                                            readonly description: "`true` if the position was mocked";
                                            readonly type: "boolean";
                                            readonly default: false;
                                        };
                                        readonly coords: {
                                            readonly description: "Position details, should be self explanatory. Units in meters";
                                            readonly type: "object";
                                            readonly required: readonly ["latitude", "longitude"];
                                            readonly properties: {
                                                readonly latitude: {
                                                    readonly type: "number";
                                                };
                                                readonly longitude: {
                                                    readonly type: "number";
                                                };
                                                readonly altitude: {
                                                    readonly type: "number";
                                                };
                                                readonly altitudeAccuracy: {
                                                    readonly type: "number";
                                                };
                                                readonly heading: {
                                                    readonly type: "number";
                                                };
                                                readonly speed: {
                                                    readonly type: "number";
                                                };
                                                readonly accuracy: {
                                                    readonly type: "number";
                                                };
                                            };
                                        };
                                    };
                                };
                                readonly external: {
                                    readonly description: "Indicates whether the associated media was created from a source outside of CoMapeo";
                                    readonly type: "boolean";
                                };
                            };
                            readonly required: readonly ["driveDiscoveryId", "name", "type", "hash", "external"];
                        }, {
                            readonly type: "object";
                            readonly properties: {
                                readonly driveDiscoveryId: {
                                    readonly type: "string";
                                    readonly description: "core discovery id for the drive that the attachment belongs to";
                                    readonly minLength: 1;
                                };
                                readonly name: {
                                    readonly type: "string";
                                    readonly description: "name of the attachment";
                                    readonly minLength: 1;
                                };
                                readonly type: {
                                    readonly type: "string";
                                    readonly description: "string that describes the type of the attachment";
                                    readonly "meta:enum": {
                                        readonly UNRECOGNIZED: "future attachment type";
                                    };
                                    readonly enum: readonly ["attachment_type_unspecified", "video", "audio", "UNRECOGNIZED"];
                                };
                                readonly hash: {
                                    readonly type: "string";
                                    readonly description: "SHA256 hash of the attachment";
                                    readonly minLength: 1;
                                };
                                readonly createdAt: {
                                    readonly description: "RFC3339-formatted datetime of when the first version of the attachment was created";
                                    readonly type: "string";
                                    readonly format: "date-time";
                                };
                                readonly position: {
                                    readonly description: "Position details";
                                    readonly type: "object";
                                    readonly required: readonly ["timestamp", "coords"];
                                    readonly properties: {
                                        readonly timestamp: {
                                            readonly description: "Timestamp of when the current position was obtained";
                                            readonly type: "string";
                                            readonly format: "date-time";
                                        };
                                        readonly mocked: {
                                            readonly description: "`true` if the position was mocked";
                                            readonly type: "boolean";
                                            readonly default: false;
                                        };
                                        readonly coords: {
                                            readonly description: "Position details, should be self explanatory. Units in meters";
                                            readonly type: "object";
                                            readonly required: readonly ["latitude", "longitude"];
                                            readonly properties: {
                                                readonly latitude: {
                                                    readonly type: "number";
                                                };
                                                readonly longitude: {
                                                    readonly type: "number";
                                                };
                                                readonly altitude: {
                                                    readonly type: "number";
                                                };
                                                readonly altitudeAccuracy: {
                                                    readonly type: "number";
                                                };
                                                readonly heading: {
                                                    readonly type: "number";
                                                };
                                                readonly speed: {
                                                    readonly type: "number";
                                                };
                                                readonly accuracy: {
                                                    readonly type: "number";
                                                };
                                            };
                                        };
                                    };
                                };
                                readonly external: {
                                    readonly description: "Indicates whether the associated media was created from a source outside of CoMapeo";
                                    readonly type: "boolean";
                                };
                            };
                            readonly required: readonly ["driveDiscoveryId", "name", "type", "hash", "external"];
                        }];
                    };
                };
                readonly tags: {
                    readonly type: "object";
                    readonly description: "User-defined key-value pairs relevant to this observation";
                    readonly properties: {};
                    readonly additionalProperties: {
                        readonly anyOf: readonly [{
                            readonly type: "boolean";
                        }, {
                            readonly type: "number";
                        }, {
                            readonly type: "string";
                        }, {
                            readonly type: "null";
                        }, {
                            readonly type: "array";
                            readonly items: {
                                readonly anyOf: readonly [{
                                    readonly type: "boolean";
                                }, {
                                    readonly type: "number";
                                }, {
                                    readonly type: "string";
                                }, {
                                    readonly type: "null";
                                }];
                            };
                        }];
                    };
                };
                readonly metadata: {
                    readonly description: "Additional metadata associated with the observation (e.g. location precision, altitude, heading)";
                    readonly type: "object";
                    readonly properties: {
                        readonly manualLocation: {
                            readonly description: "Whether location has been set manually";
                            readonly type: "boolean";
                            readonly default: false;
                        };
                        readonly position: {
                            readonly description: "Position details";
                            readonly type: "object";
                            readonly required: readonly ["timestamp", "coords"];
                            readonly properties: {
                                readonly timestamp: {
                                    readonly description: "Timestamp of when the current position was obtained";
                                    readonly type: "string";
                                    readonly format: "date-time";
                                };
                                readonly mocked: {
                                    readonly description: "`true` if the position was mocked";
                                    readonly type: "boolean";
                                    readonly default: false;
                                };
                                readonly coords: {
                                    readonly description: "Position details, should be self explanatory. Units in meters";
                                    readonly type: "object";
                                    readonly required: readonly ["latitude", "longitude"];
                                    readonly properties: {
                                        readonly latitude: {
                                            readonly type: "number";
                                        };
                                        readonly longitude: {
                                            readonly type: "number";
                                        };
                                        readonly altitude: {
                                            readonly type: "number";
                                        };
                                        readonly altitudeAccuracy: {
                                            readonly type: "number";
                                        };
                                        readonly heading: {
                                            readonly type: "number";
                                        };
                                        readonly speed: {
                                            readonly type: "number";
                                        };
                                        readonly accuracy: {
                                            readonly type: "number";
                                        };
                                    };
                                };
                            };
                        };
                        readonly lastSavedPosition: {
                            readonly description: "Position details";
                            readonly type: "object";
                            readonly required: readonly ["timestamp", "coords"];
                            readonly properties: {
                                readonly timestamp: {
                                    readonly description: "Timestamp of when the current position was obtained";
                                    readonly type: "string";
                                    readonly format: "date-time";
                                };
                                readonly mocked: {
                                    readonly description: "`true` if the position was mocked";
                                    readonly type: "boolean";
                                    readonly default: false;
                                };
                                readonly coords: {
                                    readonly description: "Position details, should be self explanatory. Units in meters";
                                    readonly type: "object";
                                    readonly required: readonly ["latitude", "longitude"];
                                    readonly properties: {
                                        readonly latitude: {
                                            readonly type: "number";
                                        };
                                        readonly longitude: {
                                            readonly type: "number";
                                        };
                                        readonly altitude: {
                                            readonly type: "number";
                                        };
                                        readonly altitudeAccuracy: {
                                            readonly type: "number";
                                        };
                                        readonly heading: {
                                            readonly type: "number";
                                        };
                                        readonly speed: {
                                            readonly type: "number";
                                        };
                                        readonly accuracy: {
                                            readonly type: "number";
                                        };
                                    };
                                };
                            };
                        };
                        readonly positionProvider: {
                            readonly description: "Details of the location providers that were available on the device when the observation was recorded";
                            readonly type: "object";
                            readonly required: readonly ["locationServicesEnabled"];
                            readonly properties: {
                                readonly gpsAvailable: {
                                    readonly description: "Whether the user has enabled GPS for device location (this is not the same as whether location is turned on or off, this is a device setting whether to use just wifi and bluetooth or use GPS for location)";
                                    readonly type: "boolean";
                                };
                                readonly passiveAvailable: {
                                    readonly description: "Whether the device is configured to lookup location based on wifi and bluetooth networks";
                                    readonly type: "boolean";
                                };
                                readonly locationServicesEnabled: {
                                    readonly description: "Has the user enabled location services on the device (this is often turned off when the device is in airplane mode)";
                                    readonly type: "boolean";
                                };
                                readonly networkAvailable: {
                                    readonly description: "Whether the device can lookup location based on cell phone towers";
                                    readonly type: "boolean";
                                };
                            };
                        };
                    };
                    readonly additionalProperties: false;
                };
                readonly presetRef: {
                    readonly type: "object";
                    readonly description: "References to the preset that this observation is related to.";
                    readonly properties: {
                        readonly docId: {
                            readonly description: "hex-encoded id of the element that this observation references";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly versionId: {
                            readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                    };
                    readonly required: readonly ["docId", "versionId"];
                };
            };
            readonly required: readonly ["schemaName", "tags", "attachments", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
            readonly additionalProperties: false;
        }, "observation", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "observation", {
            schemaName: "observation";
            lat?: number | undefined;
            lon?: number | undefined;
            attachments: import("@comapeo/schema/dist/schema/observation.js").Attachment[];
            tags: {
                [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
            };
            metadata?: {
                manualLocation?: boolean;
                position?: import("@comapeo/schema/dist/schema/observation.js").Position;
                lastSavedPosition?: import("@comapeo/schema/dist/schema/observation.js").Position;
                positionProvider?: {
                    gpsAvailable?: boolean;
                    passiveAvailable?: boolean;
                    locationServicesEnabled: boolean;
                    networkAvailable
                    /**
                     * @template T
                     * @param {T} target
                     * @returns {T}
                     */
                    ? /**
                     * @template T
                     * @param {T} target
                     * @returns {T}
                     */: boolean;
                };
            } | undefined;
            presetRef?: {
                docId: string;
                versionId: string;
            } | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            schemaName: "observation";
            lat?: number | undefined;
            lon?: number | undefined;
            attachments: import("@comapeo/schema/dist/schema/observation.js").Attachment[];
            tags: {
                [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
            };
            metadata?: {
                manualLocation?: boolean;
                position?: import("@comapeo/schema/dist/schema/observation.js").Position;
                lastSavedPosition?: import("@comapeo/schema/dist/schema/observation.js").Position;
                positionProvider?: {
                    gpsAvailable?: boolean;
                    passiveAvailable?: boolean;
                    locationServicesEnabled: boolean;
                    networkAvailable
                    /**
                     * @template T
                     * @param {T} target
                     * @returns {T}
                     */
                    ? /**
                     * @template T
                     * @param {T} target
                     * @returns {T}
                     */: boolean;
                };
            } | undefined;
            presetRef?: {
                docId: string;
                versionId: string;
            } | undefined;
        }>;
        track: DataType<DataStore<"data", "observation" | "track" | "remoteDetectionAlert" | "todo">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
            schemaName: "track";
            locations: [import("@comapeo/schema/dist/schema/track.js").Position, import("@comapeo/schema/dist/schema/track.js").Position, ...import("@comapeo/schema/dist/schema/track.js").Position[]];
            observationRefs: {
                docId: string;
                versionId: string;
            }[];
            tags: {
                [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
            };
            presetRef?: {
                docId: string;
                versionId: string;
            } | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            readonly $schema: "http://json-schema.org/draft-07/schema#";
            readonly $id: "http://mapeo.world/schemas/track/v1.json";
            readonly title: "Track";
            readonly description: "A track is a recording of positions over time, with associated tags, similar to an observation";
            readonly type: "object";
            readonly properties: {
                readonly docId: {
                    readonly description: "Hex-encoded 32-byte buffer";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly versionId: {
                    readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly originalVersionId: {
                    readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly schemaName: {
                    readonly description: "Must be `track`";
                    readonly type: "string";
                    readonly const: "track";
                };
                readonly createdAt: {
                    readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly updatedAt: {
                    readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly links: {
                    readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                    readonly type: "array";
                    readonly uniqueItems: true;
                    readonly items: {
                        readonly type: "string";
                    };
                };
                readonly deleted: {
                    readonly description: "Indicates whether the document has been deleted";
                    readonly type: "boolean";
                };
                readonly locations: {
                    readonly type: "array";
                    readonly description: "Array of positions along the track";
                    readonly items: {
                        readonly description: "Position details";
                        readonly type: "object";
                        readonly required: readonly ["timestamp", "mocked", "coords"];
                        readonly properties: {
                            readonly timestamp: {
                                readonly description: "Timestamp (ISO date string) of when the current position was obtained";
                                readonly type: "string";
                                readonly format: "date-time";
                            };
                            readonly mocked: {
                                readonly description: "`true` if the position was mocked";
                                readonly type: "boolean";
                                readonly default: false;
                            };
                            readonly coords: {
                                readonly description: "Position details, should be self explanatory. Units in meters";
                                readonly type: "object";
                                readonly required: readonly ["latitude", "longitude"];
                                readonly properties: {
                                    readonly latitude: {
                                        readonly type: "number";
                                    };
                                    readonly longitude: {
                                        readonly type: "number";
                                    };
                                    readonly altitude: {
                                        readonly type: "number";
                                    };
                                    readonly heading: {
                                        readonly type: "number";
                                    };
                                    readonly speed: {
                                        readonly type: "number";
                                    };
                                    readonly accuracy: {
                                        readonly type: "number";
                                    };
                                };
                            };
                        };
                    };
                    readonly minItems: 2;
                };
                readonly observationRefs: {
                    readonly type: "array";
                    readonly description: "References to any observations that this track is related to.";
                    readonly items: {
                        readonly type: "object";
                        readonly properties: {
                            readonly docId: {
                                readonly description: "hex-encoded id of the element that this track references";
                                readonly type: "string";
                                readonly minLength: 1;
                            };
                            readonly versionId: {
                                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                                readonly type: "string";
                                readonly minLength: 1;
                            };
                        };
                        readonly required: readonly ["docId", "versionId"];
                    };
                };
                readonly tags: {
                    readonly type: "object";
                    readonly description: "User-defined key-value pairs relevant to this track";
                    readonly properties: {};
                    readonly additionalProperties: {
                        readonly anyOf: readonly [{
                            readonly type: "boolean";
                        }, {
                            readonly type: "number";
                        }, {
                            readonly type: "string";
                        }, {
                            readonly type: "null";
                        }, {
                            readonly type: "array";
                            readonly items: {
                                readonly anyOf: readonly [{
                                    readonly type: "boolean";
                                }, {
                                    readonly type: "number";
                                }, {
                                    readonly type: "string";
                                }, {
                                    readonly type: "null";
                                }];
                            };
                        }];
                    };
                };
                readonly presetRef: {
                    readonly type: "object";
                    readonly description: "References to the preset that this track is related to.";
                    readonly properties: {
                        readonly docId: {
                            readonly description: "hex-encoded id of the element that this track references";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly versionId: {
                            readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                    };
                    readonly required: readonly ["docId", "versionId"];
                };
            };
            readonly required: readonly ["schemaName", "locations", "tags", "observationRefs", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
            readonly additionalProperties: false;
        }, "track", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "track", {
            schemaName: "track";
            locations: [import("@comapeo/schema/dist/schema/track.js").Position, import("@comapeo/schema/dist/schema/track.js").Position, ...import("@comapeo/schema/dist/schema/track.js").Position[]];
            observationRefs: {
                docId: string;
                versionId: string;
            }[];
            tags: {
                [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
            };
            presetRef?: {
                docId: string;
                versionId: string;
            } | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            schemaName: "track";
            locations: [import("@comapeo/schema/dist/schema/track.js").Position, import("@comapeo/schema/dist/schema/track.js").Position, ...import("@comapeo/schema/dist/schema/track.js").Position[]];
            observationRefs: {
                docId: string;
                versionId: string;
            }[];
            tags: {
                [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
            };
            presetRef?: {
                docId: string;
                versionId: string;
            } | undefined;
        }>;
        remoteDetectionAlert: DataType<DataStore<"data", "observation" | "track" | "remoteDetectionAlert" | "todo">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
            schemaName: "remoteDetectionAlert";
            detectionDateStart: string;
            detectionDateEnd: string;
            sourceId: string;
            metadata: {
                [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
            };
            geometry: import("@comapeo/schema/dist/schema/remoteDetectionAlert.js").Geometry;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            readonly $schema: "http://json-schema.org/draft-07/schema#";
            readonly $id: "http://mapeo.world/schemas/remoteDetectionAlert/v1.json";
            readonly title: "RemoteDetectionAlert";
            readonly description: "A remote detection alert is a type of element in the map that relates to an alert (regarding an urgent event that happened on the territory)";
            readonly type: "object";
            readonly properties: {
                readonly docId: {
                    readonly description: "Hex-encoded 32-byte buffer";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly versionId: {
                    readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly originalVersionId: {
                    readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly schemaName: {
                    readonly description: "Must be `remoteDetectionAlert`";
                    readonly type: "string";
                    readonly const: "remoteDetectionAlert";
                };
                readonly createdAt: {
                    readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly updatedAt: {
                    readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly links: {
                    readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                    readonly type: "array";
                    readonly uniqueItems: true;
                    readonly items: {
                        readonly type: "string";
                    };
                };
                readonly deleted: {
                    readonly description: "Indicates whether the document has been deleted";
                    readonly type: "boolean";
                };
                readonly detectionDateStart: {
                    readonly type: "string";
                    readonly format: "date-time";
                    readonly description: "Timestamp of when the detected alert started";
                };
                readonly detectionDateEnd: {
                    readonly type: "string";
                    readonly format: "date-time";
                    readonly description: "Timestamp of when the detected alert ended";
                };
                readonly sourceId: {
                    readonly type: "string";
                    readonly description: "unique string identifiying this alert, different from the `docId`";
                };
                readonly metadata: {
                    readonly type: "object";
                    readonly description: "Additional metadata related to this alert. It is a map from a string to any element (including lists)";
                    readonly properties: {};
                    readonly additionalProperties: {
                        readonly anyOf: readonly [{
                            readonly type: "boolean";
                        }, {
                            readonly type: "number";
                        }, {
                            readonly type: "string";
                        }, {
                            readonly type: "null";
                        }, {
                            readonly type: "array";
                            readonly items: {
                                readonly anyOf: readonly [{
                                    readonly type: "boolean";
                                }, {
                                    readonly type: "number";
                                }, {
                                    readonly type: "string";
                                }, {
                                    readonly type: "null";
                                }];
                            };
                        }];
                    };
                };
                readonly geometry: {
                    readonly $schema: "http://json-schema.org/draft-07/schema#";
                    readonly $id: "http://comapeo.app/schemas/shared/geometry.json";
                    readonly title: "Geometry";
                    readonly type: "object";
                    readonly description: "A subset of the GeoJSON geometry object.";
                    readonly oneOf: readonly [{
                        readonly title: "Point";
                        readonly type: "object";
                        readonly required: readonly ["type", "coordinates"];
                        readonly properties: {
                            readonly type: {
                                readonly type: "string";
                                readonly enum: readonly ["Point"];
                            };
                            readonly coordinates: {
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            };
                        };
                        readonly additionalProperties: false;
                    }, {
                        readonly title: "LineString";
                        readonly type: "object";
                        readonly required: readonly ["type", "coordinates"];
                        readonly properties: {
                            readonly type: {
                                readonly type: "string";
                                readonly enum: readonly ["LineString"];
                            };
                            readonly coordinates: {
                                readonly type: "array";
                                readonly items: readonly [{
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }, {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }];
                                readonly minItems: 2;
                                readonly description: "@minItems 2";
                                readonly additionalItems: {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                };
                            };
                        };
                        readonly additionalProperties: false;
                    }, {
                        readonly title: "MultiLineString";
                        readonly type: "object";
                        readonly required: readonly ["type", "coordinates"];
                        readonly properties: {
                            readonly type: {
                                readonly type: "string";
                                readonly enum: readonly ["MultiLineString"];
                            };
                            readonly coordinates: {
                                readonly type: "array";
                                readonly items: readonly [{
                                    readonly type: "array";
                                    readonly items: readonly [{
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }];
                                    readonly minItems: 2;
                                    readonly description: "@minItems 2";
                                    readonly additionalItems: {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    };
                                }];
                                readonly minItems: 1;
                                readonly description: "@minItems 1";
                                readonly additionalItems: {
                                    readonly type: "array";
                                    readonly items: readonly [{
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }];
                                    readonly minItems: 2;
                                    readonly description: "@minItems 2";
                                    readonly additionalItems: {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    };
                                };
                            };
                        };
                        readonly additionalProperties: false;
                    }, {
                        readonly title: "Polygon";
                        readonly type: "object";
                        readonly required: readonly ["type", "coordinates"];
                        readonly properties: {
                            readonly type: {
                                readonly type: "string";
                                readonly enum: readonly ["Polygon"];
                            };
                            readonly coordinates: {
                                readonly type: "array";
                                readonly items: readonly [{
                                    readonly title: "LinearRing";
                                    readonly type: "array";
                                    readonly minItems: 4;
                                    readonly items: readonly [{
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }];
                                    readonly description: "@minItems 4";
                                    readonly additionalItems: {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    };
                                }];
                                readonly minItems: 1;
                                readonly description: "@minItems 1";
                                readonly additionalItems: {
                                    readonly title: "LinearRing";
                                    readonly type: "array";
                                    readonly minItems: 4;
                                    readonly items: readonly [{
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }, {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    }];
                                    readonly description: "@minItems 4";
                                    readonly additionalItems: {
                                        readonly title: "Position";
                                        readonly type: "array";
                                        readonly minItems: 2;
                                        readonly maxItems: 2;
                                        readonly items: readonly [{
                                            readonly type: "number";
                                            readonly description: "longitude";
                                            readonly minimum: -180;
                                            readonly maximum: 180;
                                        }, {
                                            readonly type: "number";
                                            readonly description: "latitude";
                                            readonly minimum: -90;
                                            readonly maximum: 90;
                                        }];
                                        readonly description: "@minItems 2\n@maxItems 2";
                                    };
                                };
                            };
                        };
                        readonly additionalProperties: false;
                    }, {
                        readonly title: "MultiPoint";
                        readonly type: "object";
                        readonly required: readonly ["type", "coordinates"];
                        readonly properties: {
                            readonly type: {
                                readonly type: "string";
                                readonly enum: readonly ["MultiPoint"];
                            };
                            readonly coordinates: {
                                readonly type: "array";
                                readonly items: readonly [{
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                }];
                                readonly minItems: 1;
                                readonly description: "@minItems 1";
                                readonly additionalItems: {
                                    readonly title: "Position";
                                    readonly type: "array";
                                    readonly minItems: 2;
                                    readonly maxItems: 2;
                                    readonly items: readonly [{
                                        readonly type: "number";
                                        readonly description: "longitude";
                                        readonly minimum: -180;
                                        readonly maximum: 180;
                                    }, {
                                        readonly type: "number";
                                        readonly description: "latitude";
                                        readonly minimum: -90;
                                        readonly maximum: 90;
                                    }];
                                    readonly description: "@minItems 2\n@maxItems 2";
                                };
                            };
                        };
                        readonly additionalProperties: false;
                    }, {
                        readonly title: "MultiPolygon";
                        readonly type: "object";
                        readonly required: readonly ["type", "coordinates"];
                        readonly properties: {
                            readonly type: {
                                readonly type: "string";
                                readonly enum: readonly ["MultiPolygon"];
                            };
                            readonly coordinates: {
                                readonly type: "array";
                                readonly items: readonly [{
                                    readonly type: "array";
                                    readonly items: readonly [{
                                        readonly title: "LinearRing";
                                        readonly type: "array";
                                        readonly minItems: 4;
                                        readonly items: readonly [{
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }, {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }, {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }, {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }];
                                        readonly description: "@minItems 4";
                                        readonly additionalItems: {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        };
                                    }];
                                    readonly minItems: 1;
                                    readonly description: "@minItems 1";
                                    readonly additionalItems: {
                                        readonly title: "LinearRing";
                                        readonly type: "array";
                                        readonly minItems: 4;
                                        readonly items: readonly [{
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }, {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }, {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }, {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }];
                                        readonly description: "@minItems 4";
                                        readonly additionalItems: {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        };
                                    };
                                }];
                                readonly minItems: 1;
                                readonly description: "@minItems 1";
                                readonly additionalItems: {
                                    readonly type: "array";
                                    readonly items: readonly [{
                                        readonly title: "LinearRing";
                                        readonly type: "array";
                                        readonly minItems: 4;
                                        readonly items: readonly [{
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }, {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }, {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }, {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }];
                                        readonly description: "@minItems 4";
                                        readonly additionalItems: {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        };
                                    }];
                                    readonly minItems: 1;
                                    readonly description: "@minItems 1";
                                    readonly additionalItems: {
                                        readonly title: "LinearRing";
                                        readonly type: "array";
                                        readonly minItems: 4;
                                        readonly items: readonly [{
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }, {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }, {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }, {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        }];
                                        readonly description: "@minItems 4";
                                        readonly additionalItems: {
                                            readonly title: "Position";
                                            readonly type: "array";
                                            readonly minItems: 2;
                                            readonly maxItems: 2;
                                            readonly items: readonly [{
                                                readonly type: "number";
                                                readonly description: "longitude";
                                                readonly minimum: -180;
                                                readonly maximum: 180;
                                            }, {
                                                readonly type: "number";
                                                readonly description: "latitude";
                                                readonly minimum: -90;
                                                readonly maximum: 90;
                                            }];
                                            readonly description: "@minItems 2\n@maxItems 2";
                                        };
                                    };
                                };
                            };
                        };
                        readonly additionalProperties: false;
                    }];
                    readonly required: readonly [];
                    readonly additionalProperties: false;
                    readonly $defs: {
                        readonly position: {
                            readonly title: "Position";
                            readonly type: "array";
                            readonly minItems: 2;
                            readonly maxItems: 2;
                            readonly items: readonly [{
                                readonly type: "number";
                                readonly description: "longitude";
                                readonly minimum: -180;
                                readonly maximum: 180;
                            }, {
                                readonly type: "number";
                                readonly description: "latitude";
                                readonly minimum: -90;
                                readonly maximum: 90;
                            }];
                            readonly description: "@minItems 2\n@maxItems 2";
                        };
                        readonly linearRing: {
                            readonly title: "LinearRing";
                            readonly type: "array";
                            readonly minItems: 4;
                            readonly items: readonly [{
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            }, {
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            }, {
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            }, {
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            }];
                            readonly description: "@minItems 4";
                            readonly additionalItems: {
                                readonly title: "Position";
                                readonly type: "array";
                                readonly minItems: 2;
                                readonly maxItems: 2;
                                readonly items: readonly [{
                                    readonly type: "number";
                                    readonly description: "longitude";
                                    readonly minimum: -180;
                                    readonly maximum: 180;
                                }, {
                                    readonly type: "number";
                                    readonly description: "latitude";
                                    readonly minimum: -90;
                                    readonly maximum: 90;
                                }];
                                readonly description: "@minItems 2\n@maxItems 2";
                            };
                        };
                    };
                };
            };
            readonly required: readonly ["schemaName", "detectionDateStart", "detectionDateEnd", "sourceId", "metadata", "geometry", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
            readonly additionalProperties: false;
        }, "remoteDetectionAlert", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "remoteDetectionAlert", {
            schemaName: "remoteDetectionAlert";
            detectionDateStart: string;
            detectionDateEnd: string;
            sourceId: string;
            metadata: {
                [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
            };
            geometry: import("@comapeo/schema/dist/schema/remoteDetectionAlert.js").Geometry;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            schemaName: "remoteDetectionAlert";
            detectionDateStart: string;
            detectionDateEnd: string;
            sourceId: string;
            metadata: {
                [k: string]: boolean | number | string | null | (boolean | number | string | null)[];
            };
            geometry: import("@comapeo/schema/dist/schema/remoteDetectionAlert.js").Geometry;
        }>;
        todo: DataType<DataStore<"data", "observation" | "track" | "remoteDetectionAlert" | "todo">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
            schemaName: "todo";
            title: string;
            done: boolean;
            notes?: string | undefined;
            dueDate?: string | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            readonly $schema: "http://json-schema.org/draft-07/schema#";
            readonly $id: "http://mapeo.world/schemas/todo/v1.json";
            readonly title: "Todo";
            readonly description: "A to-do item within a project";
            readonly type: "object";
            readonly properties: {
                readonly docId: {
                    readonly description: "Hex-encoded 32-byte buffer";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly versionId: {
                    readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly originalVersionId: {
                    readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly schemaName: {
                    readonly description: "Must be `todo`";
                    readonly type: "string";
                    readonly const: "todo";
                };
                readonly createdAt: {
                    readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly updatedAt: {
                    readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly links: {
                    readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                    readonly type: "array";
                    readonly uniqueItems: true;
                    readonly items: {
                        readonly type: "string";
                    };
                };
                readonly deleted: {
                    readonly description: "Indicates whether the document has been deleted";
                    readonly type: "boolean";
                };
                readonly title: {
                    readonly type: "string";
                    readonly description: "The to-do item's title";
                    readonly minLength: 1;
                };
                readonly done: {
                    readonly type: "boolean";
                    readonly description: "Whether the to-do item has been completed";
                };
                readonly notes: {
                    readonly type: "string";
                    readonly description: "Optional free-form notes";
                };
                readonly dueDate: {
                    readonly type: "string";
                    readonly format: "date-time";
                    readonly description: "Optional due date";
                };
            };
            readonly required: readonly ["schemaName", "title", "done", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
            readonly additionalProperties: false;
        }, "todo", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "todo", {
            schemaName: "todo";
            title: string;
            done: boolean;
            notes?: string | undefined;
            dueDate?: string | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            schemaName: "todo";
            title: string;
            done: boolean;
            notes?: string | undefined;
            dueDate?: string | undefined;
        }>;
        preset: DataType<DataStore<"config", "translation" | "preset" | "field" | "projectSettings" | "deviceInfo" | "icon">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
            schemaName: "preset";
            name: string;
            geometry: ("point" | "vertex" | "line" | "area" | "relation")[];
            tags: import("@comapeo/schema/dist/schema/preset.js").Tags;
            addTags: import("@comapeo/schema/dist/schema/preset.js").Tags1;
            removeTags: import("@comapeo/schema/dist/schema/preset.js").Tags2;
            fieldRefs: {
                docId: string;
                versionId: string;
            }[];
            iconRef?: {
                docId: string;
                versionId: string;
            } | undefined;
            terms: string[];
            color?: string | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            readonly $schema: "http://json-schema.org/draft-07/schema#";
            readonly $id: "http://mapeo.world/schemas/preset/v1.json";
            readonly title: "Preset";
            readonly description: "Presets define how map entities are displayed to the user. They define the icon used on the map, and the fields / questions shown to the user when they create or edit the entity on the map. The `tags` property of a preset is used to match the preset with observations, nodes, ways and relations. If multiple presets match, the one that matches the most tags is used.";
            readonly type: "object";
            readonly properties: {
                readonly docId: {
                    readonly description: "Hex-encoded 32-byte buffer";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly versionId: {
                    readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly originalVersionId: {
                    readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly schemaName: {
                    readonly description: "Must be `preset`";
                    readonly type: "string";
                    readonly const: "preset";
                };
                readonly createdAt: {
                    readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly updatedAt: {
                    readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly links: {
                    readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                    readonly type: "array";
                    readonly uniqueItems: true;
                    readonly items: {
                        readonly type: "string";
                    };
                };
                readonly deleted: {
                    readonly description: "Indicates whether the document has been deleted";
                    readonly type: "boolean";
                };
                readonly name: {
                    readonly description: "Name for the feature in default language.";
                    readonly type: "string";
                };
                readonly geometry: {
                    readonly description: "Valid geometry types for the feature - this preset will only match features of this geometry type `\"point\", \"vertex\", \"line\", \"area\", \"relation\"`";
                    readonly type: "array";
                    readonly uniqueItems: true;
                    readonly items: {
                        readonly type: "string";
                        readonly enum: readonly ["point", "vertex", "line", "area", "relation"];
                    };
                };
                readonly tags: {
                    readonly type: "object";
                    readonly properties: {};
                    readonly additionalProperties: {
                        readonly anyOf: readonly [{
                            readonly type: "boolean";
                        }, {
                            readonly type: "number";
                        }, {
                            readonly type: "string";
                        }, {
                            readonly type: "null";
                        }, {
                            readonly type: "array";
                            readonly items: {
                                readonly anyOf: readonly [{
                                    readonly type: "boolean";
                                }, {
                                    readonly type: "number";
                                }, {
                                    readonly type: "string";
                                }, {
                                    readonly type: "null";
                                }];
                            };
                        }];
                    };
                    readonly description: "The tags are used to match the preset to existing map entities. You can match based on multiple tags E.g. if you have existing points with the tags `nature:tree` and `species:oak` then you can add both these tags here in order to match only oak trees.";
                };
                readonly addTags: {
                    readonly type: "object";
                    readonly properties: {};
                    readonly additionalProperties: {
                        readonly anyOf: readonly [{
                            readonly type: "boolean";
                        }, {
                            readonly type: "number";
                        }, {
                            readonly type: "string";
                        }, {
                            readonly type: "null";
                        }, {
                            readonly type: "array";
                            readonly items: {
                                readonly anyOf: readonly [{
                                    readonly type: "boolean";
                                }, {
                                    readonly type: "number";
                                }, {
                                    readonly type: "string";
                                }, {
                                    readonly type: "null";
                                }];
                            };
                        }];
                    };
                    readonly description: "Tags that are added when changing to the preset (default is the same value as 'tags')";
                };
                readonly removeTags: {
                    readonly type: "object";
                    readonly properties: {};
                    readonly additionalProperties: {
                        readonly anyOf: readonly [{
                            readonly type: "boolean";
                        }, {
                            readonly type: "number";
                        }, {
                            readonly type: "string";
                        }, {
                            readonly type: "null";
                        }, {
                            readonly type: "array";
                            readonly items: {
                                readonly anyOf: readonly [{
                                    readonly type: "boolean";
                                }, {
                                    readonly type: "number";
                                }, {
                                    readonly type: "string";
                                }, {
                                    readonly type: "null";
                                }];
                            };
                        }];
                    };
                    readonly description: "Tags that are removed when changing to another preset (default is the same value as 'addTags' which in turn defaults to 'tags')";
                };
                readonly fieldRefs: {
                    readonly type: "array";
                    readonly description: "References to any fields that this preset is related to.";
                    readonly items: {
                        readonly type: "object";
                        readonly properties: {
                            readonly docId: {
                                readonly description: "hex-encoded id of the element that this observation references";
                                readonly type: "string";
                                readonly minLength: 1;
                            };
                            readonly versionId: {
                                readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                                readonly type: "string";
                                readonly minLength: 1;
                            };
                        };
                        readonly required: readonly ["docId", "versionId"];
                    };
                };
                readonly iconRef: {
                    readonly type: "object";
                    readonly description: "References to the icon that this preset is related to.";
                    readonly properties: {
                        readonly docId: {
                            readonly description: "hex-encoded id of the element that this observation references";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly versionId: {
                            readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                    };
                    readonly required: readonly ["docId", "versionId"];
                };
                readonly terms: {
                    readonly description: "Synonyms or related terms (used for search)";
                    readonly type: "array";
                    readonly items: {
                        readonly type: "string";
                    };
                };
                readonly color: {
                    readonly description: "string representation of a color in 24 bit (#rrggbb)";
                    readonly type: "string";
                    readonly pattern: "^#[a-fA-F0-9]{6}$";
                };
            };
            readonly required: readonly ["name", "geometry", "tags", "addTags", "removeTags", "fieldRefs", "schemaName", "terms", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
            readonly additionalProperties: false;
        }, "preset", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "preset", {
            schemaName: "preset";
            name: string;
            geometry: ("point" | "vertex" | "line" | "area" | "relation")[];
            tags: import("@comapeo/schema/dist/schema/preset.js").Tags;
            addTags: import("@comapeo/schema/dist/schema/preset.js").Tags1;
            removeTags: import("@comapeo/schema/dist/schema/preset.js").Tags2;
            fieldRefs: {
                docId: string;
                versionId: string;
            }[];
            iconRef?: {
                docId: string;
                versionId: string;
            } | undefined;
            terms: string[];
            color?: string | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            schemaName: "preset";
            name: string;
            geometry: ("point" | "vertex" | "line" | "area" | "relation")[];
            tags: import("@comapeo/schema/dist/schema/preset.js").Tags;
            addTags: import("@comapeo/schema/dist/schema/preset.js").Tags1;
            removeTags: import("@comapeo/schema/dist/schema/preset.js").Tags2;
            fieldRefs: {
                docId: string;
                versionId: string;
            }[];
            iconRef?: {
                docId: string;
                versionId: string;
            } | undefined;
            terms: string[];
            color?: string | undefined;
        }>;
        field: DataType<DataStore<"config", "translation" | "preset" | "field" | "projectSettings" | "deviceInfo" | "icon">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
            schemaName: "field";
            tagKey: string;
            type: "type_unspecified" | "text" | "number" | "selectOne" | "selectMultiple" | "date" | "UNRECOGNIZED";
            label: string;
            appearance?: ("appearance_unspecified" | "singleline" | "multiline" | "UNRECOGNIZED") | undefined;
            snakeCase?: boolean | undefined;
            options?: {
                label: string;
                value: string | boolean | number | null;
            }[] | undefined;
            universal?: boolean | undefined;
            placeholder?: string | undefined;
            helperText?: string | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            readonly $schema: "http://json-schema.org/draft-07/schema#";
            readonly $id: "http://mapeo.world/schemas/field/v1.json";
            readonly title: "Field";
            readonly description: "A field defines a form field that will be shown to the user when creating or editing a map entity. Presets define which fields are shown to the user for a particular map entity. The field definition defines whether the field should show as a text box, multiple choice, single-select, etc. It defines what tag-value is set when the field is entered.";
            readonly type: "object";
            readonly properties: {
                readonly docId: {
                    readonly description: "Hex-encoded 32-byte buffer";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly versionId: {
                    readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly originalVersionId: {
                    readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly schemaName: {
                    readonly description: "Must be `field`";
                    readonly type: "string";
                    readonly const: "field";
                };
                readonly createdAt: {
                    readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly updatedAt: {
                    readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly links: {
                    readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                    readonly type: "array";
                    readonly uniqueItems: true;
                    readonly items: {
                        readonly type: "string";
                    };
                };
                readonly deleted: {
                    readonly description: "Indicates whether the document has been deleted";
                    readonly type: "boolean";
                };
                readonly tagKey: {
                    readonly description: "They key in a tags object that this field applies to";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly type: {
                    readonly description: "Type of field - defines how the field is displayed to the user.";
                    readonly type: "string";
                    readonly "meta:enum": {
                        readonly type_unspecified: "for backwards compatibility, unspecified type of appearance";
                        readonly text: "Freeform text field";
                        readonly number: "Allows only numbers";
                        readonly selectOne: "Select one item from a list of pre-defined options";
                        readonly selectMultiple: "Select any number of items from a list of pre-defined options";
                        readonly date: "Allows Dates encoded as ISO strings";
                    };
                    readonly enum: readonly ["type_unspecified", "text", "number", "selectOne", "selectMultiple", "date", "UNRECOGNIZED"];
                };
                readonly label: {
                    readonly description: "Default language label for the form field label";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly appearance: {
                    readonly description: "For text fields, display as a single-line or multi-line field";
                    readonly type: "string";
                    readonly "meta:enum": {
                        readonly appearance_unspecified: "for backwards compatibility, unspecified type of appearance";
                        readonly singleline: "Text will be cut-off if more than one line";
                        readonly multiline: "Text will wrap to multiple lines within text field";
                    };
                    readonly enum: readonly ["appearance_unspecified", "singleline", "multiline", "UNRECOGNIZED"];
                    readonly default: "multiline";
                };
                readonly snakeCase: {
                    readonly description: "Convert field value into snake_case (replace spaces with underscores and convert to lowercase)";
                    readonly type: "boolean";
                    readonly default: false;
                };
                readonly options: {
                    readonly description: "List of options the user can select for single- or multi-select fields";
                    readonly type: "array";
                    readonly items: {
                        readonly type: "object";
                        readonly properties: {
                            readonly label: {
                                readonly type: "string";
                                readonly minLength: 1;
                            };
                            readonly value: {
                                readonly anyOf: readonly [{
                                    readonly type: "string";
                                }, {
                                    readonly type: "boolean";
                                }, {
                                    readonly type: "number";
                                }, {
                                    readonly type: "null";
                                }];
                            };
                        };
                        readonly required: readonly ["label", "value"];
                    };
                };
                readonly universal: {
                    readonly description: "If true, this field will appear in the Add Field list for all presets";
                    readonly type: "boolean";
                    readonly default: false;
                };
                readonly placeholder: {
                    readonly description: "Displayed as a placeholder in an empty text or number field before the user begins typing. Use 'helperText' for important information, because the placeholder is not visible after the user has entered data.";
                    readonly type: "string";
                };
                readonly helperText: {
                    readonly description: "Additional context about the field, e.g. hints about how to answer the question.";
                    readonly type: "string";
                };
            };
            readonly required: readonly ["tagKey", "type", "label", "schemaName", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
            readonly additionalProperties: false;
        }, "field", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "field", {
            schemaName: "field";
            tagKey: string;
            type: "type_unspecified" | "text" | "number" | "selectOne" | "selectMultiple" | "date" | "UNRECOGNIZED";
            label: string;
            appearance?: ("appearance_unspecified" | "singleline" | "multiline" | "UNRECOGNIZED") | undefined;
            snakeCase?: boolean | undefined;
            options?: {
                label: string;
                value: string | boolean | number | null;
            }[] | undefined;
            universal?: boolean | undefined;
            placeholder?: string | undefined;
            helperText?: string | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            schemaName: "field";
            tagKey: string;
            type: "type_unspecified" | "text" | "number" | "selectOne" | "selectMultiple" | "date" | "UNRECOGNIZED";
            label: string;
            appearance?: ("appearance_unspecified" | "singleline" | "multiline" | "UNRECOGNIZED") | undefined;
            snakeCase?: boolean | undefined;
            options?: {
                label: string;
                value: string | boolean | number | null;
            }[] | undefined;
            universal?: boolean | undefined;
            placeholder?: string | undefined;
            helperText?: string | undefined;
        }>;
        projectSettings: DataType<DataStore<"config", "translation" | "preset" | "field" | "projectSettings" | "deviceInfo" | "icon">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
            schemaName: "projectSettings";
            name?: string | undefined;
            projectDescription?: string | undefined;
            projectColor?: string | undefined;
            sendStats: boolean;
            defaultPresets?: {
                point: string[];
                area: string[];
                vertex: string[];
                line: string[];
                relation: string[];
            } | undefined;
            configMetadata?: {
                name: string;
                buildDate: string;
                importDate: string;
                fileVersion: string;
            } | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            readonly $schema: "http://json-schema.org/draft-07/schema#";
            readonly $id: "http://mapeo.world/schemas/project/v1.json";
            readonly title: "ProjectSettings";
            readonly type: "object";
            readonly properties: {
                readonly docId: {
                    readonly description: "Hex-encoded 32-byte buffer";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly versionId: {
                    readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly originalVersionId: {
                    readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly schemaName: {
                    readonly description: "Must be `project`";
                    readonly type: "string";
                    readonly const: "projectSettings";
                };
                readonly createdAt: {
                    readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly updatedAt: {
                    readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly links: {
                    readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                    readonly type: "array";
                    readonly uniqueItems: true;
                    readonly items: {
                        readonly type: "string";
                    };
                };
                readonly deleted: {
                    readonly description: "Indicates whether the document has been deleted";
                    readonly type: "boolean";
                };
                readonly name: {
                    readonly description: "name of the project";
                    readonly type: "string";
                };
                readonly projectDescription: {
                    readonly description: "description of the project";
                    readonly type: "string";
                };
                readonly projectColor: {
                    readonly description: "color associated with a project represented in 24 bit (#rrggbb)";
                    readonly type: "string";
                    readonly pattern: "^#[a-fA-F0-9]{6}$";
                };
                readonly sendStats: {
                    readonly description: "Flag to toggle project stats collection / reporting";
                    readonly type: "boolean";
                };
                readonly defaultPresets: {
                    readonly type: "object";
                    readonly properties: {
                        readonly point: {
                            readonly type: "array";
                            readonly items: {
                                readonly type: "string";
                            };
                        };
                        readonly area: {
                            readonly type: "array";
                            readonly items: {
                                readonly type: "string";
                            };
                        };
                        readonly vertex: {
                            readonly type: "array";
                            readonly items: {
                                readonly type: "string";
                            };
                        };
                        readonly line: {
                            readonly type: "array";
                            readonly items: {
                                readonly type: "string";
                            };
                        };
                        readonly relation: {
                            readonly type: "array";
                            readonly items: {
                                readonly type: "string";
                            };
                        };
                    };
                    readonly required: readonly ["point", "area", "vertex", "line", "relation"];
                    readonly additionalProperties: false;
                };
                readonly configMetadata: {
                    readonly type: "object";
                    readonly properties: {
                        readonly name: {
                            readonly type: "string";
                            readonly description: "Name of the configuration";
                        };
                        readonly buildDate: {
                            readonly type: "string";
                            readonly format: "date-time";
                            readonly description: "RFC3339-formatted datetime of when the configuration was built";
                        };
                        readonly importDate: {
                            readonly type: "string";
                            readonly format: "date-time";
                            readonly description: "RFC3339-formatted datetime of when the configuration was imported to the project";
                        };
                        readonly fileVersion: {
                            readonly type: "string";
                            readonly description: "version of the configuration file format as comver (MAJOR.MINOR)";
                        };
                    };
                    readonly additionalProperties: false;
                    readonly required: readonly ["name", "buildDate", "importDate", "fileVersion"];
                };
            };
            readonly required: readonly ["schemaName", "sendStats", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
            readonly additionalProperties: false;
        }, "projectSettings", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "projectSettings", {
            schemaName: "projectSettings";
            name?: string | undefined;
            projectDescription?: string | undefined;
            projectColor?: string | undefined;
            sendStats: boolean;
            defaultPresets?: {
                point: string[];
                area: string[];
                vertex: string[];
                line: string[];
                relation: string[];
            } | undefined;
            configMetadata?: {
                name: string;
                buildDate: string;
                importDate: string;
                fileVersion: string;
            } | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            schemaName: "projectSettings";
            name?: string | undefined;
            projectDescription?: string | undefined;
            projectColor?: string | undefined;
            sendStats: boolean;
            defaultPresets?: {
                point: string[];
                area: string[];
                vertex: string[];
                line: string[];
                relation: string[];
            } | undefined;
            configMetadata?: {
                name: string;
                buildDate: string;
                importDate: string;
                fileVersion: string;
            } | undefined;
        }>;
        coreOwnership: DataType<DataStore<"auth", "coreOwnership" | "role">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
            schemaName: "coreOwnership";
            authCoreId: string;
            configCoreId: string;
            dataCoreId: string;
            blobCoreId: string;
            blobIndexCoreId: string;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            readonly $schema: "http://json-schema.org/draft-07/schema#";
            readonly $id: "http://mapeo.world/schemas/coreOwnership/v1.json";
            readonly title: "CoreOwnership";
            readonly description: "Which cores belong to which identity key?";
            readonly type: "object";
            readonly properties: {
                readonly docId: {
                    readonly description: "Hex-encoded 32-byte buffer";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly versionId: {
                    readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly originalVersionId: {
                    readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly schemaName: {
                    readonly type: "string";
                    readonly const: "coreOwnership";
                };
                readonly createdAt: {
                    readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly updatedAt: {
                    readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly links: {
                    readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                    readonly type: "array";
                    readonly uniqueItems: true;
                    readonly items: {
                        readonly type: "string";
                    };
                };
                readonly deleted: {
                    readonly description: "Indicates whether the document has been deleted";
                    readonly type: "boolean";
                };
                readonly authCoreId: {
                    readonly type: "string";
                    readonly description: "Hex-encoded key of auth store writer core";
                    readonly minLength: 1;
                };
                readonly configCoreId: {
                    readonly type: "string";
                    readonly description: "Hex-encoded key of config store writer core";
                    readonly minLength: 1;
                };
                readonly dataCoreId: {
                    readonly type: "string";
                    readonly description: "Hex-encoded key of data store writer core";
                    readonly minLength: 1;
                };
                readonly blobCoreId: {
                    readonly type: "string";
                    readonly description: "Hex-encoded key of blob store writer core";
                    readonly minLength: 1;
                };
                readonly blobIndexCoreId: {
                    readonly type: "string";
                    readonly description: "Hex-encoded key of blobIndex store writer core";
                    readonly minLength: 1;
                };
            };
            readonly required: readonly ["schemaName", "authCoreId", "configCoreId", "dataCoreId", "blobCoreId", "blobIndexCoreId", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
        }, "coreOwnership", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "coreOwnership", {
            schemaName: "coreOwnership";
            authCoreId: string;
            configCoreId: string;
            dataCoreId: string;
            blobCoreId: string;
            blobIndexCoreId: string;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            schemaName: "coreOwnership";
            authCoreId: string;
            configCoreId: string;
            dataCoreId: string;
            blobCoreId: string;
            blobIndexCoreId: string;
        }>;
        role: DataType<DataStore<"auth", "coreOwnership" | "role">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
            schemaName: "role";
            roleId: string;
            fromIndex: number;
            reason?: string | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            readonly $schema: "http://json-schema.org/draft-07/schema#";
            readonly $id: "http://mapeo.world/schemas/role/v1.json";
            readonly title: "Role";
            readonly type: "object";
            readonly properties: {
                readonly docId: {
                    readonly description: "Hex-encoded 32-byte buffer";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly versionId: {
                    readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly originalVersionId: {
                    readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly schemaName: {
                    readonly type: "string";
                    readonly const: "role";
                };
                readonly createdAt: {
                    readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly updatedAt: {
                    readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly links: {
                    readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                    readonly type: "array";
                    readonly uniqueItems: true;
                    readonly items: {
                        readonly type: "string";
                    };
                };
                readonly deleted: {
                    readonly description: "Indicates whether the document has been deleted";
                    readonly type: "boolean";
                };
                readonly roleId: {
                    readonly type: "string";
                    readonly description: "Unique identifier for role assigned to device with auth core ID equal to `docId` of this record";
                    readonly minLength: 1;
                };
                readonly fromIndex: {
                    readonly type: "integer";
                    readonly minimum: 0;
                    readonly description: "This is the index of the auth core that this role applies to (identified by the `docId`) to apply this role from. E.g. documents in the auth core assigned this role from this index will be evaluated according to this role.";
                };
                readonly reason: {
                    readonly type: "string";
                    readonly description: "This is an optional reason for why this role change was made. e.g. for blocking from the project or promoting to coordinator";
                };
            };
            readonly required: readonly ["schemaName", "roleId", "fromIndex", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
            readonly additionalProperties: false;
        }, "role", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "role", {
            schemaName: "role";
            roleId: string;
            fromIndex: number;
            reason?: string | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            schemaName: "role";
            roleId: string;
            fromIndex: number;
            reason?: string | undefined;
        }>;
        deviceInfo: DataType<DataStore<"config", "translation" | "preset" | "field" | "projectSettings" | "deviceInfo" | "icon">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
            schemaName: "deviceInfo";
            name: string;
            deviceType: "device_type_unspecified" | "mobile" | "tablet" | "desktop" | "selfHostedServer" | "UNRECOGNIZED";
            selfHostedServerDetails?: {
                baseUrl: string;
            } | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            readonly $schema: "http://json-schema.org/draft-07/schema#";
            readonly $id: "http://mapeo.world/schemas/deviceInfo/v1.json";
            readonly title: "DeviceInfo";
            readonly type: "object";
            readonly properties: {
                readonly docId: {
                    readonly description: "Hex-encoded 32-byte buffer";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly versionId: {
                    readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly originalVersionId: {
                    readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly schemaName: {
                    readonly type: "string";
                    readonly const: "deviceInfo";
                };
                readonly createdAt: {
                    readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly updatedAt: {
                    readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly links: {
                    readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                    readonly type: "array";
                    readonly uniqueItems: true;
                    readonly items: {
                        readonly type: "string";
                    };
                };
                readonly deleted: {
                    readonly description: "Indicates whether the document has been deleted";
                    readonly type: "boolean";
                };
                readonly name: {
                    readonly type: "string";
                    readonly description: "Name of the device";
                };
                readonly deviceType: {
                    readonly type: "string";
                    readonly enum: readonly ["device_type_unspecified", "mobile", "tablet", "desktop", "selfHostedServer", "UNRECOGNIZED"];
                    readonly description: "Type of device";
                };
                readonly selfHostedServerDetails: {
                    readonly type: "object";
                    readonly properties: {
                        readonly baseUrl: {
                            readonly description: "base URL for the server";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                    };
                    readonly required: readonly ["baseUrl"];
                };
            };
            readonly required: readonly ["schemaName", "name", "deviceType", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
            readonly additionalProperties: false;
        }, "deviceInfo", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "deviceInfo", {
            schemaName: "deviceInfo";
            name: string;
            deviceType: "device_type_unspecified" | "mobile" | "tablet" | "desktop" | "selfHostedServer" | "UNRECOGNIZED";
            selfHostedServerDetails?: {
                baseUrl: string;
            } | undefined;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            schemaName: "deviceInfo";
            name: string;
            deviceType: "device_type_unspecified" | "mobile" | "tablet" | "desktop" | "selfHostedServer" | "UNRECOGNIZED";
            selfHostedServerDetails?: {
                baseUrl: string;
            } | undefined;
        }>;
        icon: DataType<DataStore<"config", "translation" | "preset" | "field" | "projectSettings" | "deviceInfo" | "icon">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
            schemaName: "icon";
            name: string;
            variants: ({
                mimeType: "image/png";
                size: import("@comapeo/schema/dist/schema/icon.js").Size;
                pixelDensity: 1 | 2 | 3;
                blobVersionId: import("@comapeo/schema/dist/schema/icon.js").BlobVersionId;
            } | {
                size: import("@comapeo/schema/dist/schema/icon.js").Size;
                mimeType: "image/svg+xml";
                blobVersionId: import("@comapeo/schema/dist/schema/icon.js").BlobVersionId;
            })[];
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            readonly $schema: "http://json-schema.org/draft-07/schema#";
            readonly $id: "http://mapeo.world/schemas/icon/v1.json";
            readonly title: "Icon";
            readonly description: "An Icon represents metadata to retrieve an Icon blob";
            readonly type: "object";
            readonly properties: {
                readonly docId: {
                    readonly description: "Hex-encoded 32-byte buffer";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly versionId: {
                    readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly originalVersionId: {
                    readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly schemaName: {
                    readonly description: "Must be `icon`";
                    readonly type: "string";
                    readonly const: "icon";
                };
                readonly createdAt: {
                    readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly updatedAt: {
                    readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly links: {
                    readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                    readonly type: "array";
                    readonly uniqueItems: true;
                    readonly items: {
                        readonly type: "string";
                    };
                };
                readonly deleted: {
                    readonly description: "Indicates whether the document has been deleted";
                    readonly type: "boolean";
                };
                readonly name: {
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly variants: {
                    readonly type: "array";
                    readonly items: {
                        readonly type: "object";
                        readonly oneOf: readonly [{
                            readonly type: "object";
                            readonly properties: {
                                readonly mimeType: {
                                    readonly type: "string";
                                    readonly const: "image/png";
                                };
                                readonly size: {
                                    readonly type: "string";
                                    readonly enum: readonly ["size_unspecified", "small", "medium", "large"];
                                };
                                readonly pixelDensity: {
                                    readonly type: "number";
                                    readonly enum: readonly [1, 2, 3];
                                };
                                readonly blobVersionId: {
                                    readonly description: "Version id of the icon blob. Each id is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                                    readonly type: "string";
                                    readonly minLength: 1;
                                };
                            };
                            readonly required: readonly ["size", "pixelDensity", "blobVersionId", "mimeType"];
                        }, {
                            readonly type: "object";
                            readonly properties: {
                                readonly size: {
                                    readonly type: "string";
                                    readonly enum: readonly ["size_unspecified", "small", "medium", "large"];
                                };
                                readonly mimeType: {
                                    readonly type: "string";
                                    readonly const: "image/svg+xml";
                                };
                                readonly blobVersionId: {
                                    readonly description: "Version id of the icon blob. Each id is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                                    readonly type: "string";
                                    readonly minLength: 1;
                                };
                            };
                            readonly required: readonly ["size", "blobVersionId", "mimeType"];
                        }];
                    };
                };
            };
            readonly required: readonly ["schemaName", "name", "variants", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
            readonly additionalProperties: false;
        }, "icon", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "icon", {
            schemaName: "icon";
            name: string;
            variants: ({
                mimeType: "image/png";
                size: import("@comapeo/schema/dist/schema/icon.js").Size;
                pixelDensity: 1 | 2 | 3;
                blobVersionId: import("@comapeo/schema/dist/schema/icon.js").BlobVersionId;
            } | {
                size: import("@comapeo/schema/dist/schema/icon.js").Size;
                mimeType: "image/svg+xml";
                blobVersionId: import("@comapeo/schema/dist/schema/icon.js").BlobVersionId;
            })[];
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            schemaName: "icon";
            name: string;
            variants: ({
                mimeType: "image/png";
                size: import("@comapeo/schema/dist/schema/icon.js").Size;
                pixelDensity: 1 | 2 | 3;
                blobVersionId: import("@comapeo/schema/dist/schema/icon.js").BlobVersionId;
            } | {
                size: import("@comapeo/schema/dist/schema/icon.js").Size;
                mimeType: "image/svg+xml";
                blobVersionId: import("@comapeo/schema/dist/schema/icon.js").BlobVersionId;
            })[];
        }>;
        translation: DataType<DataStore<"config", "translation" | "preset" | "field" | "projectSettings" | "deviceInfo" | "icon">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
            schemaName: "translation";
            docRef: {
                docId: string;
                versionId: string;
            };
            docRefType: "type_unspecified" | "deviceInfo" | "preset" | "field" | "observation" | "projectSettings" | "role" | "track" | "UNRECOGNIZED";
            propertyRef: string;
            languageCode: string;
            regionCode?: string | undefined;
            message: string;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            readonly $schema: "http://json-schema.org/draft-07/schema#";
            readonly $id: "http://mapeo.world/schemas/translation/v1.json";
            readonly description: "A translation is a translated message in a single language for a string property/field of any Mapeo record type";
            readonly title: "translation";
            readonly type: "object";
            readonly properties: {
                readonly docId: {
                    readonly description: "Hex-encoded 32-byte buffer";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly versionId: {
                    readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly originalVersionId: {
                    readonly description: "Version ID of the original version of this document. For the original version, matches `versionId`.";
                    readonly type: "string";
                    readonly minLength: 1;
                };
                readonly schemaName: {
                    readonly type: "string";
                    readonly const: "translation";
                };
                readonly createdAt: {
                    readonly description: "RFC3339-formatted datetime of when the first version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly updatedAt: {
                    readonly description: "RFC3339-formatted datetime of when this version of the element was created";
                    readonly type: "string";
                    readonly format: "date-time";
                };
                readonly links: {
                    readonly description: "Version ids of the previous document versions this one is replacing. Each link is id (hex-encoded 32 byte buffer) and index number, separated by '/'";
                    readonly type: "array";
                    readonly uniqueItems: true;
                    readonly items: {
                        readonly type: "string";
                    };
                };
                readonly deleted: {
                    readonly description: "Indicates whether the document has been deleted";
                    readonly type: "boolean";
                };
                readonly docRef: {
                    readonly type: "object";
                    readonly properties: {
                        readonly docId: {
                            readonly description: "hex-encoded id of the element that this observation references";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                        readonly versionId: {
                            readonly description: "core discovery id (hex-encoded 32-byte buffer) and core index number, separated by '/'";
                            readonly type: "string";
                            readonly minLength: 1;
                        };
                    };
                    readonly required: readonly ["docId", "versionId"];
                };
                readonly docRefType: {
                    readonly description: "type of the element that this translation references";
                    readonly type: "string";
                    readonly enum: readonly ["type_unspecified", "deviceInfo", "preset", "field", "observation", "projectSettings", "role", "track", "UNRECOGNIZED"];
                };
                readonly propertyRef: {
                    readonly type: "string";
                    readonly description: "identifier for translated field/property in dot-prop notation";
                    readonly minLength: 1;
                };
                readonly languageCode: {
                    readonly type: "string";
                    readonly description: "three-letter ISO 169-3 language code";
                    readonly minLength: 1;
                    readonly maxLength: 3;
                };
                readonly regionCode: {
                    readonly type: "string";
                    readonly description: "two-letter country code from ISO 3166-1 alpha-2 or a three-digit code from UN M.49 for geographical regions";
                    readonly minLength: 2;
                    readonly maxLength: 3;
                };
                readonly message: {
                    readonly type: "string";
                    readonly description: "the translated string";
                };
            };
            readonly required: readonly ["schemaName", "docRef", "docRefType", "propertyRef", "languageCode", "message", "docId", "createdAt", "updatedAt", "links", "versionId", "originalVersionId", "deleted"];
            readonly additionalProperties: false;
        }, "translation", import("./schema/comapeo-to-drizzle.js").AdditionalColumns, "docId">, "translation", {
            schemaName: "translation";
            docRef: {
                docId: string;
                versionId: string;
            };
            docRefType: "type_unspecified" | "deviceInfo" | "preset" | "field" | "observation" | "projectSettings" | "role" | "track" | "UNRECOGNIZED";
            propertyRef: string;
            languageCode: string;
            regionCode?: string | undefined;
            message: string;
            docId: string;
            versionId: string;
            originalVersionId: string;
            createdAt: string;
            updatedAt: string;
            links: string[];
            deleted: boolean;
        }, {
            schemaName: "translation";
            docRef: {
                docId: string;
                versionId: string;
            };
            docRefType: "type_unspecified" | "deviceInfo" | "preset" | "field" | "observation" | "projectSettings" | "role" | "track" | "UNRECOGNIZED";
            propertyRef: string;
            languageCode: string;
            regionCode?: string | undefined;
            message: string;
        }>;
    };
    get [kBlobStore](): BlobStore;
    /**
     * Replicate a project to a @hyperswarm/secret-stream. Invites will not
     * function because the RPC channel is not connected for project replication,
     * and only this project will replicate.
     *
     * @param {(
     *   boolean |
     *   import('stream').Duplex |
     *   import('streamx').Duplex
     * )} isInitiatorOrStream
     * @returns {ReplicationStream}
     */
    [kProjectReplicate](isInitiatorOrStream: (boolean | import("stream").Duplex | import("streamx").Duplex)): ReplicationStream;
    /**
     * @param {Pick<import('@comapeo/schema').DeviceInfoValue, 'name' | 'deviceType' | 'selfHostedServerDetails'>} value
     */
    [kSetOwnDeviceInfo](value: Pick<import("@comapeo/schema").DeviceInfoValue, "name" | "deviceType" | "selfHostedServerDetails">): Promise<void>;
    /** @param {boolean} isArchiveDevice */
    [kSetIsArchiveDevice](isArchiveDevice: boolean): Promise<void>;
    /** @returns {boolean} */
    get [kIsArchiveDevice](): boolean;
    /** Leave the project and clear the data. Does not re-assign role when already left */
    [kProjectLeave](): Promise<void>;
    /**
     * Clear synced data, but keep auth data and own data
     * @returns {Promise<void>}
     */
    [kClearData](): Promise<void>;
    #private;
}
export type RoleChangeEvent = {
    role: Role & {
        reason: string | undefined;
    };
};
export type ProjectEvents = {
    /**
     * Project resources have been cleared up
     */
    close: () => void;
    "own-role-change": (changeEvent: RoleChangeEvent) => void;
};
export type EditableProjectSettings = Omit<ProjectSettingsValue, "schemaName">;
export type ConfigMetadata = ProjectSettingsValue["configMetadata"];
export type Stats = {
    columns: string[];
    values: Array<[string, number]>;
};
export type ProjectStats = {
    timezoneOffset: number;
    observations: Stats;
    tracks: Stats;
    members: Stats;
};
import ReadyResource from 'ready-resource';
import { DataStore } from './datastore/index.js';
import { DataType } from './datatype/index.js';
import { BlobApi } from './blob-api.js';
import { MemberApi } from './member-api.js';
import { SyncApi } from './sync/sync-api.js';
import TranslationApi from './translation-api.js';
import type { Role } from './roles.js';
import { IconApi } from './icon-api.js';
import { CoreManager } from './core-manager/index.js';
import { CoreOwnership } from './core-ownership.js';
import { BlobStore } from './blob-store/index.js';
import type { ReplicationStream } from './types.js';
import { IndexWriter } from './index-writer/index.js';
import type { CoreStorage } from './types.js';
import { WebSocket } from 'ws';
import { Logger } from './logger.js';
import type { ProjectSettingsValue } from '@comapeo/schema';
//# sourceMappingURL=mapeo-project.d.ts.map