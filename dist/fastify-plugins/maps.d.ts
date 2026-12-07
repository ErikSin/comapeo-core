export function plugin(instance: import("fastify").FastifyInstance<import("fastify").RawServerDefault, import("http").IncomingMessage, import("http").ServerResponse<import("http").IncomingMessage>, import("fastify").FastifyBaseLogger, import("fastify").FastifyTypeProviderDefault>, opts: MapsPluginOpts): Promise<void>;
/** @import { FastifyPluginAsync } from 'fastify' */
/** @import { Stats } from 'node:fs' */
export const CUSTOM_MAP_PREFIX: "custom";
export const FALLBACK_MAP_PREFIX: "fallback";
export type MapsPluginOpts = {
    defaultOnlineStyleUrl: string | URL;
    customMapPath?: string | undefined;
    fallbackMapPath: string;
};
//# sourceMappingURL=maps.d.ts.map