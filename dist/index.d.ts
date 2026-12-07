export { plugin as CoMapeoMapsFastifyPlugin } from "./fastify-plugins/maps.js";
export { FastifyController } from "./fastify-controller.js";
export { MapeoManager } from "./mapeo-manager.js";
export function replicateProject(project: MapeoProject, isInitiatorOrStream: (boolean | import("stream").Duplex | import("streamx").Duplex)): import("./types.js").ReplicationStream;
export namespace roles {
    export { CREATOR_ROLE_ID };
    export { COORDINATOR_ROLE_ID };
    export { MEMBER_ROLE_ID };
}
export type MapShare = import("./mapeo-manager.js").MapShare;
export type MapShareExtension = import("./generated/rpc.js").MapShareExtension;
export type MapeoProject = import("./mapeo-project.js").MapeoProject;
export type RoleChangeEvent = import("./mapeo-project.js").RoleChangeEvent;
export type PublicPeerInfo = import("./mapeo-manager.js").PublicPeerInfo;
export type EditableProjectSettings = import("./mapeo-project.js").EditableProjectSettings;
export namespace IconApi {
    type BitmapOpts = import("./icon-api.js").BitmapOpts;
    type SvgOpts = import("./icon-api.js").SvgOpts;
}
export namespace BlobApi {
    type BlobId = import("./types.js").BlobId;
    type Metadata = import("./blob-api.js").Metadata;
    type BlobVariant<TBlobType extends import("./types.js").BlobType> = import("./types.js").BlobVariant<TBlobType>;
}
export namespace InviteApi {
    type Invite = import("./invite/invite-api.js").Invite;
}
export namespace MemberApi {
    type MemberInfo = import("./member-api.js").MemberInfo;
    type ActiveMemberInfo = import("./member-api.js").ActiveMemberInfo;
    type InviteLink = import("./member-api.js").InviteLink;
    type InviteOptions = import("./member-api.js").InviteOptions;
    type InviteDecision = import("./member-api.js").InviteDecision;
    type RoleId = import("./roles.js").RoleId;
    type RoleIdForNewInvite = import("./roles.js").RoleIdForNewInvite;
    type RoleIdAssignableToOthers = import("./roles.js").RoleIdAssignableToOthers;
}
export namespace InviteLinkJoiner {
    type JoinRequest = import("./invite/invite-link-joiner.js").JoinRequest;
}
import { CREATOR_ROLE_ID } from './roles.js';
import { COORDINATOR_ROLE_ID } from './roles.js';
import { MEMBER_ROLE_ID } from './roles.js';
//# sourceMappingURL=index.d.ts.map