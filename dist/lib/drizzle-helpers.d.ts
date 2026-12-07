/**
 * @internal
 * @typedef {'initialized database' | 'migrated' | 'no migration'} MigrationResult
 */
/**
 * Migrate db with optional JS migration functions for each migration step.
 * Useful if some code needs to run for a particular migration step, to avoid
 * running it unnecessarily for every new instance.
 *
 * Returns what happened during migration; did a migration occur?
 *
 * @param {BetterSQLite3Database} db
 * @param {object} options
 * @param {string} options.migrationsFolder
 * @param {Record<string, (db: BetterSQLite3Database) => void>} [options.migrationFns]
 * @returns {MigrationResult}
 */
export function migrate(db: BetterSQLite3Database, { migrationsFolder, migrationFns }: {
    migrationsFolder: string;
    migrationFns?: Record<string, (db: BetterSQLite3Database) => void> | undefined;
}): MigrationResult;
export type MigrationResult = "initialized database" | "migrated" | "no migration";
import type { BetterSQLite3Database } from 'drizzle-orm/better-sqlite3';
//# sourceMappingURL=drizzle-helpers.d.ts.map