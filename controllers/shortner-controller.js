import crypto from 'crypto';
import { loadLinks, getLinkByShortCode, insertLinks } from '../services/drizzle-shortner-sevices.js';


// Controller to show the home page
export const getShortnerPage = async (req, res) => {
    try {
        const linksArr = await loadLinks();

        const links = {};
        linksArr.forEach(link => {
            links[link.shortCode] = link.url;
        });

        return res.render('index.ejs', { links, hosts: req.get('host') })

    } catch (error) {
        console.log(error);
        return res.status(500).send('Internal server error');
    }
}



// Controller to handle creating a new short link
export const postURLShortner = async (req, res) => {
    try {
        const { url, shortCode } = req.body;
        if (!url || url.trim() === '') {
            return res.status(400).send('URL is required');
        }
        const finalShortCode = shortCode || crypto.randomBytes(4).toString('hex');
        const existingLink = await getLinkByShortCode(finalShortCode);
        if (existingLink) return res.status(400).send('Shortcode already exists. Choose another.');

        await insertLinks({ url, finalShortCode });
        res.redirect('/');

    } catch (error) {
        console.log(error);
        res.status(500).send('Internal Server Error');
    }
}


// Controller to redirect short links to their original URLs
export const redirectToShortLink = async (req, res) => {
    try {
        const { shortCode } = req.params;
        const link = await getLinkByShortCode(shortCode);
        if (!link) return res.redirect('/404');

        return res.redirect(link.url);

    } catch (error) {
        console.log(error);
        res.status(500).send('Internal Server error');
    }
}
