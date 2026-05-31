import { db } from './schema'

const migrations: Record<number, () => Promise<void>> = {
  // Future migrations go here:
  // 2: async () => {
  //   await db.version(2).stores({
  //     products: '++id, &sku, &barcode, name_bn, name_en, supplier_id, store_id',
  //   })
  // },
}

export async function runMigrations(): Promise<void> {
  const storedVersion = localStorage.getItem('easyshop_db_version')
  const currentVersion = db.verno

  if (storedVersion) {
    const version = parseInt(storedVersion, 10)
    for (let v = version + 1; v <= currentVersion; v++) {
      if (migrations[v]) {
        await migrations[v]()
      }
    }
  }

  localStorage.setItem('easyshop_db_version', currentVersion.toString())
}
