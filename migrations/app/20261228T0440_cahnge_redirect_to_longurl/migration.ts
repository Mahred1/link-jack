#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/36971d0f69c38265a6b1bc506b2cd5e84658230bc37a7f3ee677085bdcb37da1/contract';
import startContract from '../../snapshots/36971d0f69c38265a6b1bc506b2cd5e84658230bc37a7f3ee677085bdcb37da1/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/5c877651e727bd3bcd45325fd8f1b640d1d46028c0ae5451a464e16fdb539dcf/contract';
import endContract from '../../snapshots/5c877651e727bd3bcd45325fd8f1b640d1d46028c0ae5451a464e16fdb539dcf/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      ...this.renameColumn({ schema: 'public', table: 'Link', column: 'redirect', to: 'longUrl' }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
