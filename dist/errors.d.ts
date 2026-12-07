/**
 * @param {unknown} err
 * @returns {null}
 */
export function nullIfNotFound(err: unknown): null;
/**
 * If the argument is an `Error` instance, return its `code` property if it is a string.
 * Otherwise, returns `undefined`.
 *
 * @param {unknown} maybeError
 * @returns {undefined | string}
 * @example
 * try {
 *   // do something
 * } catch (err) {
 *   console.error(getErrorCode(err))
 * }
 */
export function getErrorCode(maybeError: unknown): undefined | string;
/**
 * Throw an UnexpectedErrorTypeError if this is not a standard error
 * @param {Error & {status?: number, code?: string} | any} err
 * @returns {KnownError}
 */
export function ensureKnownError(err: (Error & {
    status?: number;
    code?: string;
}) | any): KnownError;
/**
 * @typedef {Error & {status: number, code: string}} KnownError
 */
export const NotFoundError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "NOT_FOUND_ERROR";
    readonly message: "Not found";
    readonly status: 404;
}>;
export const AlreadyJoinedError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "ALREADY_JOINED_ERROR";
    readonly message: "Already joined a project";
    readonly status: 409;
}>;
export const InviteSendError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVITE_SEND_ERROR";
    readonly message: "Failed to send invite";
    readonly status: 500;
}>;
export const InviteAbortedError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVITE_ABORTED_ERROR";
    readonly message: "Invite aborted";
    readonly status: 499;
}>;
export const ProjectDetailsSendFailError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "PROJECT_DETAILS_SEND_FAIL_ERROR";
    readonly message: "Failed to send project details";
    readonly status: 500;
}>;
export const RPCDisconnectBeforeSendingError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "RPC_DISCONNECT_BEFORE_SENDING_ERROR";
    readonly message: "RPC disconnected before sending request";
    readonly status: 499;
}>;
export const RPCDisconnectBeforeAckError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "RPC_DISCONNECT_BEFORE_ACK_ERROR";
    readonly message: "RPC disconnected before receiving acknowledgement for {type}";
    readonly status: 499;
}>;
export const MapShareNotSupportedByPeerError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "MAP_SHARE_NOT_SUPPORTED_BY_PEER";
    readonly message: "This peer does not support map share requests";
    readonly status: 405;
}>;
export const TimeoutError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "TIMEOUT_ERROR";
    readonly message: "Operation timed out";
    readonly status: 504;
}>;
export const UnsupportedMimeTypeError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "UNSUPPORTED_MIME_TYPE_ERROR";
    readonly message: "Unsupported mimeType: {mimeType}";
    readonly status: 415;
}>;
export const InvalidCoreOwnershipError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_CORE_OWNERSHIP_ERROR";
    readonly message: "Invalid coreOwnership record";
    readonly status: 400;
}>;
export const EmptyVariantsArrayError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "EMPTY_VARIANTS_ARRAY_ERROR";
    readonly message: "Empty variants array";
    readonly status: 400;
}>;
export const NoVariantsExistError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "NO_VARIANTS_EXIST_ERROR";
    readonly message: "No variants exist";
    readonly status: 404;
}>;
export const NoVariantsForMimeTypeError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "NO_VARIANTS_FOR_MIME_TYPE_ERROR";
    readonly message: "No variants with desired mime type {wantedMimeType} exist";
    readonly status: 404;
}>;
export const EmptyIconPathError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "EMPTY_ICON_PATH_ERROR";
    readonly message: "IconId, size, and extension cannot be empty strings";
    readonly status: 400;
}>;
export const InvalidPixelDensityError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_PIXEL_DENSITY_ERROR";
    readonly message: "Invalid pixel density: {pixelDensity}";
    readonly status: 400;
}>;
export const IconNotFoundError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "ICON_NOT_FOUND_ERROR";
    readonly message: "Icon {iconName} not found in import file";
    readonly status: 404;
}>;
export const KeyNotFoundError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "KEY_NOT_FOUND_ERROR";
    readonly message: "Key {key} not found in map";
    readonly status: 404;
}>;
export const ProjectExistsError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "PROJECT_EXISTS_ERROR";
    readonly message: "Project with ID {projectPublicId} already exists";
    readonly status: 409;
}>;
export const FailedToSetIsArchiveDeviceError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "FAILED_TO_SET_IS_ARCHIVE_DEVICE_ERROR";
    readonly message: "Failed to set isArchiveDevice";
    readonly status: 500;
}>;
export const EncryptionKeysNotFoundError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "ENCRYPTION_KEYS_NOT_FOUND_ERROR";
    readonly message: "EncryptionKeys should not be undefined";
    readonly status: 400;
}>;
export const RoleAssignError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "ROLE_ASSIGN_ERROR";
    readonly message: "{message}";
    readonly status: 403;
}>;
export const UnsupportedAttachmentTypeError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "UNSUPPORTED_ATTACHMENT_TYPE_ERROR";
    readonly message: "Cannot fetch URL for attachment type \"{attachmentType}\"";
    readonly status: 415;
}>;
export const UnexpectedEndOfStreamError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "UNEXPECTED_END_OF_STREAM_ERROR";
    readonly message: "Entries stream ended unexpectedly";
    readonly status: 499;
}>;
export const DriveNotFoundError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "DRIVE_NOT_FOUND_ERROR";
    readonly message: "Drive not found: {driveId}";
    readonly status: 404;
}>;
export const BlobsNotFoundError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "BLOBS_NOT_FOUND_ERROR";
    readonly message: "HyperBlobs not found for drive: {driveId}";
    readonly status: 404;
}>;
export const BlobReadError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "BLOB_READ_ERROR";
    readonly message: "Unable to find blob data at {path}";
    readonly status: 404;
}>;
export const MigrationError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "MIGRATION_ERROR";
    readonly message: "Unable to complete Drizzle Database migration";
    readonly status: 500;
}>;
export const GeoJSONExportError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "GEOJSON_EXPORT_ERROR";
    readonly message: "Unable to export GeoJSON file";
    readonly status: 500;
}>;
export const MissingWriterError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "MISSING_WRITER_ERROR";
    readonly message: "Could not find a writer for the {namespace} namespace";
    readonly status: 404;
}>;
export const UnsupportedCorestoreOptsError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "UNSUPPORTED_CORESTORE_OPTS_ERROR";
    readonly message: "Unsupported corestore.get() with opts: {opts}";
    readonly status: 400;
}>;
export const InvalidBitfieldError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_BITFIELD_ERROR";
    readonly message: "Invalid RLE bitfield";
    readonly status: 400;
}>;
export const InvalidDocSchemaError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_DOC_SCHEMA_ERROR";
    readonly message: "Schema '{schemaName}' is not allowed in namespace '{namespace}'";
    readonly status: 403;
}>;
export const UnexpectedDocSchemaError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "UNEXPECTED_DOC_SCHEMA_ERROR";
    readonly message: "Expected {expectedSchema} but got {gotSchema}";
    readonly status: 403;
}>;
export const WriterCoreNotReadyError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "WRITER_CORE_NOT_READY_ERROR";
    readonly message: "Writer core is not ready";
    readonly status: 503;
}>;
export const InvalidVersionIdError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_VERSION_ID_ERROR";
    readonly message: "Invalid versionId";
    readonly status: 404;
}>;
export const InvalidDocFormatError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_DOC_FORMAT_ERROR";
    readonly message: "Invalid value: {value}";
    readonly status: 400;
}>;
export const DocAlreadyExistsError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "DOC_ALREADY_EXISTS_ERROR";
    readonly message: "Doc with docId {docId} already exists";
    readonly status: 409;
}>;
export const DocAlreadyDeletedError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "DOC_ALREADY_DELETED_ERROR";
    readonly message: "Doc already deleted";
    readonly status: 409;
}>;
export const InvalidDocError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_DOC_ERROR";
    readonly message: "Updated docs must have the same docId and schemaName";
    readonly status: 400;
}>;
export const ServerNotListeningError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "SERVER_NOT_LISTENING_ERROR";
    readonly message: "Server is not listening on a port";
    readonly status: 503;
}>;
export const UnsupportedVariantError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "UNSUPPORTED_VARIANT_ERROR";
    readonly message: "Unsupported variant \"{variant}\" for {type}";
    readonly status: 400;
}>;
export const BlobStoreEntryNotFoundError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "BLOB_STORE_ENTRY_NOT_FOUND_ERROR";
    readonly message: "Blob store entry not found";
    readonly status: 404;
}>;
export const BlobNotFoundError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "BLOB_NOT_FOUND_ERROR";
    readonly message: "Blob not found";
    readonly status: 404;
}>;
export const BlobNotAvailableError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "BLOB_NOT_AVAILABLE_ERROR";
    readonly message: "Blob is not fully available locally";
    readonly status: 404;
}>;
export const InvalidIconSizeError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_ICON_SIZE_ERROR";
    readonly message: "{value} is not a valid icon size";
    readonly status: 400;
}>;
export const InvalidIconPixelDensityError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_ICON_PIXEL_DENSITY_ERROR";
    readonly message: "Invalid icon pixel density: {density}";
    readonly status: 400;
}>;
export const FailedToGetStyleError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "FAILED_TO_GET_STYLE_ERROR";
    readonly message: "Failed to get style from {href}";
    readonly status: 500;
}>;
export const UnknownSchemaError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "UNKNOWN_SCHEMA_ERROR";
    readonly message: "IndexWriter doesn't know a schema named \"{schemaName}\"";
    readonly status: 400;
}>;
export const InvalidLanguageTagError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_LANGUAGE_TAG_ERROR";
    readonly message: "Invalid BCP 47 language tag: {languageTag}";
    readonly status: 400;
}>;
export const DuplicateKeyError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "DUPLICATE_KEY_ERROR";
    readonly message: "Duplicate key: {key}";
    readonly status: 409;
}>;
export const InvalidComapeoSchemaFormatError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_COMAPEO_SCHEMA_FORMAT_ERROR";
    readonly message: "Cannot process JSONSchema from @comapeo/schema for {tableName} SQL table: {reason}";
    readonly status: 400;
}>;
export const InvalidBitfieldIndexError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_BITFIELD_INDEX_ERROR";
    readonly message: "Index is not a multiple of 32";
    readonly status: 400;
}>;
export const InvalidUrlError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_URL";
    readonly message: "Invalid URL provided";
    readonly status: 400;
}>;
export const AlreadyBlockedError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "ALREADY_BLOCKED_ERROR";
    readonly message: "Member already blocked";
    readonly status: 403;
}>;
export const CannotBlockSelfError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "CANNOT_BLOCK_SELF_ERROR";
    readonly message: "You cannot block yourself from a project, leave the project instead";
    readonly status: 403;
}>;
export const DeviceIdNotForServerError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "DEVICE_ID_NOT_FOR_SERVER_ERROR";
    readonly message: "DeviceId {deviceId} is not for a server peer";
    readonly status: 403;
}>;
export const IncompleteProjectDataError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INCOMPLETE_PROJECT_DATA_ERROR";
    readonly message: "Project must have name to add server peer";
    readonly status: 400;
}>;
export const NetworkError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "NETWORK_ERROR";
    readonly message: "Network error";
    readonly status: 502;
}>;
export const InvalidServerResponseError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_SERVER_RESPONSE";
    readonly message: "Invalid Server Response";
    readonly status: 502;
}>;
export const ProjectNotInAllowlistError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "PROJECT_NOT_IN_SERVER_ALLOWLIST";
    readonly message: "The server only allows specific projects to be added, and this isn't one of them";
    readonly status: 403;
}>;
export const ServerTooManyProjectsError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "SERVER_HAS_TOO_MANY_PROJECTS";
    readonly message: "The server limits the number of projects it can have and it's at the limit";
    readonly status: 429;
}>;
export const MissingOwnDeviceInfoError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "MISSING_OWN_DEVICE_INFO_ERROR";
    readonly message: "Own device information is missing";
    readonly status: 400;
}>;
export const CategoryFileNotFoundError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "CATEGORY_FILE_NOT_FOUND_ERROR";
    readonly message: "Category file not found at {filePath}";
    readonly status: 404;
}>;
export const MultipleCategoryImportsError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "MULTIPLE_CATEGORY_IMPORTS_ERROR";
    readonly message: "Cannot run multiple category imports at the same time";
    readonly status: 409;
}>;
export const UnknownPeerError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "UNKNOWN_PEER_ERROR";
    readonly message: "Unknown peer {deviceId}";
    readonly status: 404;
}>;
export const PeerDisconnectedError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "PEER_DISCONNECTED_ERROR";
    readonly message: "Peer disconnected";
    readonly status: 504;
}>;
export const PeerFailedConnectionError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "PEER_FAILED_CONNECTION_ERROR";
    readonly message: "Peer failed to connect before disconnect was called";
    readonly status: 408;
}>;
export const UnknownError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "UNKNOWN_ERROR";
    readonly message: "An unexpected error type occurred: {err}";
    readonly status: 500;
}>;
export const ExhaustivenessError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "EXHAUSTIVENESS_ERROR";
    readonly message: "Exhaustiveness check failed. {value} should be impossible";
    readonly status: 500;
}>;
export const ProjectLeftError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "PROJECT_LEFT_ERROR";
    readonly message: "Project has been left";
    readonly status: 403;
}>;
export const PeerNotFoundError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "PEER_NOT_FOUND_ERROR";
    readonly message: "Peer not found";
    readonly status: 404;
}>;
export const InvalidMapShareError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_MAP_SHARE_ERROR";
    readonly message: "{message}";
    readonly status: 400;
}>;
export const InvalidMapShareReceiverError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_MAP_SHARE_RECEIVER_ERROR";
    readonly message: "Got map share intended for a different peer";
    readonly status: 400;
}>;
export const InvalidResponseBodyError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_RESPONSE_BODY_ERROR";
    readonly message: "Response body is not valid";
    readonly status: 400;
}>;
export const InvalidInviteError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_INVITE_ERROR";
    readonly message: "{message}";
    readonly status: 400;
}>;
export const ConnectionLostError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "CONNECTION_LOST_ERROR";
    readonly message: "Connection to the inviter was lost";
    readonly status: 502;
}>;
export const InviteConnectionError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVITE_CONNECTION_ERROR";
    readonly message: "Network error during invite join";
    readonly status: 502;
}>;
export const InviteNotFoundError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVITE_NOT_FOUND_ERROR";
    readonly message: "Cannot find invite {inviteId}";
    readonly status: 404;
}>;
export const AlreadyInvitingError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "ALREADY_INVITING_ERROR";
    readonly message: "Already invited this device ID";
    readonly status: 409;
}>;
export const InvalidRoleIDForNewInviteError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_ROLE_ID_FOR_NEW_INVITE_ERROR";
    readonly message: "Invalid role ID for new invite: {roleId}";
    readonly status: 400;
}>;
export const InvalidProjectNameError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_PROJECT_NAME_ERROR";
    readonly message: "Project must have a name to invite people";
    readonly status: 400;
}>;
export const InvalidProjectKeyError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_PROJECT_KEY_ERROR";
    readonly message: "Project owner core public key must be 32-byte buffer";
    readonly status: 400;
}>;
export const InvalidProjectSecretKeyError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_PROJECT_SECRET_KEY_ERROR";
    readonly message: "Project owner core secret key must be 64-byte buffer";
    readonly status: 400;
}>;
export const InvalidProjectJoinDetailsError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_PROJECT_JOIN_DETAILS_ERROR";
    readonly message: "{message}";
    readonly status: 400;
}>;
export const UnexpectedError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "UNEXPECTED_ERROR";
    readonly message: "An unexpected error occurred";
    readonly status: 500;
}>;
export const AutoStopTimeoutError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "AUTO_STOP_TIMEOUT_ERROR";
    readonly message: "Auto-stop timeout must be Infinity or a positive integer between 0 and the largest 32-bit signed integer";
    readonly status: 400;
}>;
export const MissingDiscoveryKeyError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "MISSING_DISCOVERY_KEY_ERROR";
    readonly message: "Core should have a discovery key";
    readonly status: 400;
}>;
export const InvalidDrizzleQueryResultError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_DRIZZLE_QUERY_RESULT_ERROR";
    readonly message: "Expected query to return proper result";
    readonly status: 400;
}>;
export const InvalidDrizzleJournalError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_DRIZZLE_JOURNAL_ERROR";
    readonly message: "Invalid journal";
    readonly status: 400;
}>;
export const InvalidIdentityProofError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_IDENTITY_PROOF_ERROR";
    readonly message: "Invalid identity proof";
    readonly status: 400;
}>;
export const AuthProtocolVersionMismatchError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "AUTH_PROTOCOL_VERSION_MISMATCH_ERROR";
    readonly message: "Peer is running an incompatible protocol version";
    readonly status: 426;
}>;
export const InvalidInternetInviteURLError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_INTERNET_INVITE_URL_ERROR";
    readonly message: "Invalid internet invite URL";
    readonly status: 400;
}>;
export const InviteAlreadyRedeemedError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVITE_ALREADY_REDEEMED_ERROR";
    readonly message: "Invite already redeemed";
    readonly status: 409;
}>;
export const UnknownInviteIDRedeemAttemptError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "UNKNOWN_INVITE_ID_REDEEM_ATTEMPT_ERROR";
    readonly message: "Unknown invite ID redeem attempt";
    readonly status: 404;
}>;
export const InviteNotYetRedeemedError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVITE_NOT_YET_REDEEMED_ERROR";
    readonly message: "Cannot yet accept: Invite not yet redeemed";
    readonly status: 400;
}>;
export const PeerDisconnectedSinceRedeemingInviteError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "PEER_DISCONNECTED_SINCE_REDEEMING_INVITE_ERROR";
    readonly message: "Peer disconnected since redeeming invite";
    readonly status: 408;
}>;
export const UnknownInviteIDError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "UNKNOWN_INVITE_ID_ERROR";
    readonly message: "Unknown invite ID";
    readonly status: 404;
}>;
export const MissingInviteURLParameter: import("custom-error-creator").ErrorConstructor<{
    readonly code: "MISSING_INVITE_URL_PARAMETER";
    readonly message: "Invite URL is missing the {paramName} parameter";
    readonly status: 400;
}>;
export const InvalidInviteURLKeyParameterError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_INVITE_URL_KEY_PARAMETER_ERROR";
    readonly message: "Invite URL key parameter \"{paramName}\" must be 32 bytes after decoding, got {byteLength} bytes";
    readonly status: 400;
}>;
export const InvalidInviteURLVersion: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_INVITE_URL_VERSION";
    readonly message: "Invite URL version is {version}, but we only support {expected}";
    readonly status: 400;
}>;
export const InvalidInviteURLRoleError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_INVITE_URL_ROLE";
    readonly message: "Invalid URL role parameter {value}";
    readonly status: 400;
}>;
export const InviteLinkAlreadyExistsError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVITE_LINK_ALREADY_EXISTS_ERROR";
    readonly message: "Invite link with ID {inviteId} already exists";
    readonly status: 409;
}>;
export const InviteDeniedByInviterError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVITE_DENIED_BY_INVITER_ERROR";
    readonly message: "Invitation denied by project inviter";
    readonly status: 403;
}>;
export const JoinProjectCancelledError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "JOIN_PROJECT_CANCELLED_ERROR";
    readonly message: "Join project was cancelled";
    readonly status: 499;
}>;
export const InitialSyncFailedError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INITIAL_SYNC_FAILED_ERROR";
    readonly message: "Failed to perform initial sync with peers";
    readonly status: 409;
}>;
export const InviteExpiredError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVITE_EXPIRED_ERROR";
    readonly message: "Invite link has expired";
    readonly status: 400;
}>;
export const ExistingJoinRequestError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "EXISTING_JOIN_REQUEST_ERROR";
    readonly message: "A join request for this invite already exists: {inviteId}";
    readonly status: 409;
}>;
export const JoinRequestNotFoundError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "JOIN_REQUEST_NOT_FOUND_ERROR";
    readonly message: "Join request not found: {inviteId}";
    readonly status: 404;
}>;
export const SwarmNotInitializedError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "SWARM_NOT_INITIALIZED_ERROR";
    readonly message: "Swarm not initialized";
    readonly status: 503;
}>;
export const InvalidInviteLinkRoleIdError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_INVITE_LINK_ROLE_ID_ERROR";
    readonly message: "Invalid roleId in database: {roleId}";
    readonly status: 500;
}>;
export const SyncTimeoutError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "SYNC_TIMEOUT_ERROR";
    readonly message: "Sync timeout";
    readonly status: 408;
}>;
export const NoPeersForInitialSyncError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "NO_PEERS_FOR_INITIAL_SYNC_ERROR";
    readonly message: "No peers found to do initial sync with";
    readonly status: 404;
}>;
export const InvalidSyncTimeoutsError: import("custom-error-creator").ErrorConstructor<{
    readonly code: "INVALID_SYNC_TIMEOUTS_ERROR";
    readonly message: "initialPeerWaitMs ({initialPeerWaitMs}) must not be greater than timeoutMs ({timeoutMs})";
    readonly status: 400;
}>;
export type KnownError = Error & {
    status: number;
    code: string;
};
//# sourceMappingURL=errors.d.ts.map