/** @import { StringToTaggedUnion } from '../types.js' */
/** @import { ProjectJoinDetails } from '../generated/rpc.js' */
/**
 * @internal
 * @typedef {object} Context
 * @property {null | Error} error
 * @property {null | string} projectPublicId
 */
/**
 * @typedef {object} MachineSetupTypes
 * @property {Context} context
 * @property {{ projectPublicId: string | null }} output
 * @property {StringToTaggedUnion<'ACCEPT_INVITE' | 'CANCEL_INVITE' | 'REJECT_INVITE' | 'ALREADY_IN_PROJECT' | 'ADDED_PROJECT' | 'PEER_DISCONNECTED'> | ({ type: 'RECEIVE_PROJECT_DETAILS' } & ProjectJoinDetails)} events
 */
export const inviteStateMachine: import("xstate").StateMachine<Context, {
    type: "ACCEPT_INVITE";
} | {
    type: "CANCEL_INVITE";
} | {
    type: "REJECT_INVITE";
} | {
    type: "ALREADY_IN_PROJECT";
} | {
    type: "ADDED_PROJECT";
} | {
    type: "PEER_DISCONNECTED";
} | ({
    type: "RECEIVE_PROJECT_DETAILS";
} & ProjectJoinDetails), {
    [x: string]: import("xstate").ActorRefFromLogic<import("xstate").PromiseActorLogic<void, {
        decision: InviteResponse_Decision;
    }, import("xstate").EventObject>> | import("xstate").ActorRefFromLogic<import("xstate").PromiseActorLogic<string, ProjectJoinDetails, import("xstate").EventObject>> | undefined;
}, import("xstate").Values<{
    sendInviteResponse: {
        src: "sendInviteResponse";
        logic: import("xstate").PromiseActorLogic<void, {
            decision: InviteResponse_Decision;
        }, import("xstate").EventObject>;
        id: string | undefined;
    };
    addProject: {
        src: "addProject";
        logic: import("xstate").PromiseActorLogic<string, ProjectJoinDetails, import("xstate").EventObject>;
        id: string | undefined;
    };
}>, never, {
    type: "isNotAlreadyJoiningOrInProject";
    params: unknown;
}, "receiveTimeout" | "addProjectTimeout", "error" | "rejected" | "pending" | "canceled" | "respondedAlready" | "joined" | {
    responding: "default" | "accept" | "reject" | "already";
} | {
    joining: "awaitingDetails" | "addingProject";
}, string, import("xstate").NonReducibleUnknown, {
    projectPublicId: string | null;
}, import("xstate").EventObject, import("xstate").MetaObject, {
    readonly id: "invite";
    readonly context: {
        readonly error: null;
        readonly projectPublicId: null;
    };
    readonly initial: "pending";
    readonly states: {
        readonly pending: {
            readonly description: "Pending invite awaiting response";
            readonly on: {
                readonly CANCEL_INVITE: {
                    readonly target: "canceled";
                };
                readonly ACCEPT_INVITE: readonly [{
                    readonly target: "responding.accept";
                    readonly guard: {
                        readonly type: "isNotAlreadyJoiningOrInProject";
                    };
                }, {
                    readonly actions: import("xstate").ActionFunction<Context, {
                        type: "ACCEPT_INVITE";
                    }, {
                        type: "ACCEPT_INVITE";
                    } | {
                        type: "CANCEL_INVITE";
                    } | {
                        type: "REJECT_INVITE";
                    } | {
                        type: "ALREADY_IN_PROJECT";
                    } | {
                        type: "ADDED_PROJECT";
                    } | {
                        type: "PEER_DISCONNECTED";
                    } | ({
                        type: "RECEIVE_PROJECT_DETAILS";
                    } & ProjectJoinDetails), undefined, never, never, never, "receiveTimeout" | "addProjectTimeout", never>;
                }];
                readonly ALREADY_IN_PROJECT: {
                    readonly target: "responding.already";
                };
                readonly REJECT_INVITE: {
                    readonly target: "responding.reject";
                };
            };
        };
        readonly responding: {
            readonly description: "Responding to invite";
            readonly initial: "default";
            readonly on: {
                readonly CANCEL_INVITE: {
                    readonly target: "#invite.canceled";
                };
            };
            readonly states: {
                readonly default: {
                    readonly always: {
                        readonly target: "#invite.error";
                        readonly actions: import("xstate").ActionFunction<Context, {
                            type: "ACCEPT_INVITE";
                        } | {
                            type: "CANCEL_INVITE";
                        } | {
                            type: "REJECT_INVITE";
                        } | {
                            type: "ALREADY_IN_PROJECT";
                        } | {
                            type: "ADDED_PROJECT";
                        } | {
                            type: "PEER_DISCONNECTED";
                        } | ({
                            type: "RECEIVE_PROJECT_DETAILS";
                        } & ProjectJoinDetails), {
                            type: "ACCEPT_INVITE";
                        } | {
                            type: "CANCEL_INVITE";
                        } | {
                            type: "REJECT_INVITE";
                        } | {
                            type: "ALREADY_IN_PROJECT";
                        } | {
                            type: "ADDED_PROJECT";
                        } | {
                            type: "PEER_DISCONNECTED";
                        } | ({
                            type: "RECEIVE_PROJECT_DETAILS";
                        } & ProjectJoinDetails), undefined, import("xstate").Values<{
                            sendInviteResponse: {
                                src: "sendInviteResponse";
                                logic: import("xstate").PromiseActorLogic<void, {
                                    decision: InviteResponse_Decision;
                                }, import("xstate").EventObject>;
                                id: string | undefined;
                            };
                            addProject: {
                                src: "addProject";
                                logic: import("xstate").PromiseActorLogic<string, ProjectJoinDetails, import("xstate").EventObject>;
                                id: string | undefined;
                            };
                        }>, never, never, never, never>;
                    };
                };
                readonly accept: {
                    readonly description: "Sending accept response";
                    readonly invoke: {
                        readonly src: "sendInviteResponse";
                        readonly input: {
                            readonly decision: "ACCEPT";
                        };
                        readonly onDone: "#invite.joining";
                        readonly onError: "#invite.error";
                    };
                    readonly on: {
                        readonly RECEIVE_PROJECT_DETAILS: {
                            readonly target: "#invite.joining.addingProject";
                        };
                    };
                };
                readonly reject: {
                    readonly description: "Sending reject response";
                    readonly invoke: {
                        readonly src: "sendInviteResponse";
                        readonly input: {
                            readonly decision: "REJECT";
                        };
                        readonly onDone: "#invite.rejected";
                        readonly onError: "#invite.error";
                    };
                };
                readonly already: {
                    readonly description: "Sending already response";
                    readonly invoke: {
                        readonly src: "sendInviteResponse";
                        readonly input: {
                            readonly decision: "ALREADY";
                        };
                        readonly onDone: "#invite.respondedAlready";
                        readonly onError: "#invite.error";
                    };
                };
            };
        };
        readonly joining: {
            readonly initial: "awaitingDetails";
            readonly description: "Joining project from invite";
            readonly states: {
                readonly awaitingDetails: {
                    readonly description: "Waiting for project details";
                    readonly on: {
                        readonly RECEIVE_PROJECT_DETAILS: {
                            readonly target: "addingProject";
                        };
                        readonly CANCEL_INVITE: {
                            readonly target: "#invite.canceled";
                        };
                    };
                    readonly after: {
                        readonly receiveTimeout: {
                            readonly target: "#invite.error";
                            readonly actions: import("xstate").ActionFunction<Context, {
                                type: "ACCEPT_INVITE";
                            } | {
                                type: "CANCEL_INVITE";
                            } | {
                                type: "REJECT_INVITE";
                            } | {
                                type: "ALREADY_IN_PROJECT";
                            } | {
                                type: "ADDED_PROJECT";
                            } | {
                                type: "PEER_DISCONNECTED";
                            } | ({
                                type: "RECEIVE_PROJECT_DETAILS";
                            } & ProjectJoinDetails), {
                                type: "ACCEPT_INVITE";
                            } | {
                                type: "CANCEL_INVITE";
                            } | {
                                type: "REJECT_INVITE";
                            } | {
                                type: "ALREADY_IN_PROJECT";
                            } | {
                                type: "ADDED_PROJECT";
                            } | {
                                type: "PEER_DISCONNECTED";
                            } | ({
                                type: "RECEIVE_PROJECT_DETAILS";
                            } & ProjectJoinDetails), undefined, import("xstate").Values<{
                                sendInviteResponse: {
                                    src: "sendInviteResponse";
                                    logic: import("xstate").PromiseActorLogic<void, {
                                        decision: InviteResponse_Decision;
                                    }, import("xstate").EventObject>;
                                    id: string | undefined;
                                };
                                addProject: {
                                    src: "addProject";
                                    logic: import("xstate").PromiseActorLogic<string, ProjectJoinDetails, import("xstate").EventObject>;
                                    id: string | undefined;
                                };
                            }>, never, never, never, never>;
                        };
                    };
                };
                readonly addingProject: {
                    readonly description: "Adding project from invite";
                    readonly invoke: {
                        readonly src: "addProject";
                        readonly input: ({ event }: {
                            context: Context;
                            event: {
                                type: "ACCEPT_INVITE";
                            } | {
                                type: "CANCEL_INVITE";
                            } | {
                                type: "REJECT_INVITE";
                            } | {
                                type: "ALREADY_IN_PROJECT";
                            } | {
                                type: "ADDED_PROJECT";
                            } | {
                                type: "PEER_DISCONNECTED";
                            } | ({
                                type: "RECEIVE_PROJECT_DETAILS";
                            } & ProjectJoinDetails);
                            self: import("xstate").ActorRef<import("xstate").MachineSnapshot<Context, {
                                type: "ACCEPT_INVITE";
                            } | {
                                type: "CANCEL_INVITE";
                            } | {
                                type: "REJECT_INVITE";
                            } | {
                                type: "ALREADY_IN_PROJECT";
                            } | {
                                type: "ADDED_PROJECT";
                            } | {
                                type: "PEER_DISCONNECTED";
                            } | ({
                                type: "RECEIVE_PROJECT_DETAILS";
                            } & ProjectJoinDetails), Record<string, import("xstate").AnyActorRef>, import("xstate").StateValue, string, unknown, any, any>, {
                                type: "ACCEPT_INVITE";
                            } | {
                                type: "CANCEL_INVITE";
                            } | {
                                type: "REJECT_INVITE";
                            } | {
                                type: "ALREADY_IN_PROJECT";
                            } | {
                                type: "ADDED_PROJECT";
                            } | {
                                type: "PEER_DISCONNECTED";
                            } | ({
                                type: "RECEIVE_PROJECT_DETAILS";
                            } & ProjectJoinDetails), import("xstate").AnyEventObject>;
                        }) => Omit<{
                            type: "RECEIVE_PROJECT_DETAILS";
                        } & ProjectJoinDetails, "type">;
                        readonly onDone: {
                            readonly target: "#invite.joined";
                            readonly actions: import("xstate").ActionFunction<Context, import("xstate").DoneActorEvent<string, string>, {
                                type: "ACCEPT_INVITE";
                            } | {
                                type: "CANCEL_INVITE";
                            } | {
                                type: "REJECT_INVITE";
                            } | {
                                type: "ALREADY_IN_PROJECT";
                            } | {
                                type: "ADDED_PROJECT";
                            } | {
                                type: "PEER_DISCONNECTED";
                            } | ({
                                type: "RECEIVE_PROJECT_DETAILS";
                            } & ProjectJoinDetails), undefined, import("xstate").Values<{
                                sendInviteResponse: {
                                    src: "sendInviteResponse";
                                    logic: import("xstate").PromiseActorLogic<void, {
                                        decision: InviteResponse_Decision;
                                    }, import("xstate").EventObject>;
                                    id: string | undefined;
                                };
                                addProject: {
                                    src: "addProject";
                                    logic: import("xstate").PromiseActorLogic<string, ProjectJoinDetails, import("xstate").EventObject>;
                                    id: string | undefined;
                                };
                            }>, never, never, never, never>;
                        };
                        readonly onError: "#invite.error";
                    };
                    readonly after: {
                        readonly addProjectTimeout: {
                            readonly target: "#invite.error";
                            readonly actions: import("xstate").ActionFunction<Context, {
                                type: "ACCEPT_INVITE";
                            } | {
                                type: "CANCEL_INVITE";
                            } | {
                                type: "REJECT_INVITE";
                            } | {
                                type: "ALREADY_IN_PROJECT";
                            } | {
                                type: "ADDED_PROJECT";
                            } | {
                                type: "PEER_DISCONNECTED";
                            } | ({
                                type: "RECEIVE_PROJECT_DETAILS";
                            } & ProjectJoinDetails), {
                                type: "ACCEPT_INVITE";
                            } | {
                                type: "CANCEL_INVITE";
                            } | {
                                type: "REJECT_INVITE";
                            } | {
                                type: "ALREADY_IN_PROJECT";
                            } | {
                                type: "ADDED_PROJECT";
                            } | {
                                type: "PEER_DISCONNECTED";
                            } | ({
                                type: "RECEIVE_PROJECT_DETAILS";
                            } & ProjectJoinDetails), undefined, import("xstate").Values<{
                                sendInviteResponse: {
                                    src: "sendInviteResponse";
                                    logic: import("xstate").PromiseActorLogic<void, {
                                        decision: InviteResponse_Decision;
                                    }, import("xstate").EventObject>;
                                    id: string | undefined;
                                };
                                addProject: {
                                    src: "addProject";
                                    logic: import("xstate").PromiseActorLogic<string, ProjectJoinDetails, import("xstate").EventObject>;
                                    id: string | undefined;
                                };
                            }>, never, never, never, never>;
                        };
                    };
                };
            };
        };
        readonly canceled: {
            readonly description: "The invite has been canceled";
            readonly type: "final";
        };
        readonly rejected: {
            readonly description: "Rejected invite";
            readonly type: "final";
        };
        readonly respondedAlready: {
            readonly description: "Responded that already in project";
            readonly type: "final";
        };
        readonly joined: {
            readonly description: "Successfully joined project";
            readonly type: "final";
        };
        readonly error: {
            readonly entry: import("xstate").ActionFunction<Context, {
                type: "ACCEPT_INVITE";
            } | {
                type: "CANCEL_INVITE";
            } | {
                type: "REJECT_INVITE";
            } | {
                type: "ALREADY_IN_PROJECT";
            } | {
                type: "ADDED_PROJECT";
            } | {
                type: "PEER_DISCONNECTED";
            } | ({
                type: "RECEIVE_PROJECT_DETAILS";
            } & ProjectJoinDetails), {
                type: "ACCEPT_INVITE";
            } | {
                type: "CANCEL_INVITE";
            } | {
                type: "REJECT_INVITE";
            } | {
                type: "ALREADY_IN_PROJECT";
            } | {
                type: "ADDED_PROJECT";
            } | {
                type: "PEER_DISCONNECTED";
            } | ({
                type: "RECEIVE_PROJECT_DETAILS";
            } & ProjectJoinDetails), undefined, import("xstate").Values<{
                sendInviteResponse: {
                    src: "sendInviteResponse";
                    logic: import("xstate").PromiseActorLogic<void, {
                        decision: InviteResponse_Decision;
                    }, import("xstate").EventObject>;
                    id: string | undefined;
                };
                addProject: {
                    src: "addProject";
                    logic: import("xstate").PromiseActorLogic<string, ProjectJoinDetails, import("xstate").EventObject>;
                    id: string | undefined;
                };
            }>, never, never, never, never>;
            readonly type: "final";
            readonly description: "Error joining project";
        };
    };
    readonly output: ({ context }: {
        context: Context;
        event: import("xstate").DoneStateEvent<unknown>;
        self: import("xstate").ActorRef<import("xstate").MachineSnapshot<Context, {
            type: "ACCEPT_INVITE";
        } | {
            type: "CANCEL_INVITE";
        } | {
            type: "REJECT_INVITE";
        } | {
            type: "ALREADY_IN_PROJECT";
        } | {
            type: "ADDED_PROJECT";
        } | {
            type: "PEER_DISCONNECTED";
        } | ({
            type: "RECEIVE_PROJECT_DETAILS";
        } & ProjectJoinDetails), Record<string, import("xstate").AnyActorRef>, import("xstate").StateValue, string, unknown, any, any>, {
            type: "ACCEPT_INVITE";
        } | {
            type: "CANCEL_INVITE";
        } | {
            type: "REJECT_INVITE";
        } | {
            type: "ALREADY_IN_PROJECT";
        } | {
            type: "ADDED_PROJECT";
        } | {
            type: "PEER_DISCONNECTED";
        } | ({
            type: "RECEIVE_PROJECT_DETAILS";
        } & ProjectJoinDetails), import("xstate").AnyEventObject>;
    }) => {
        projectPublicId: string | null;
    };
}>;
export type Context = {
    error: null | Error;
    projectPublicId: null | string;
};
export type MachineSetupTypes = {
    context: Context;
    output: {
        projectPublicId: string | null;
    };
    events: StringToTaggedUnion<"ACCEPT_INVITE" | "CANCEL_INVITE" | "REJECT_INVITE" | "ALREADY_IN_PROJECT" | "ADDED_PROJECT" | "PEER_DISCONNECTED"> | ({
        type: "RECEIVE_PROJECT_DETAILS";
    } & ProjectJoinDetails);
};
import type { ProjectJoinDetails } from '../generated/rpc.js';
import { InviteResponse_Decision } from '../generated/rpc.js';
import type { StringToTaggedUnion } from '../types.js';
//# sourceMappingURL=invite-state-machine.d.ts.map