#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/19311dc20aeb3f78988721bd9f52693f43e4a987ebf55d5c422c5c5f4db7878e/contract';
import startContract from '../../snapshots/19311dc20aeb3f78988721bd9f52693f43e4a987ebf55d5c422c5c5f4db7878e/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/7888db50f1eb2de4b7516a9244661d6fcc25e85f76024c42a71b1ada84ad0786/contract';
import endContract from '../../snapshots/7888db50f1eb2de4b7516a9244661d6fcc25e85f76024c42a71b1ada84ad0786/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'User',
        columns: [
          col('created', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('passwordHash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'Course',
        column: 'uid',
        type: 'int4',
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_email_key',
        columns: ['email'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Course',
        index: 'Course_uid_idx_47f7925b',
        columns: ['uid'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Course',
        foreignKey: {
          name: 'Course_uid_fkey',
          columns: ['uid'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
