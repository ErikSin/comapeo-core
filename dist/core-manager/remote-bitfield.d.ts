export const BITS_PER_PAGE: 32768;
export default class RemoteBitfield {
    /** @type {BigSparseArray<RemoteBitfieldPage>} */
    _pages: BigSparseArray<RemoteBitfieldPage>;
    /** @type {BigSparseArray<RemoteBitfieldSegment>} */
    _segments: BigSparseArray<RemoteBitfieldSegment>;
    _maxSegments: number;
    /**
     * @param {number} index
     */
    get(index: number): boolean;
    /**
     * @param {number} index
     */
    getBitfield(index: number): RemoteBitfieldPage | null;
    /**
     * @param {number} index
     * @param {boolean} val
     */
    set(index: number, val: boolean): void;
    /**
     * @param {number} start
     * @param {number} length
     * @param {boolean} val
     */
    setRange(start: number, length: number, val: boolean): void;
    /**
     * @param {boolean} val
     * @param {number} position
     */
    findFirst(val: boolean, position: number): number;
    /**
     * @param {number} position
     */
    firstSet(position: number): number;
    /**
     * @param {number} position
     */
    firstUnset(position: number): number;
    /**
     * @param {boolean} val
     * @param {number} position
     */
    findLast(val: boolean, position: number): number;
    /**
     * @param {number} position
     */
    lastSet(position: number): number;
    /**
     * @param {number} position
     */
    lastUnset(position: number): number;
    /**
     * @param {number} start
     * @param {Uint32Array} bitfield
     * @returns {boolean}
     */
    insert(start: number, bitfield: Uint32Array): boolean;
}
import BigSparseArray from 'big-sparse-array';
declare class RemoteBitfieldPage {
    /**
     *
     * @param {number} index
     * @param {Uint32Array} bitfield
     * @param {RemoteBitfieldSegment} segment
     */
    constructor(index: number, bitfield: Uint32Array, segment: RemoteBitfieldSegment);
    /** @type {typeof index} */
    index: number;
    /** @type {number} */
    offset: number;
    /** @type {typeof bitfield} */
    bitfield: Uint32Array;
    /** @type {typeof segment} */
    segment: RemoteBitfieldSegment;
    get tree(): quickbit.SparseIndex;
    /**
     *
     * @param {number} index
     * @returns {boolean}
     */
    get(index: number): boolean;
    /**
     *
     * @param {number} index
     * @param {boolean} val
     */
    set(index: number, val: boolean): void;
    /**
     *
     * @param {number} start
     * @param {number} length
     * @param {boolean} val
     */
    setRange(start: number, length: number, val: boolean): void;
    /**
     *
     * @param {boolean} val
     * @param {number} position
     */
    findFirst(val: boolean, position: number): number;
    /**
     * @param {boolean} val
     * @param {number} position
     */
    findLast(val: boolean, position: number): number;
    /**
     *
     * @param {number} start
     * @param {Uint32Array} bitfield
     */
    insert(start: number, bitfield: Uint32Array): void;
}
declare class RemoteBitfieldSegment {
    /**
     *
     * @param {number} index
     */
    constructor(index: number);
    index: number;
    offset: number;
    tree: quickbit.SparseIndex;
    pages: any[];
    pagesLength: number;
    get chunks(): quickbit.Chunk[];
    refresh(): void;
    /**
     * @param {RemoteBitfieldPage} page
     */
    add(page: RemoteBitfieldPage): void;
    /**
     *
     * @param {boolean} val
     * @param {number} position
     */
    findFirst(val: boolean, position: number): number;
    /**
     * @param {boolean} val
     * @param {number} position
     */
    findLast(val: boolean, position: number): number;
}
import quickbit from 'quickbit-universal';
export {};
//# sourceMappingURL=remote-bitfield.d.ts.map