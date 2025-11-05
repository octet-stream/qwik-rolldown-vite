import { MikroORM } from "@mikro-orm/libsql"

import config from "./config/dev"

export const orm = await MikroORM.init(config).then(async orm => {
  const generator = orm.getSchemaGenerator()

  await generator.refreshDatabase()

  return orm
})
