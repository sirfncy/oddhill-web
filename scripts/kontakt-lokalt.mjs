import { appendFile } from 'node:fs/promises';

/**
 * Tar emot formulären när sajten körs lokalt, så att det går att testa. Förfrågningarna sparas i
 * lokala-forfragningar.txt. På den riktiga sajten skickas formulären till PUBLIC_CONTACT_ENDPOINT i stället.
 * @type {import('astro').AstroIntegration}
 */
export const localContact = {
  name: 'kontakt-lokalt',
  hooks: {
    'astro:server:setup': ({ server, logger }) => {
      server.middlewares.use('/api/kontakt', async (request, response) => {
        let body = '';
        for await (const chunk of request) body += chunk;
        /** @type {Record<string, string>} */
        let data = {};
        try {
          data = JSON.parse(body);
        } catch {}
        if (!/^\S+@\S+$/.test(data.epost)) {
          response.statusCode = 400;
          return response.end();
        }
        const lines = Object.entries(data).map(([name, value]) => `${name}: ${value || '–'}`);
        await appendFile('lokala-forfragningar.txt', `${new Date().toLocaleString('sv-SE')}\n${lines.join('\n')}\n\n`);
        logger.info(`Ny förfrågan från ${data.epost}, sparad i lokala-forfragningar.txt`);
        response.statusCode = 204;
        response.end();
      });
    },
  },
};
