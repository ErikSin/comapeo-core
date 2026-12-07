/** @import { Namespace } from '../types.js' */
/** @import { CoreRecord } from './index.js' */
/**
 * An in-memory index of open cores.
 */
export class CoreIndex {
    /**
     * NB. Need to pass key here because `core.key` is not populated until the
     * core is ready, but we know it beforehand.
     *
     * @param {Object} options
     * @param {import('hypercore')<"binary", Buffer>} options.core Hypercore instance
     * @param {Buffer} options.key Buffer containing public key of this core
     * @param {Namespace} options.namespace
     * @param {boolean} [options.writer] Is this a writer core?
     */
    add({ core, key, namespace, writer }: {
        core: import("hypercore")<"binary", Buffer>;
        key: Buffer;
        namespace: Namespace;
        writer?: boolean | undefined;
    }): void;
    /**
     * Get all known cores in a namespace
     *
     * @param {Namespace} namespace
     * @returns {CoreRecord[]}
     */
    getByNamespace(namespace: Namespace): CoreRecord[];
    /**
     * Get the write core for the given namespace
     *
     * @param {Namespace} namespace
     * @returns {CoreRecord}
     */
    getWriter(namespace: Namespace): CoreRecord;
    /**
     * Get a core by its discoveryId (discover key as hex string)
     *
     * @param {string} discoveryId
     * @returns {CoreRecord | undefined}
     */
    getByDiscoveryId(discoveryId: string): CoreRecord | undefined;
    /**
     * Get a core by its public key
     *
     * @param {Buffer} coreKey
     * @returns {CoreRecord | undefined}
     */
    getByCoreKey(coreKey: Buffer): CoreRecord | undefined;
    [Symbol.iterator](): MapIterator<CoreRecord>;
    #private;
}
import type { Namespace } from '../types.js';
import type { CoreRecord } from './index.js';
//# sourceMappingURL=core-index.d.ts.map