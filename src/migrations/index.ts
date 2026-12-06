import * as migration_20261124_171550_initial from './20261124_171550_initial';
import * as migration_20261206_201535_lagerbuch from './20261206_201535_lagerbuch';

export const migrations = [
  {
    up: migration_20261124_171550_initial.up,
    down: migration_20261124_171550_initial.down,
    name: '20261124_171550_initial',
  },
  {
    up: migration_20261206_201535_lagerbuch.up,
    down: migration_20261206_201535_lagerbuch.down,
    name: '20261206_201535_lagerbuch'
  },
];
