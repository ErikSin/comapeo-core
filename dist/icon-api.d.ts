/**
 * Given a list of icon variants returns the variant that most closely matches the desired parameters.
 * Rules, in order of precedence:
 *
 * 1. Matching mime type (throw if no matches)
 * 2. Matching size. If no exact match:
 *     1. If smaller ones exist, prefer closest smaller size.
 *     2. Otherwise prefer closest larger size.
 * 3. Matching pixel density (when asking for PNGs). If no exact match:
 *     1. If smaller ones exist, prefer closest smaller density.
 *     2. Otherwise prefer closest larger density.
 *
 * @param {IconVariants} variants
 * @param {BitmapOpts | SvgOpts} opts
 */
export function getBestVariant(variants: IconVariants, opts: BitmapOpts | SvgOpts): {
    mimeType: "image/png";
    size: import("@comapeo/schema/dist/schema/icon.js").Size;
    pixelDensity: 1 | 2 | 3;
    blobVersionId: import("@comapeo/schema/dist/schema/icon.js").BlobVersionId;
} | {
    size: import("@comapeo/schema/dist/schema/icon.js").Size;
    mimeType: "image/svg+xml";
    blobVersionId: import("@comapeo/schema/dist/schema/icon.js").BlobVersionId;
};
/**
 * General purpose path builder for an icon
 *
 * @param {object} opts
 * @param {string} opts.iconId
 * @param {string} opts.size
 * @param {number} [opts.pixelDensity]
 * @param {string} opts.extension
 *
 * @returns {string}
 */
export function constructIconPath({ size, pixelDensity, iconId, extension }: {
    iconId: string;
    size: string;
    pixelDensity?: number | undefined;
    extension: string;
}): string;
export const kGetIconBlob: unique symbol;
export class IconApi {
    /**
     * @param {Object} opts
     * @param {import('./datatype/index.js').DataType<
     *   import('./datastore/index.js').DataStore<'config'>,
     *   typeof import('./schema/project.js').iconTable,
     *   'icon',
     *   import('@comapeo/schema').Icon,
     *   import('@comapeo/schema').IconValue
     * >} opts.iconDataType
     * @param {import('./datastore/index.js').DataStore<'config'>} opts.iconDataStore
     * @param {() => Promise<string>} opts.getMediaBaseUrl
     */
    constructor({ iconDataType, iconDataStore, getMediaBaseUrl }: {
        iconDataType: import("./datatype/index.js").DataType<import("./datastore/index.js").DataStore<"config">, typeof import("./schema/project.js").iconTable, "icon", import("@comapeo/schema").Icon, import("@comapeo/schema").IconValue>;
        iconDataStore: import("./datastore/index.js").DataStore<"config">;
        getMediaBaseUrl: () => Promise<string>;
    });
    /**
     * @param {object} icon
     * @param {import('@comapeo/schema').IconValue['name']} icon.name
     * @param {Array<(BitmapOpts | SvgOpts) & { blob: Buffer }>} icon.variants
     *
     * @returns {Promise<import('@comapeo/schema').Icon>}
     */
    create(icon: {
        name: import("@comapeo/schema").IconValue["name"];
        variants: Array<(BitmapOpts | SvgOpts) & {
            blob: Buffer;
        }>;
    }): Promise<import("@comapeo/schema").Icon>;
    /**
     * @param {string} iconId
     * @param {BitmapOpts | SvgOpts} opts
     *
     * @returns {Promise<string>}
     */
    getIconUrl(iconId: string, opts: BitmapOpts | SvgOpts): Promise<string>;
    /**
     * @param {string} iconId
     * @param {BitmapOpts | SvgOpts} opts
     *
     * @returns {Promise<Buffer>}
     */
    [kGetIconBlob](iconId: string, opts: BitmapOpts | SvgOpts): Promise<Buffer>;
    #private;
}
export type IconRef = PresetValue["iconRef"];
export type IconVariants = IconValue["variants"];
export type IconVariant = IconVariants[number];
export type ValidSizes = Exclude<IconVariant["size"], "size_unspecified">;
export type BitmapOpts = {
    mimeType: Extract<IconVariant["mimeType"], "image/png">;
    pixelDensity: Extract<IconVariant, {
        mimeType: "image/png";
    }>["pixelDensity"];
    size: ValidSizes;
};
export type SvgOpts = {
    mimeType: Extract<IconVariant["mimeType"], "image/svg+xml">;
    size: ValidSizes;
};
import type { PresetValue } from '@comapeo/schema';
import type { IconValue } from '@comapeo/schema';
//# sourceMappingURL=icon-api.d.ts.map