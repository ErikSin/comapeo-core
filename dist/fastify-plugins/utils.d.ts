/**
 * @param {import('node:http').Server} server
 * @param {{ timeout?: number }} [options]
 * @returns {Promise<string>}
 */
export function getFastifyServerAddress(server: import("node:http").Server, { timeout }?: {
    timeout?: number;
} | undefined): Promise<string>;
export const NotFoundError: createError.FastifyErrorConstructor<{
    code: "FST_RESOURCE_NOT_FOUND";
    statusCode: 404;
}, [any?, any?, any?]>;
export const ENOENTError: createError.FastifyErrorConstructor<{
    code: "FST_ENOENT";
    statusCode: 404;
}, [any?, any?, any?]>;
import createError from '@fastify/error';
//# sourceMappingURL=utils.d.ts.map