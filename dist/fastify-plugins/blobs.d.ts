declare function _default(instance: import("fastify").FastifyInstance<import("fastify").RawServerDefault, import("http").IncomingMessage, import("http").ServerResponse<import("http").IncomingMessage>, import("fastify").FastifyBaseLogger, import("fastify").FastifyTypeProviderDefault>, opts: import("fastify").RegisterOptions & BlobServerPluginOpts): Promise<void>;
export default _default;
export type BlobServerPluginOpts = {
    getBlobStore: (projectPublicId: string) => Promise<import("../blob-store/index.js").BlobStore>;
};
//# sourceMappingURL=blobs.d.ts.map