import { appendFile } from 'node:fs/promises';

const fields = { namn: 'Namn', epost: 'E-post', telefon: 'Telefon', meddelande: 'Meddelande' };

/**
 * Tar emot kontaktformuläret när sajten körs lokalt, så att det går att testa. Förfrågningarna sparas i
 * lokala-forfragningar.txt. På den riktiga sajten skickas formuläret till PUBLIC_CONTACT_ENDPOINT i stället.
 * @type {import('astro').AstroIntegration}
 */
export const localContact = {
  name: 'kontakt-lokalt',
  hooks: {
    'astro:server:setup': ({ server, logger }) => {
      server.middlewares.use('/api/kontakt', async (request, response) => {
        let body = '';
        for await (const chunk of request) body += chunk;
        /** @type {Record<string, unknown>} */
        let data = {};
        try {
          data = JSON.parse(body);
        } catch {}
        const text = (/** @type {string} */ name) => String(data[name] ?? '').trim();
        if (!text('namn') || !text('meddelande') || !/^\S+@\S+$/.test(text('epost'))) {
          response.statusCode = 400;
          return response.end();
        }
        const lines = Object.entries(fields).map(([name, label]) => `${label}: ${text(name) || '–'}`);
        await appendFile('lokala-forfragningar.txt', `${new Date().toLocaleString('sv-SE')}\n${lines.join('\n')}\n\n`);
        logger.info(`Ny förfrågan från ${text('namn')}, sparad i lokala-forfragningar.txt`);
        response.statusCode = 204;
        response.end();
      });
    },
  },
};
