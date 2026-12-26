#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/20beffaaa752747d2845f162b0564f96ba015b4dd71feef1ea6c174efb847413/contract';
import startContract from '../../snapshots/20beffaaa752747d2845f162b0564f96ba015b4dd71feef1ea6c174efb847413/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/36971d0f69c38265a6b1bc506b2cd5e84658230bc37a7f3ee677085bdcb37da1/contract';
import endContract from '../../snapshots/36971d0f69c38265a6b1bc506b2cd5e84658230bc37a7f3ee677085bdcb37da1/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.dropNotNull({ schema: 'public', table: 'Link', column: 'updatedAt' })];
  }
}

MigrationCLI.run(import.meta.url, M);
