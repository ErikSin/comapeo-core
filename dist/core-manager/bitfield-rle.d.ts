/**
 * @param {Uint32Array} bitfield
 * @param {Buffer} [buffer]
 * @param {number} [offset]
 */
export function encode(bitfield: Uint32Array, buffer?: Buffer | undefined, offset?: number | undefined): Buffer;
export namespace encode {
    let bytes: number;
}
/**
 * @param {Buffer} buffer
 * @param {number} [offset]
 * @returns {Uint32Array}
 */
export function decode(buffer: Buffer, offset?: number | undefined): Uint32Array;
export namespace decode {
    let bytes_1: number;
    export { bytes_1 as bytes };
}
/**
 * @param {Buffer} buffer
 * @param {number} offset
 */
export function decodingLength(buffer: Buffer, offset: number): number;
//# sourceMappingURL=bitfield-rle.d.ts.map