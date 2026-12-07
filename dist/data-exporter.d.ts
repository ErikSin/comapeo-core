/**
 * @param {{name: string}} attachment
 * @param {{variant: string}} blobId
 * @param {string | undefined} mimeType
 * @returns {string}
 */
export function getAttachmentFileName(attachment: {
    name: string;
}, blobId: {
    variant: string;
}, mimeType: string | undefined): string;
/**
 * @param {Observation & DerivedDocFields} observation
 * @param {object} [opts]
 * @param {(string | null)[]} [opts.attachmentNames]
 * @param {string} [opts.categoryName]
 * @param {string} [opts.authorName]
 * @param {string} [opts.updateAuthorName]
 * @return {ObservationFeature}
 */
export function makeObservationFeature(observation: Observation & DerivedDocFields, { attachmentNames, authorName, categoryName, updateAuthorName }?: {
    attachmentNames?: (string | null)[] | undefined;
    categoryName?: string | undefined;
    authorName?: string | undefined;
    updateAuthorName?: string | undefined;
} | undefined): ObservationFeature;
/**
 * @param {Track & DerivedDocFields} track
 * @param {object} [opts]
 * @param {string} [opts.categoryName]
 * @param {string} [opts.authorName]
 * @param {string} [opts.updateAuthorName]
 * @returns {TrackFeature}
 */
export function makeTrackFeature(track: Track & DerivedDocFields, { authorName, categoryName, updateAuthorName }?: {
    categoryName?: string | undefined;
    authorName?: string | undefined;
    updateAuthorName?: string | undefined;
} | undefined): TrackFeature;
export class DataExporter {
    /**
     * @param {DataExporterDependencies} deps
     */
    constructor({ observations, tracks, presets, deviceInfo, getProjectName, blobStore, logger, }: DataExporterDependencies);
    /**
     * Export observations and/or tracks as a GeoJSON file.
     * @param {string} exportFolder
     * @param {ExportOptions} [options]
     * @returns {Promise<string>} Full path of the exported file
     */
    exportGeoJSONFile(exportFolder: string, { observations, tracks, lang }?: ExportOptions | undefined): Promise<string>;
    /**
     * Export observations, tracks, and/or attachments as a zip file.
     * @param {string} exportFolder
     * @param {ExportWithAttachmentsOptions} [options]
     * @returns {Promise<string>} Full path of the exported file
     */
    exportZipFile(exportFolder: string, { observations, tracks, attachments, lang }?: ExportWithAttachmentsOptions | undefined): Promise<string>;
    #private;
}
export type SeenAttachments = Map<string, Attachment>;
export type BlobRef = {
    mimeType: string | undefined;
    blobId: BlobId;
};
export type ExportOptions = {
    /**
     * Whether observations should be exported
     */
    observations?: boolean | undefined;
    /**
     * Whether tracks should be exported
     */
    tracks?: boolean | undefined;
    /**
     * Language tag for localized export
     */
    lang?: string | undefined;
};
export type ExportWithAttachmentsOptions = ExportOptions & {
    attachments?: boolean;
};
export type DataExporterDependencies = {
    /**
     * DataType for observations
     */
    observations: ObservationDataType;
    /**
     * DataType for tracks
     */
    tracks: TrackDataType;
    /**
     * DataType for presets (categories)
     */
    presets: PresetDataType;
    /**
     * DataType for device info (author names)
     */
    deviceInfo: DeviceInfoDataType;
    /**
     * Async function to get the project name
     */
    getProjectName: () => Promise<string | undefined>;
    /**
     * BlobStore instance for attachment access
     */
    blobStore: import("./blob-store/index.js").BlobStore;
    /**
     * Logger instance
     */
    logger: Logger;
};
export type FeatureKnownFields = {
    $id: string;
    $createdAt: string;
    $updatedAt: string;
    $categoryId?: string | undefined;
    $category?: string | undefined;
    $authorId?: string | undefined;
    $author?: string | undefined;
    $updateAuthorId?: string | undefined;
    $updateAuthor?: string | undefined;
};
export type FeatureProperties = Record<string, string | null> & FeatureKnownFields;
export type ObservationFeature = Feature<Point | null> & {
    properties: FeatureProperties;
    $comapeo: Observation;
};
export type TrackFeature = Feature<LineString> & {
    properties: FeatureProperties & {
        $observations?: string;
    };
    $comapeo: Track;
};
import type { Observation } from '@comapeo/schema';
import type { DerivedDocFields } from './datatype/index.js';
import type { Track } from '@comapeo/schema';
import type { Attachment } from './types.js';
import type { BlobId } from './types.js';
import type { ObservationDataType } from './types.js';
import type { TrackDataType } from './types.js';
import type { PresetDataType } from './types.js';
import type { DeviceInfoDataType } from './types.js';
import { Logger } from './logger.js';
import type { Point } from 'geojson';
import type { Feature } from 'geojson';
import type { LineString } from 'geojson';
//# sourceMappingURL=data-exporter.d.ts.map