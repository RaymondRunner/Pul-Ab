import { z } from 'zod'

export const querySchema = z.object({
    searchTerm: z.string()
    .trim()
    .refine((value) => value.length === 0 || value.length >= 2,
    {
    message: 'Ingresa al menos 2 caracteres para buscar',
    }),

    selectedCurrency: z.enum(['usd', 'eur', 'ars'], {
        message: 'Selecciona una moneda valida.',
    }),
})

export type QueryFormData = z.infer<typeof querySchema>