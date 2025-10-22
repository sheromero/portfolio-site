import { z } from "zod";

export const listingSchema = z.object({
    externalId: z.string().nullable(),
    vin: z.string().nullable(),
    rego: z.string().nullable(),
    date: z.union([
        z
            .string()
            .datetime()
            .transform((val) => new Date(val)),
        z.date(),
    ]),
    location: z.string(),
    colour: z.string().nullable(),
    odometer: z.number().int().nonnegative(),
    saleType: z.string(),
    priceType: z.string(),
    price: z.number().nonnegative(),
    spotId: z.number().int().nonnegative().nullable(),
    redbookCode: z.string().length(8).nullable(),
    year: z.number().int().min(1900),
    make: z.string(),
    model: z.string(),
    badge: z.string().nullable(),
    series: z.string().nullable(),
    modelYear: z.string().nullable(),
    body: z.string().nullable(),
    doors: z.number().int().nonnegative().nullable(),
    seats: z.number().int().nonnegative().nullable(),
    transmission: z.string(),
    cylinders: z.number().int().nonnegative().nullable(),
    engineSizeCC: z.number().int().nonnegative().nullable(),
    drive: z.string().nullable(),
    fuel: z.string().nullable(),
    newPrice: z.number().nonnegative().nullable(),
    damage: z.boolean().nullable(),
    imageURLs: z.string().array(),
    description: z.string().nullable(),
});


export type Listing = z.infer<typeof listingSchema>;

const pipeSeparatedString = z.string().transform((s) => s.split("|"));
const uIntString = z.string().regex(/^\d+$/).transform((s) => parseInt(s));

export const searchParamsSchema = z.object({
    make: pipeSeparatedString.optional().catch(undefined),
    model: pipeSeparatedString.optional().catch(undefined),
    badge: pipeSeparatedString.optional().catch(undefined),
    series: pipeSeparatedString.optional().catch(undefined),
    minYear: uIntString.optional().catch(undefined),
    maxYear: uIntString.optional().catch(undefined),
    maxOdometer: uIntString.optional().catch(undefined),
});

export type SearchParams = z.infer<typeof searchParamsSchema>;