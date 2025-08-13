import { SchemaDefinition as def } from '@contember/schema-definition'

export class Something {
    value = def.intColumn()
}

@def.View(`
    SELECT
        something.id,
        something.value::text AS value
    FROM something
`)
export class SomethingView {
    id = def.uuidColumn().unique()
    value = def.stringColumn()
}