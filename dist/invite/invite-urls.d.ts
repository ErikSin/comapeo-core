/**
 * @param {string} url
 * @returns {InviteLinkParams}
 */
export function parseInviteURL(url: string): InviteLinkParams;
/**
 * @param {InviteLinkParams} opts
 * @returns {string}
 */
export function makeInviteURL(opts: InviteLinkParams): string;
/**
 * @type {Record<keyof InviteLinkParams, string>}
 */
export const URL_PARAM_MAPPINGS: Record<keyof InviteLinkParams, string>;
export const INTERNET_INVITE_PAGE: "https://a.comapeo.app/invite";
export const URL_VERSION: "1";
export type InviteLinkParams = {
    inviteIdString: string;
    swarmPublicKey: string;
    invitorName: string;
    projectName: string;
    expiresAt: number;
    roleId: RoleIdForNewInvite;
    version?: string | undefined;
};
import type { RoleIdForNewInvite } from '../roles.js';
//# sourceMappingURL=invite-urls.d.ts.map