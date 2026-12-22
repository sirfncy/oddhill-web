import sharp from 'astro/assets/services/sharp';

/** Så breda bilder behövs som mest. Bilder i Markdown skulle annars också visas i originalets storlek. */
const widest = 2560;

/**
 * Astros vanliga bildhantering med två tillägg:
 * - Stora original skalas ner till det som får plats på en skärm.
 * - Bilder som laddas vid scroll hämtas i den storlek som de visas i, i stället för i fönstrets bredd.
 * @type {typeof sharp}
 */
export default {
  ...sharp,
  validateOptions(options, config, logger) {
    if (options.width > widest) {
      options.height = Math.round((options.height * widest) / options.width);
      options.width = widest;
      options.widths = options.widths?.filter((width) => width <= widest);
    }
    return sharp.validateOptions(options, config, logger);
  },
  async getHTMLAttributes(options, config, logger) {
    const attributes = await sharp.getHTMLAttributes(options, config, logger);
    if (attributes.loading === 'lazy' && attributes.sizes) {
      // Webbläsare som inte kan "auto" läser resten: fönstret minus sidmarginalen i mobilen.
      attributes.sizes = `auto, ${attributes.sizes.replace('100vw', 'calc(100vw - 2.5rem)')}`;
    }
    return attributes;
  },
};
