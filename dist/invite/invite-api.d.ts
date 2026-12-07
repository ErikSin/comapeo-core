/** @import { ProjectToAddDetails } from '../mapeo-manager.js' */
/** @import { MapBuffers } from '../types.js' */
/**
 * @import {
 *   Invite as InviteRpcMessage,
 *   InviteCancel,
 *   ProjectJoinDetails
 * } from '../generated/rpc.js'
 */
/**
 * @internal
 * @typedef {InviteRpcMessage & { receivedAt: number }} InviteInternal
 */
/** @typedef {ExtractStateString<import('xstate').StateValueFrom<typeof inviteStateMachine>>} InviteState */
/** @typedef {import('type-fest').Simplify<MapBuffers<InviteInternal> & { invitorDeviceId: string } & ({ state: Exclude<InviteState, 'error'> } | { state: 'error', error: Error })>} Invite */
/**
 * @typedef {import('xstate').ActorRefFrom<typeof inviteStateMachine>} invite.actor
 */
/**
 * @typedef {Object} InviteApiEvents
 * @property {(invite: Invite) => void} invite-received
 * @property {(invite: Invite) => void} invite-updated
 */
/**
 * @typedef {(projectDetails: ProjectToAddDetails) => Promise<string>} AddProjectQuery
 */
/**
 * @extends {TypedEmitter<InviteApiEvents>}
 */
export class InviteApi extends TypedEmitter<InviteApiEvents> {
    /**
     * @param {Object} options
     * @param {import('../local-peers.js').LocalPeers} options.rpc
     * @param {object} options.queries
     * @param {(projectInviteId: Readonly<Buffer>) => undefined | { projectPublicId: string, hasLeftProject: boolean }} options.queries.getProjectByInviteId
     * @param {AddProjectQuery} options.queries.addProject
     * @param {Logger} [options.logger]
     */
    constructor({ rpc, queries, logger }: {
        rpc: import("../local-peers.js").LocalPeers;
        queries: {
            getProjectByInviteId: (projectInviteId: Readonly<Buffer>) => undefined | {
                projectPublicId: string;
                hasLeftProject: boolean;
            };
            addProject: AddProjectQuery;
        };
        logger?: Logger | undefined;
    });
    rpc: import("../local-peers.js").LocalPeers;
    /**
     * Get all invites (in all)
     *
     * @returns {Array<Invite>}
     */
    getMany(): Array<Invite>;
    /**
     * Get an invite by inviteId
     *
     * @param {string} inviteIdString
     * @returns {Invite}
     */
    getById(inviteIdString: string): Invite;
    /**
     * Attempt to accept the invite.
     *
     * This can fail if the invitor has canceled the invite or if you cannot
     * connect to the invitor's device.
     *
     * If the invite is accepted and you had other invites to the same project,
     * those invites are removed, and the invitors are told that you're already
     * part of this project.
     *
     * @param {Pick<Invite, 'inviteId'>} invite
     * @returns {Promise<string>}
     */
    accept({ inviteId: inviteIdString }: Pick<Invite, "inviteId">): Promise<string>;
    /**
     * @param {Pick<Invite, 'inviteId'>} invite
     * @returns {void}
     */
    reject({ inviteId: inviteIdString }: Pick<Invite, "inviteId">): void;
    #private;
}
export type ExtractStateString<T extends import("xstate").StateValue> = T extends string ? T : T extends import("xstate").StateValueMap ? keyof T : never;
export type InviteInternal = InviteRpcMessage & {
    receivedAt: number;
};
export type InviteState = ExtractStateString<import("xstate").StateValueFrom<typeof inviteStateMachine>>;
export type Invite = import("type-fest").Simplify<MapBuffers<InviteInternal> & {
    invitorDeviceId: string;
} & ({
    state: Exclude<InviteState, "error">;
} | {
    state: "error";
    error: Error;
})>;
export namespace invite {
    type actor = import("xstate").ActorRefFrom<typeof inviteStateMachine>;
}
export type InviteApiEvents = {
    "invite-received": (invite: Invite) => void;
    "invite-updated": (invite: Invite) => void;
};
export type AddProjectQuery = (projectDetails: ProjectToAddDetails) => Promise<string>;
import { TypedEmitter } from 'tiny-typed-emitter';
import { Logger } from '../logger.js';
import type { Invite as InviteRpcMessage } from '../generated/rpc.js';
import { inviteStateMachine } from './invite-state-machine.js';
import type { MapBuffers } from '../types.js';
import type { ProjectToAddDetails } from '../mapeo-manager.js';
//# sourceMappingURL=invite-api.d.ts.map