#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/20beffaaa752747d2845f162b0564f96ba015b4dd71feef1ea6c174efb847413/contract';
import endContract from '../../snapshots/20beffaaa752747d2845f162b0564f96ba015b4dd71feef1ea6c174efb847413/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/64d4b64f45a5eed5da75f456d92729b2412d5c23b7d6f01bafaa8bdb542016de/contract';
import startContract from '../../snapshots/64d4b64f45a5eed5da75f456d92729b2412d5c23b7d6f01bafaa8bdb542016de/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'Link',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('redirect', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
