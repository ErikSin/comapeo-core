/**
 * @template {object} T
 * @template {keyof T} K
 * @param {T} obj
 * @param {K} key
 * @returns {undefined | T[K]}
 */
export function getOwn<T extends object, K extends keyof T>(obj: T, key: K): undefined | T[K];
//# sourceMappingURL=get-own.d.ts.map