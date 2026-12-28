#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/5c877651e727bd3bcd45325fd8f1b640d1d46028c0ae5451a464e16fdb539dcf/contract';
import startContract from '../../snapshots/5c877651e727bd3bcd45325fd8f1b640d1d46028c0ae5451a464e16fdb539dcf/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/c2279b2fad164ad58b348374bc3f1b5aacb54691a549c60ce3f8d9543b511387/contract';
import endContract from '../../snapshots/c2279b2fad164ad58b348374bc3f1b5aacb54691a549c60ce3f8d9543b511387/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.alterColumnType({ schema: 'public', table: 'Link', column: 'id', type: 'int4' }),
      this.setDefault({
        schema: 'public',
        table: 'Link',
        column: col('id', 'int4', {
          default: fn(sql`autoincrement()`),
          codecRef: { codecId: 'pg/int4@1' },
        }),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
