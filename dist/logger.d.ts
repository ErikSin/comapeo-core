export class Logger {
    /**
     * @param {string} ns
     * @param {Logger} [logger]
     * @param {{ prefix?: string }} [opts]
     */
    static create(ns: string, logger?: Logger | undefined, opts?: {
        prefix?: string;
    } | undefined): Logger;
    /**
     * @param {object} opts
     * @param {string} opts.deviceId
     * @param {createDebug.Debugger} [opts.baseLogger]
     * @param {string} [opts.ns]
     * @param {string} [opts.prefix] optional prefix to add to the start of each log message. Used to add context e.g. the core ID that is syncing. Use this as an alternative to the debug namespace.
     */
    constructor({ deviceId, baseLogger, ns, prefix }: {
        deviceId: string;
        baseLogger?: createDebug.Debugger | undefined;
        ns?: string | undefined;
        prefix?: string | undefined;
    });
    deviceId: string;
    get log(): createDebug.Debugger;
    /**
     * @param {string} ns
     * @param {{ prefix?: string }} [opts]
     */
    extend(ns: string, { prefix }?: {
        prefix?: string;
    } | undefined): Logger;
    #private;
}
import createDebug from 'debug';
//# sourceMappingURL=logger.d.ts.map