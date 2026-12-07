/** @import { MapeoDoc, Translation, TranslationValue } from '@comapeo/schema' */
/** @import { SetOptional } from 'type-fest' */
export const ktranslatedLanguageCodeToSchemaNames: unique symbol;
export default class TranslationApi {
    /**
     * @param {Object} opts
     * @param {import('./datatype/index.js').DataType<
     *   import('./datastore/index.js').DataStore<'config'>,
     *   typeof import('./schema/project.js').translationTable,
     *   'translation',
     *   Translation,
     *   TranslationValue
     * >}  opts.dataType
     */
    constructor({ dataType }: {
        dataType: import("./datatype/index.js").DataType<import("./datastore/index.js").DataStore<"config">, typeof import("./schema/project.js").translationTable, "translation", Translation, TranslationValue>;
    });
    /** @returns {Promise<void>} */
    ready(): Promise<void>;
    /**
     * @param {TranslationValue} value
     */
    put(value: TranslationValue): Promise<{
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
    } & import("./datatype/index.js").DerivedDocFields>;
    /** @typedef {SetOptional<TranslationValue['docRef'], 'versionId'>} DocRefWithOptionalVersionId */
    /**
     * @param {SetOptional<
     * Omit<TranslationValue,'schemaName' | 'message' | 'docRef'>,
     * 'propertyRef' | 'regionCode'> & {docRef: DocRefWithOptionalVersionId}} value
     * @returns {Promise<import('@comapeo/schema').Translation[]>}
     */
    get(value: SetOptional<Omit<TranslationValue, "schemaName" | "message" | "docRef">, "propertyRef" | "regionCode"> & {
        docRef: {
            docId: string;
            versionId?: string | undefined;
        };
    }): Promise<import("@comapeo/schema").Translation[]>;
    /**
     * @param {TranslationValue} doc
     */
    index(doc: TranslationValue): void;
    get dataType(): import("./datatype/index.js").DataType<import("./datastore/index.js").DataStore<"config", "translation" | "preset" | "field" | "projectSettings" | "deviceInfo" | "icon">, import("./schema/types.js").JsonSchemaToDrizzleSqliteTable<{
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
    get [ktranslatedLanguageCodeToSchemaNames](): Map<string, Set<"observation" | "track" | "remoteDetectionAlert" | "todo" | "translation" | "preset" | "field" | "projectSettings" | "deviceInfo" | "icon" | "coreOwnership" | "role">>;
    #private;
}
import type { TranslationValue } from '@comapeo/schema';
import type { SetOptional } from 'type-fest';
import type { Translation } from '@comapeo/schema';
//# sourceMappingURL=translation-api.d.ts.map