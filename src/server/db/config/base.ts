import {resolve} from "node:path"

import {Migrator} from "@mikro-orm/migrations"
import {defineConfig} from "@mikro-orm/core"

import * as entities from "../entities/User"

export default defineConfig({
  dbName: resolve("data.sqlite3"),
  ensureDatabase: true,
  extensions: [Migrator],
  entities: Object.values(entities)
})
