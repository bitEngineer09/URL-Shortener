import { eq } from 'drizzle-orm';
import {db} from '../config/db.js';
import { shortLink } from '../drizzle/schema.js';

export const loadLinks = async () => {
    const getLinks = await db.select().from(shortLink);
    return getLinks;
}

export const getLinkByShortCode = async (shortCode) => {
    const [result] = await db
        .select()
        .from(shortLink)
        .where(eq(shortLink.shortCode, shortCode));
    return result;
};

export const insertLinks = async ({url, finalShortCode}) => {
    const result = await db.insert(shortLink).values({url: url, shortCode: finalShortCode});
    return result;
}
