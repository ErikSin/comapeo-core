/** @import {MapeoProject} from './mapeo-project.js' */
/** @typedef {{ docId: string, versionId: string }} Ref */
/**
 * @param {MapeoProject} project
 * @param {object} options
 * @param {string} options.filePath
 * @param {import('./logger.js').Logger} options.logger
 * @returns {Promise<void>}
 */
export function importCategories(project: MapeoProject, { filePath, logger }: {
    filePath: string;
    logger: import("./logger.js").Logger;
}): Promise<void>;
export type Ref = {
    docId: string;
    versionId: string;
};
import type { MapeoProject } from './mapeo-project.js';
//# sourceMappingURL=import-categories.d.ts.map