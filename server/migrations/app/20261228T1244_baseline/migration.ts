#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/19311dc20aeb3f78988721bd9f52693f43e4a987ebf55d5c422c5c5f4db7878e/contract';
import endContract from '../../snapshots/19311dc20aeb3f78988721bd9f52693f43e4a987ebf55d5c422c5c5f4db7878e/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Assessment',
        columns: [
          col('aid', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('cid', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('mark', 'float8', { codecRef: { codecId: 'pg/float8@1' } }),
          col('weight', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
        ],
        constraints: [primaryKey(['aid'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Course',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Assessment',
        index: 'Assessment_cid_idx_8aa0b8b0',
        columns: ['cid'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Assessment',
        foreignKey: {
          name: 'Assessment_cid_fkey',
          columns: ['cid'],
          references: { schema: 'public', table: 'Course', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
