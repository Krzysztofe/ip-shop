import * as migration_20261228_203037 from './20261228_203037';
import * as migration_20261228_223026_add_blob_storage from './20261228_223026_add_blob_storage';

export const migrations = [
  {
    up: migration_20261228_203037.up,
    down: migration_20261228_203037.down,
    name: '20261228_203037',
  },
  {
    up: migration_20261228_223026_add_blob_storage.up,
    down: migration_20261228_223026_add_blob_storage.down,
    name: '20261228_223026_add_blob_storage'
  },
];
