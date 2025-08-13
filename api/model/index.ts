import { SchemaDefinition as def } from '@contember/schema-definition'

export class Something {
    value = def.intColumn()
}

@def.View(`
    SELECT
        1 AS temporary_disable_views_workaround
    WHERE false
`)
export class SomethingView {
    id = def.uuidColumn().unique()
    value = def.stringColumn()
}