/**
 * File descriptor pool for random-access-storage to limit the number of file
 * descriptors used. Important particularly for Android where the hard limit for
 * the app is 1024.
 */
export class RandomAccessFilePool {
    /** @param {number} maxSize max number of file descriptors to use */
    constructor(maxSize: number);
    maxSize: number;
    /** @type {Set<import('random-access-file')>} */
    active: Set<import("random-access-file")>;
    /** @param {import('random-access-file')} file */
    _onactive(file: import("random-access-file")): void;
    /** @param {import('random-access-file')} file */
    _oninactive(file: import("random-access-file")): void;
}
//# sourceMappingURL=random-access-file-pool.d.ts.map