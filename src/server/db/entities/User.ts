import {Entity, Property, PrimaryKey} from "@mikro-orm/libsql"

@Entity()
export class User {
  @PrimaryKey()
  id: string = crypto.randomUUID()

  @Property()
  name!: string
}
