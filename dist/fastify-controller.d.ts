/**
 * @typedef {Object} StartOpts
 *
 * @property {string} [host]
 * @property {number} [port]
 */
export class FastifyController {
    /**
     * @param {Object} opts
     * @param {import('fastify').FastifyInstance} opts.fastify
     */
    constructor({ fastify }: {
        fastify: import("fastify").FastifyInstance;
    });
    /**
     * @param {StartOpts} [opts]
     */
    start(opts?: StartOpts | undefined): Promise<void>;
    started(): Promise<void>;
    stop(): Promise<void>;
    #private;
}
export type StartOpts = {
    host?: string | undefined;
    port?: number | undefined;
};
//# sourceMappingURL=fastify-controller.d.ts.map