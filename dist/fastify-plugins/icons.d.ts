declare function _default(instance: import("fastify").FastifyInstance<import("fastify").RawServerDefault, import("http").IncomingMessage, import("http").ServerResponse<import("http").IncomingMessage>, import("fastify").FastifyBaseLogger, import("fastify").FastifyTypeProviderDefault>, opts: import("fastify").RegisterOptions & IconServerPluginOpts): Promise<void>;
export default _default;
export type IconServerPluginOpts = {
    getProject: (projectId: string) => Promise<import("../mapeo-project.js").MapeoProject>;
};
//# sourceMappingURL=icons.d.ts.map