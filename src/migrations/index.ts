import * as migration_20261124_171550_initial from './20261124_171550_initial';
import * as migration_20261206_201535_lagerbuch from './20261206_201535_lagerbuch';
import * as migration_20261206_222627_programm_termine from './20261206_222627_programm_termine';
import * as migration_20261213_151338_neuigkeiten from './20261213_151338_neuigkeiten';
import * as migration_20261213_223905_apple_stil from './20261213_223905_apple_stil';
import * as migration_20261215_155550_steckbrief from './20261215_155550_steckbrief';
import * as migration_20261226_204642_im_gruenen from './20261226_204642_im_gruenen';
import * as migration_20261226_222351_eckdaten from './20261226_222351_eckdaten';
import * as migration_20261227_172847_lagerplan_entfernen_gruppenfoto from './20261227_172847_lagerplan_entfernen_gruppenfoto';
import * as migration_20261230_125000_startseite_wiederherstellen from './20261230_125000_startseite_wiederherstellen';

export const migrations = [
  {
    up: migration_20261124_171550_initial.up,
    down: migration_20261124_171550_initial.down,
    name: '20261124_171550_initial',
  },
  {
    up: migration_20261206_201535_lagerbuch.up,
    down: migration_20261206_201535_lagerbuch.down,
    name: '20261206_201535_lagerbuch',
  },
  {
    up: migration_20261206_222627_programm_termine.up,
    down: migration_20261206_222627_programm_termine.down,
    name: '20261206_222627_programm_termine',
  },
  {
    up: migration_20261213_151338_neuigkeiten.up,
    down: migration_20261213_151338_neuigkeiten.down,
    name: '20261213_151338_neuigkeiten',
  },
  {
    up: migration_20261213_223905_apple_stil.up,
    down: migration_20261213_223905_apple_stil.down,
    name: '20261213_223905_apple_stil',
  },
  {
    up: migration_20261215_155550_steckbrief.up,
    down: migration_20261215_155550_steckbrief.down,
    name: '20261215_155550_steckbrief',
  },
  {
    up: migration_20261226_204642_im_gruenen.up,
    down: migration_20261226_204642_im_gruenen.down,
    name: '20261226_204642_im_gruenen',
  },
  {
    up: migration_20261226_222351_eckdaten.up,
    down: migration_20261226_222351_eckdaten.down,
    name: '20261226_222351_eckdaten',
  },
  {
    up: migration_20261227_172847_lagerplan_entfernen_gruppenfoto.up,
    down: migration_20261227_172847_lagerplan_entfernen_gruppenfoto.down,
    name: '20261227_172847_lagerplan_entfernen_gruppenfoto'
  },
  {
    up: migration_20261230_125000_startseite_wiederherstellen.up,
    down: migration_20261230_125000_startseite_wiederherstellen.down,
    name: '20261230_125000_startseite_wiederherstellen',
  },
];
