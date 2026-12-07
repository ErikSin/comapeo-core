/** @import { Namespace } from './types.js' */
export const NAMESPACES: readonly ["auth", "config", "data", "blobIndex", "blob"];
/** @type {ReadonlyArray<Namespace>} */
export const PRESYNC_NAMESPACES: ReadonlyArray<Namespace>;
/** @type {ReadonlyArray<Namespace>} */
export const DATA_NAMESPACES: ReadonlyArray<Namespace>;
export namespace NAMESPACE_SCHEMAS {
    let data: readonly ["observation", "track", "remoteDetectionAlert", "todo"];
    let config: readonly ["translation", "preset", "field", "projectSettings", "deviceInfo", "icon"];
    let auth: readonly ["coreOwnership", "role"];
}
export const SUPPORTED_CONFIG_VERSION: 1;
export const DRIZZLE_MIGRATIONS_TABLE: "__drizzle_migrations";
import type { Namespace } from './types.js';
//# sourceMappingURL=constants.d.ts.map