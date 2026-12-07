/** @import { TypedEmitter } from 'tiny-typed-emitter' */
/** @typedef {HyperdriveIndexImpl} THyperdriveIndex */
/**
 * @type {ReadyResource & TypedEmitter<{ 'add-drive': (drive: Hyperdrive) => void }>}
 */
export class HyperdriveIndexImpl extends ReadyResource {
    /** @param {import('../core-manager/index.js').CoreManager} coreManager */
    constructor(coreManager: import("../core-manager/index.js").CoreManager);
    get writer(): Hyperdrive;
    get writerKey(): Buffer;
    /** @param {string} driveId */
    get(driveId: string): Hyperdrive | undefined;
    [Symbol.iterator](): MapIterator<Hyperdrive>;
    #private;
}
export type THyperdriveIndex = HyperdriveIndexImpl;
import ReadyResource from 'ready-resource';
import Hyperdrive from 'hyperdrive';
//# sourceMappingURL=hyperdrive-index.d.ts.map