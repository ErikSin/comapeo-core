export const projectSettingsTable: import("./types.js").JsonSchemaToDrizzleSqliteTable<{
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
}, "projectSettings", import("./comapeo-to-drizzle.js").AdditionalColumns, "docId">;
export const projectBacklinkTable: import("drizzle-orm/sqlite-core").SQLiteTableWithColumns<{
    name: string;
    schema: undefined;
    columns: {
        versionId: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: string;
            dataType: "string";
            data: string;
            driverParam: string;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: true;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: [string, ...string[]];
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
    };
    dialect: "sqlite";
}>;
export const projectKeysTable: import("drizzle-orm/sqlite-core").SQLiteTableWithColumns<{
    name: "projectKeys";
    schema: undefined;
    columns: {
        projectId: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "projectKeys";
            dataType: "string";
            data: string;
            driverParam: string;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: true;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: [string, ...string[]];
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        projectPublicId: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "projectKeys";
            dataType: "string";
            data: string;
            driverParam: string;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: [string, ...string[]];
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        projectInviteId: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "projectKeys";
            dataType: "object buffer";
            data: Buffer;
            driverParam: Buffer;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        keysCipher: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "projectKeys";
            dataType: "object buffer";
            data: Buffer;
            driverParam: Buffer;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        projectInfo: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "projectKeys";
            dataType: "object json";
            data: ProjectInfo;
            driverParam: string;
            notNull: true;
            hasDefault: true;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        hasLeftProject: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "projectKeys";
            dataType: "boolean";
            data: boolean;
            driverParam: number;
            notNull: true;
            hasDefault: true;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
    };
    dialect: "sqlite";
}>;
/**
 * @typedef {Omit<import('@comapeo/schema').DeviceInfoValue, 'schemaName'>} DeviceInfoParam
 */
export const deviceSettingsTable: import("drizzle-orm/sqlite-core").SQLiteTableWithColumns<{
    name: "deviceSettings";
    schema: undefined;
    columns: {
        deviceId: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "deviceSettings";
            dataType: "string";
            data: string;
            driverParam: string;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: [string, ...string[]];
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        deviceInfo: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "deviceSettings";
            dataType: "object json";
            data: DeviceInfoParam;
            driverParam: string;
            notNull: false;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        isArchiveDevice: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "deviceSettings";
            dataType: "boolean";
            data: boolean;
            driverParam: number;
            notNull: false;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
    };
    dialect: "sqlite";
}>;
export const inviteLinksTable: import("drizzle-orm/sqlite-core").SQLiteTableWithColumns<{
    name: "inviteLinks";
    schema: undefined;
    columns: {
        inviteId: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "inviteLinks";
            dataType: "string";
            data: string;
            driverParam: string;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: true;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: [string, ...string[]];
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        projectId: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "inviteLinks";
            dataType: "string";
            data: string;
            driverParam: string;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: [string, ...string[]];
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        inviteIdBuffer: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "inviteLinks";
            dataType: "object buffer";
            data: Buffer;
            driverParam: Buffer;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        url: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "inviteLinks";
            dataType: "string";
            data: string;
            driverParam: string;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: [string, ...string[]];
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        roleId: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "inviteLinks";
            dataType: "string";
            data: string;
            driverParam: string;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: [string, ...string[]];
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        roleName: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "inviteLinks";
            dataType: "string";
            data: string;
            driverParam: string;
            notNull: false;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: [string, ...string[]];
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        roleDescription: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "inviteLinks";
            dataType: "string";
            data: string;
            driverParam: string;
            notNull: false;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: [string, ...string[]];
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        seedTime: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "inviteLinks";
            dataType: "number int53";
            data: number;
            driverParam: number;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        createdAt: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "inviteLinks";
            dataType: "number int53";
            data: number;
            driverParam: number;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
        expiresAt: import("drizzle-orm/sqlite-core").SQLiteColumn<{
            name: string;
            tableName: "inviteLinks";
            dataType: "number int53";
            data: number;
            driverParam: number;
            notNull: true;
            hasDefault: false;
            isPrimaryKey: false;
            isAutoincrement: false;
            hasRuntimeDefault: false;
            enumValues: undefined;
            baseColumn: never;
            identity: undefined;
            generated: undefined;
        }, {}>;
    };
    dialect: "sqlite";
}>;
export type ProjectInfo = Pick<ProjectSettings, "name" | "projectColor" | "projectDescription" | "sendStats">;
export type DeviceInfoParam = Omit<import("@comapeo/schema").DeviceInfoValue, "schemaName">;
import type { ProjectSettings } from '@comapeo/schema';
//# sourceMappingURL=client.d.ts.map