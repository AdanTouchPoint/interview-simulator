import type { CollectionConfig } from 'payload'

export const Sessions: CollectionConfig = {
    slug: 'sessions',
    fields: [
        {
            name: 'nombre',
            type: 'text',
        },
        {
            name: 'empresa',
            type: 'text',
        },
        {
            name: 'cargo',
            type: 'text',
        },
        {
            name: 'sector',
            type: 'text',
        },
        {
            name: 'logs',
            type: 'textarea',
        },
        {
            name: "mediaId",
            type: "relationship",
            relationTo: "media"

        }
    ],
}
