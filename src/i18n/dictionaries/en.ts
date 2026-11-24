/**
 * English text for every translated page. The other languages copy this shape exactly
 * (TypeScript checks it).
 *
 * Writing rules:
 * - Very easy words and short sentences.
 * - {name} placeholders are filled in by the code. Keep them as they are.
 * - In "rich" strings: **bold**, *italic*, [link text](/path). Keep the paths in English.
 */
const en = {
  meta: {
    /** Full <title> of the homepage. */
    title: "Lorem Ipsum Generator – Loremly",
    description:
      "Generate lorem ipsum and placeholder text by paragraphs, sentences, words, list items or exact characters. Export to HTML, Markdown, JSON or JSX, pick a theme, share a link, or use the free API.",
  },

  /** Strings used by interactive parts of the page (sent to the browser). */
  ui: {
    nav: {
      generator: "Generator",
      images: "Images",
      allGenerators: "All Generators",
      api: "API",
      whatIs: "What Is Lorem Ipsum?",
      blog: "Blog",
    },
    header: {
      home: "Loremly home",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      mainMenu: "Main",
      language: "Language",
      englishOnly: "This page is in English only.",
    },
    theme: {
      toLight: "Switch to light theme",
      toDark: "Switch to dark theme",
      toggle: "Toggle theme",
    },
    toast: {
      copyFailed: "Copy failed. Select the text manually.",
      downloaded: "Downloaded {file}",
      linkCopied: "Link copied. It opens this exact text.",
      linkInBar: "Link added to the address bar",
      urlCopied: "Image URL copied",
      htmlCopied: "HTML copied",
      markdownCopied: "Markdown copied",
    },
    generator: {
      label: "Lorem Ipsum generator",
      quickStart: "Quick start",
      whatDoYouNeed: "What do you need?",
      whatToGenerate: "What to generate",
      countLabel: {
        paragraphs: "Number of paragraphs",
        sentences: "Number of sentences",
        words: "Number of words",
        lists: "Number of list items",
        characters: "Number of characters",
      },
      decrease: "Decrease",
      increase: "Increase",
      quick: "Quick:",
      textStyle: "Text style",
      yourWords: "Your words",
      yourWordsHint: "separate with spaces or commas",
      yourWordsPlaceholder: "apple, river, cloud, story…",
      length: "Length",
      startWithLorem: "Start with “Lorem ipsum…”",
      startWithClassic: "Start with the classic opening line",
      moreOptions: "More options",
      nOn: "{n} on",
      numberedList: "Numbered list",
      addElements: "Add HTML elements to the paragraphs:",
      format: "Format",
      download: "Download",
      shareLink: "Copy share link",
      newText: "New text",
      copy: "Copy",
      copied: "Copied!",
      preview: "Preview",
      code: "Code",
      generatedText: "Generated text",
      words: "words",
      characters: "characters",
    },
    units: {
      paragraphs: "Paragraphs",
      sentences: "Sentences",
      words: "Words",
      lists: "Lists",
      characters: "Characters",
    },
    lengths: { short: "Short", medium: "Medium", long: "Long", mixed: "Mixed" },
    formats: { text: "Text", html: "HTML", markdown: "Markdown", json: "JSON", jsx: "JSX" },
    formatTitles: { text: "Plain text", html: "HTML", markdown: "Markdown", json: "JSON", jsx: "JSX" },
    elements: {
      headings: "Headings",
      emphasis: "Bold & italic",
      links: "Links",
      ul: "Bulleted list",
      ol: "Numbered list",
      blockquote: "Blockquote",
      code: "Code block",
      table: "Table",
    },
    flavors: {
      latin: { name: "Classic Lorem Ipsum", description: "The industry-standard pseudo-Latin filler text." },
      cicero: { name: "Cicero (original)", description: "Vocabulary from Cicero's De Finibus, the source of Lorem Ipsum." },
      english: { name: "Readable English", description: "Natural-sounding English sentences for realistic copy reviews." },
      corporate: { name: "Corporate", description: "Buzzword-heavy business speak for decks and dashboards." },
      tech: { name: "Tech & Startup", description: "Developer and product jargon for SaaS mockups." },
      foodie: { name: "Foodie", description: "Delicious menu-style filler for restaurants and recipes." },
      space: { name: "Space", description: "Cosmic vocabulary for sci-fi and aerospace projects." },
      custom: { name: "Custom words", description: "Generate from your own vocabulary." },
    },
    quickPresets: {
      blog: "Blog post",
      meta: "Meta description",
      headline: "Headline",
      bullets: "Bullet list",
    },
    images: {
      label: "Placeholder image generator",
      imageType: "Image type",
      photo: "Photo",
      illustration: "Illustration",
      solid: "Solid color",
      size: "Size",
      max: "max {n} px",
      width: "Width",
      height: "Height",
      sizePresets: {
        square: "Square",
        landscape: "Landscape",
        portrait: "Portrait",
        banner: "Banner",
        social: "Social share",
        thumbnail: "Thumbnail",
        avatar: "Avatar",
      },
      category: "Category",
      any: "Any",
      categories: {
        nature: "Nature",
        ocean: "Ocean",
        city: "City",
        architecture: "Architecture",
        food: "Food",
        animals: "Animals",
        flowers: "Flowers",
        forest: "Forest",
      },
      style: "Style",
      mix: "Mix",
      styles: { landscape: "Landscape", gradient: "Gradient", soft: "Soft", waves: "Waves", shapes: "Shapes" },
      whichPicture: "Which picture",
      same: "Same every time",
      sameTitle: "Same picture every time",
      random: "Random",
      randomTitle: "New picture on every load",
      seedWord: "Seed word",
      seedPlaceholder: "any word, e.g. beach",
      tryAnother: "Try another picture",
      sameHelp: "The same word always gives the same picture.",
      randomHelp: "Every page load shows a different picture.",
      blackWhite: "Black & white",
      blur: "Blur",
      off: "off",
      fileType: "File type",
      background: "Background",
      textColor: "Text color",
      backgroundHex: "Background hex",
      textHex: "Text hex",
      labelField: "Label",
      labelHint: "leave empty to show the size",
      download: "Download",
      newPicture: "New picture",
      loading: "Loading…",
      copyAs: "Copy as",
      copy: "Copy",
      photoNote: "Free-to-use photos, cropped to your exact size. Use them anywhere, no credit needed.",
      illustrationNote: "Original artwork generated by Loremly. Free to use anywhere, no credit needed.",
      altPhoto: "Placeholder photo",
      altIllustration: "Placeholder illustration",
      altSolid: "{size} placeholder",
    },
  },

  common: {
    home: "Home",
    skipToContent: "Skip to content",
    breadcrumb: "Breadcrumb",
  },

  footer: {
    tagline: "Free placeholder text for designers, developers and writers.",
    generators: "Generators",
    seeAll: "See All",
    resources: "Resources",
    placeholderImages: "Placeholder Images",
    freeApi: "Free API",
    whatIs: "What Is Lorem Ipsum?",
    blog: "Blog",
    faq: "FAQ",
    company: "Company",
    about: "About",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    contact: "Contact",
    rights: "All rights reserved.",
    socialMedia: "Social media",
    /** {network} is X, Facebook, Instagram, LinkedIn or GitHub. */
    socialLabel: "Loremly on {network}",
  },

  home: {
    h1: "Lorem Ipsum Generator",
    intro: "Create free placeholder text in seconds. Pick how much you need, then copy it.",
    whyLabel: "Why use Loremly",
    benefits: [
      { title: "Exact length", body: "Get the exact number of paragraphs, words or characters you need." },
      { title: "Any format", body: "Copy plain text, HTML, Markdown, JSON or JSX with one click." },
      { title: "Free & private", body: "No sign-up and no ads in your way. Everything runs in your browser." },
    ],
    promo: {
      badge: "New",
      title: "Need placeholder images too?",
      body: "Real photos, illustrations or simple color boxes in any size. Lorem Ipsum for photos.",
      cta: "Open image generator",
    },
    about: {
      title: "About Loremly",
      /** Rich text. */
      paragraphs: [
        "**Loremly** is a free online **Lorem Ipsum generator** for designers, developers, writers and marketers. Use it to create **dummy text**, **placeholder text** and **filler text** for websites, apps, mockups and print layouts.",
        "Generate paragraphs, sentences, words or list items, or set an exact character count. Then copy the result as plain text, HTML, Markdown, JSON or JSX. Under More options you can add real HTML elements such as headings, lists, links and tables to test how your design handles real content.",
        "Need something besides Latin? Choose readable English or a themed style such as Corporate, Tech, Foodie or Space, or paste your own words.",
      ],
    },
    what: {
      title: "What Is Lorem Ipsum?",
      /** Rich text. */
      p1: "**Lorem Ipsum** is the standard dummy text of the printing and web design industry. It is a scrambled passage from *De Finibus Bonorum et Malorum*, written by the Roman philosopher Cicero in 45 BC.",
      p2: "Lorem Ipsum looks like ordinary writing, with natural word lengths and paragraph shapes, so people judge the layout instead of reading the words. That's why it's still the most popular placeholder text in the world.",
      link: "Read the full history of Lorem Ipsum",
    },
    howTo: {
      title: "How to use the Lorem Ipsum generator",
      steps: [
        { title: "Choose what to generate", body: "Paragraphs, sentences, words, lists or characters, then set how many." },
        { title: "Pick a text style and format", body: "Classic Lorem Ipsum or another style, as plain text, HTML, Markdown, JSON or JSX." },
        { title: "Copy or download", body: "Press Copy to put the text on your clipboard, or download it as a file." },
      ],
    },
    uses: {
      title: "Where to use placeholder text",
      items: [
        "Website and landing page mockups",
        "WordPress, Shopify and Webflow themes",
        "Figma, Sketch and Adobe XD designs",
        "Email and newsletter templates",
        "Mobile app screens and prototypes",
        "Brochures, flyers and print layouts",
        "Testing fonts, spacing and text overflow",
        "Sample data for developers and testers",
      ],
    },
    more: {
      title: "More Lorem Ipsum generators",
      intro: "Ready-made generators for common jobs. You can change every setting.",
      seeAll: "See all {n}",
    },
    faqTitle: "Frequently asked questions about Lorem Ipsum",
  },

  /** Every FAQ question and answer (plain text). The pages pick which ones to show. */
  faq: {
    whatIs: {
      q: "What is Lorem Ipsum?",
      a: "Lorem Ipsum is dummy text that designers, developers and publishers use as a placeholder before the real content is ready. It comes from a Latin text written by Cicero in 45 BC and has been standard filler text in printing and web design for decades.",
    },
    meaning: {
      q: "What does “Lorem ipsum dolor sit amet” mean?",
      a: "Not much. It's a scrambled fragment of Cicero's “De Finibus Bonorum et Malorum”. The word “lorem” comes from “dolorem” (pain), so the phrase loosely relates to “pain itself”. Words were cut and changed over time, so the standard passage doesn't translate into real sentences.",
    },
    why: {
      q: "Why do designers use Lorem Ipsum instead of real text?",
      a: "Placeholder text looks like real writing, with normal word lengths and paragraph shapes, but it can't be read. People reviewing a design focus on the layout, fonts and spacing instead of the words, and the design can move ahead before the final copy is written.",
    },
    free: {
      q: "Is this Lorem Ipsum generator free?",
      a: "Yes. Loremly is completely free, with no account, sign-up or download needed.",
    },
    commercial: {
      q: "Can I use the generated text in commercial projects?",
      a: "Yes. Lorem Ipsum is based on a 2,000-year-old public-domain text, and anything you generate here is free to use in personal and commercial projects without attribution.",
    },
    paragraphWords: {
      q: "How many words are in a paragraph of Lorem Ipsum?",
      a: "A medium paragraph in Loremly is usually about 30–80 words. You can switch to short, long or mixed lengths, or choose Words to get an exact word count.",
    },
    exact: {
      q: "Can I generate an exact number of words or characters?",
      a: "Yes. Choose Words or Characters and type the number you need. The result always matches it exactly, which is useful for meta descriptions (about 155 characters), social posts and form-field limits.",
    },
    htmlMarkdown: {
      q: "Can I copy Lorem Ipsum as HTML or Markdown?",
      a: "Yes. Pick Text, HTML, Markdown, JSON or JSX above the result, then press Copy or download it as a file. Under More options you can add headings, lists, links, quotes, code blocks and tables.",
    },
    wordDocs: {
      q: "How do I add Lorem Ipsum in Word or Google Docs?",
      a: "In Microsoft Word, type =lorem() and press Enter for built-in placeholder paragraphs. For Google Docs and other editors, generate text here, choose HTML, keep Preview on and press Copy. Headings, bold text and lists paste with their formatting.",
    },
    alternative: {
      q: "Is there an alternative to Latin placeholder text?",
      a: "Yes. Open Text style and choose Readable English for natural-sounding sentences, or a themed style such as Corporate, Tech, Foodie or Space. You can also paste your own words to make on-brand or non-English dummy text.",
    },
    server: {
      q: "Is my text sent to a server?",
      a: "No. The generator runs entirely in your browser. Your settings and custom words stay on your device.",
    },
    api: {
      q: "Does Loremly have an API?",
      a: "Yes. Developers can request placeholder text from a free REST API with the same options as the website, with no API key needed. See the API page for details.",
    },
    imageWhat: {
      q: "What is a placeholder image?",
      a: "A placeholder image is a temporary picture that fills a layout until the real image is ready. It shows how a design looks with images of the right size, and lets designs and prototypes move ahead without waiting for photography.",
    },
    imageSource: {
      q: "Where do the photos come from?",
      a: "Photos come from Loremly's own library of public-domain photographs, so they are free to use with no credit needed. Illustrations (landscapes, gradients, waves and shapes) are drawn by Loremly.",
    },
    imageSame: {
      q: "How do I get the same picture every time?",
      a: "Choose “Same every time” and type any word. The same word, category or style, and size always return the same picture, which keeps designs and screenshots consistent. Choose “Random” to get a different picture on every load.",
    },
    imageOwnText: {
      q: "Can I make a placeholder with my own text and colors?",
      a: "Yes. Choose “Solid color”, pick a background and text color, and type a label. Leave the label empty to show the image size, such as 600 × 400. You can download it as SVG or PNG.",
    },
    imageUse: {
      q: "Can I use these images in my website or app?",
      a: "Yes, for personal and commercial projects, with no credit needed. Copy the image URL, HTML tag or Markdown and paste it into your project. The URLs work directly in <img> tags, CSS and design tools.",
    },
    imageSizes: {
      q: "What sizes are supported?",
      a: "Photos and illustrations can be up to 3,000 × 3,000 pixels and are cropped to the exact size you ask for. Solid-color placeholders can be up to 4,000 pixels as SVG and 2,000 pixels as PNG on each side.",
    },
    whoFor: {
      q: "Who is Loremly for?",
      a: "Designers filling mockups, developers building templates or test data, and writers and marketers planning pages with length limits. Anyone who needs placeholder text or images quickly.",
    },
    apiKey: {
      q: "Do I need an API key?",
      a: "No. The API is free and open. Send a GET request to /api/v1/lorem, /api/v1/photo or /api/v1/image and you get the result straight away.",
    },
    apiCors: {
      q: "Can I call the API from my own website?",
      a: "Yes. The API allows requests from any website (CORS), so you can call it from browser JavaScript or use image URLs directly in <img> tags.",
    },
    apiSeed: {
      q: "How do I get the same result every time?",
      a: "Add a seed, for example seed=homepage. The same seed and options always return the same text or picture. Without a seed, every request returns something new, and the seed that was used is sent back in a response header so you can repeat it.",
    },
    apiLimits: {
      q: "Are there usage limits?",
      a: "The API is free for development, testing and production on a fair-use basis. Very heavy automated traffic may be slowed down or limited. Requests with a seed are cached, so repeating them is fast.",
    },
    account: {
      q: "Do I need an account?",
      a: "No. There is nothing to sign up for. Open the site and start generating.",
    },
    cookies: {
      q: "Does Loremly use cookies?",
      a: "No tracking cookies. Loremly remembers your generator settings and light or dark theme in your browser's local storage, on your device only. You can clear it at any time in your browser settings.",
    },
  },

  /** Text for each generator page, by URL slug. */
  presets: {
    "lorem-ipsum-paragraphs": {
      shortTitle: "Paragraph Generator",
      tagline: "Paragraphs in short, medium or long lengths",
      title: "Lorem Ipsum Paragraph Generator",
      h1: "Lorem Ipsum Paragraph Generator",
      description: "Generate 1–100 paragraphs of lorem ipsum with short, medium, long or mixed lengths. Copy or download in one click.",
      intro: "Pick how many paragraphs you need and how long each should be. Mixed length gives the most realistic rhythm for article and landing-page mockups.",
      uses: ["Article and blog templates", "Landing page body copy", "Print layouts and brochures"],
    },
    "lorem-ipsum-words": {
      shortTitle: "Word Generator",
      tagline: "An exact number of words, every time",
      title: "Lorem Ipsum Word Generator",
      h1: "Lorem Ipsum Word Generator",
      description: "Generate an exact number of lorem ipsum words, from a 3-word button label to a 10,000-word document.",
      intro: "Need exactly 50 words? Loremly produces complete sentences and trims the last one so the total always matches the number you type.",
      uses: ["Headlines and button labels", "Card and tile descriptions", "Word-count limits in forms and CMS fields"],
    },
    "lorem-ipsum-sentences": {
      shortTitle: "Sentence Generator",
      tagline: "Single sentences for captions and UI text",
      title: "Lorem Ipsum Sentence Generator",
      h1: "Lorem Ipsum Sentence Generator",
      description: "Generate individual lorem ipsum sentences for captions, tooltips, notifications and UI microcopy.",
      intro: "Generate one sentence for a tooltip, or dozens for testing. Switch to JSON to get them as an array you can paste into fixtures.",
      uses: ["Captions and subtitles", "Toasts, tooltips and empty states", "Seed data for tests"],
    },
    "lorem-ipsum-characters": {
      shortTitle: "Character Count Generator",
      tagline: "Exact length for meta tags and posts",
      title: "Lorem Ipsum by Character Count",
      h1: "Lorem Ipsum by Character Count",
      description: "Generate placeholder text with an exact character count. Ideal for meta descriptions, social posts, SMS and input limits.",
      intro: "Test truncation and overflow with text that is exactly the length you set. The output always ends cleanly with a period.",
      uses: ["Meta descriptions (≈155 characters)", "Social posts (280 characters)", "Input max-length and truncation tests"],
    },
    "lorem-ipsum-list": {
      shortTitle: "List Generator",
      tagline: "Bulleted and numbered list items",
      title: "Lorem Ipsum List Generator",
      h1: "Lorem Ipsum List Generator",
      description: "Generate bulleted or numbered lists of placeholder items as plain text, HTML, Markdown or JSON.",
      intro: "Create list items for feature lists, navigation menus and pricing tables. Switch to Markdown or HTML for ready-to-paste lists.",
      uses: ["Feature and pricing lists", "Navigation and menu mockups", "Dropdown and select options"],
    },
    "html-lorem-ipsum": {
      shortTitle: "HTML Generator",
      tagline: "Headings, lists, tables and more",
      title: "HTML Lorem Ipsum Generator",
      h1: "HTML Lorem Ipsum Generator",
      description: "Generate semantic HTML placeholder content with headings, bold, italic, links, lists, blockquotes, code blocks and tables.",
      intro: "Test your CSS against every common content element in one go. Toggle the elements you need and copy clean, semantic, escaped HTML.",
      uses: ["Styling rich-text and CMS templates", "Testing typography and prose CSS", "WordPress, Shopify and Webflow themes"],
    },
    "markdown-lorem-ipsum": {
      shortTitle: "Markdown Generator",
      tagline: "Ready-to-paste Markdown content",
      title: "Markdown Lorem Ipsum Generator",
      h1: "Markdown Lorem Ipsum Generator",
      description: "Generate Markdown dummy text with headings, emphasis, links, lists, quotes, fenced code blocks and tables.",
      intro: "Get valid, CommonMark-friendly Markdown for docs sites, static site generators, README files and MDX content.",
      uses: ["Docs sites and static site generators", "README and changelog mockups", "MDX and headless CMS content"],
    },
    "react-jsx-lorem-ipsum": {
      shortTitle: "React / JSX Generator",
      tagline: "Paste straight into React components",
      title: "React JSX Lorem Ipsum",
      h1: "React JSX Lorem Ipsum",
      description: "Generate placeholder content as a ready-to-paste JSX fragment, with className attributes and safely escaped code blocks.",
      intro: "Paste the output straight into a React, Next.js or Remix component. Code blocks are wrapped in template literals so JSX braces never break.",
      uses: ["React and Next.js component mockups", "Storybook stories", "Design-system documentation"],
    },
    "json-dummy-text": {
      shortTitle: "JSON Generator",
      tagline: "Arrays for fixtures and mock data",
      title: "JSON Dummy Text Generator",
      h1: "JSON Dummy Text Generator",
      description: "Generate placeholder paragraphs, sentences, words or list items as a JSON array for fixtures, mocks and seed data.",
      intro: "Plain units return a JSON array of strings. Turn on rich elements and you get a structured block tree instead.",
      uses: ["API mocks and fixtures", "Database seed scripts", "Unit and snapshot tests"],
    },
    "english-placeholder-text": {
      shortTitle: "English Placeholder Text",
      tagline: "Readable English instead of Latin",
      title: "English Placeholder Text",
      h1: "English Placeholder Text",
      description: "Generate natural-sounding English dummy text, an easy-to-read alternative to Latin lorem ipsum for client reviews.",
      intro: "Latin can confuse clients during reviews. These sentences read like real English, so the layout gets judged and the language doesn't distract.",
      uses: ["Client presentations", "Usability tests", "Realistic UI mockups"],
    },
    "cicero-lorem-ipsum": {
      shortTitle: "Original Cicero Text",
      tagline: "Words from Cicero's original text",
      title: "Cicero Lorem Ipsum",
      h1: "Cicero Lorem Ipsum",
      description: "Generate placeholder text from the vocabulary of Cicero's De Finibus Bonorum et Malorum, the 45 BC source of Lorem Ipsum.",
      intro: "Lorem Ipsum is a scrambled passage from Cicero. This mode draws on the original Latin vocabulary for a more classical texture.",
      uses: ["Editorial and print design", "Classical or academic themes", "Anyone tired of the same lorem words"],
    },
    "corporate-ipsum": {
      shortTitle: "Corporate Ipsum",
      tagline: "Business buzzwords for decks",
      title: "Corporate Ipsum",
      h1: "Corporate Ipsum",
      description: "Generate buzzword-heavy business placeholder text for pitch decks, dashboards and SaaS mockups.",
      intro: "Synergy, leverage and a north-star roadmap, ready for your slide deck. Great for B2B mockups that need to look the part.",
      uses: ["Pitch decks", "B2B dashboards", "Internal tools and intranets"],
    },
    "tech-ipsum": {
      shortTitle: "Tech Ipsum",
      tagline: "Startup and developer jargon",
      title: "Tech Ipsum",
      h1: "Tech Ipsum",
      description: "Generate developer and product jargon as placeholder text for SaaS, dev tools and startup landing pages.",
      intro: "Deploy to the edge, ship the MVP, iterate. Filler text that fits developer tools, changelogs and SaaS marketing pages.",
      uses: ["SaaS landing pages", "Changelogs and release notes", "Developer documentation mockups"],
    },
    "food-ipsum": {
      shortTitle: "Food Ipsum",
      tagline: "Menu-style text for food sites",
      title: "Food Ipsum",
      h1: "Food Ipsum",
      description: "Generate delicious food-themed placeholder text for restaurant menus, recipe blogs and delivery app mockups.",
      intro: "Sourdough, burrata and seasonal citrus. Menu-style filler text that makes food and hospitality mockups feel real.",
      uses: ["Restaurant menus", "Recipe blogs", "Food delivery app mockups"],
    },
    "space-ipsum": {
      shortTitle: "Space Ipsum",
      tagline: "Cosmic words for sci-fi projects",
      title: "Space Ipsum",
      h1: "Space Ipsum",
      description: "Generate space and astronomy-themed placeholder text for sci-fi, aerospace and science projects.",
      intro: "Orbits, nebulae and launch countdowns. Cosmic filler text for science, aerospace and sci-fi design projects.",
      uses: ["Science and education sites", "Aerospace and tech brands", "Sci-fi game and film mockups"],
    },
    "custom-lorem-ipsum": {
      shortTitle: "Custom Word Generator",
      tagline: "Generate from your own words",
      title: "Custom Lorem Ipsum",
      h1: "Custom Lorem Ipsum",
      description: "Paste your own vocabulary, such as brand terms, product names or another language, and generate placeholder text from it.",
      intro: "Paste any list of words: brand vocabulary, product names, or text in another language. Loremly builds sentences and paragraphs from them.",
      uses: ["On-brand mockups", "Non-English and non-Latin scripts", "Domain-specific prototypes"],
    },
  },

  generatorPage: {
    goodFor: "Good for",
    /** Rich text. {description} is the generator's description. */
    footnote:
      "{description} Everything is generated in your browser. Use **Share** to send a link that reproduces this exact text, or call the [free API](/docs) with the same options.",
    moreGenerators: "More generators",
  },

  generatorsPage: {
    title: "All Generators",
    description:
      "Every Loremly generator in one place: paragraphs, words, sentences, characters, lists, HTML, Markdown, JSX, JSON, and themed ipsum styles.",
    intro: "Ready-made Lorem Ipsum generators for common jobs. Open one, and you can still change every setting.",
    crumb: "Generators",
  },

  imagesPage: {
    title: "Placeholder Image Generator",
    description:
      "Free placeholder images in any size: real photos (nature, city, food, animals and more), generated illustrations, or solid-color images with your own text. Copy a URL, HTML or Markdown.",
    intro: "Lorem Ipsum for photos. Get a real photo, an illustration or a simple color placeholder in any size, then copy the link.",
    crumb: "Placeholder Images",
    urlTitle: "Use it straight from a URL",
    urlBody:
      "Every image is a link you can paste anywhere: HTML, CSS, Markdown, Figma or your code. Change the numbers in the link to change the size.",
    codeComments: {
      nature: "600 × 400 nature photo, same every time",
      grayscale: "random black & white photo",
      illustration: "generated illustration",
      grey: "grey box that says 600 × 400",
    },
    /** Rich text. */
    docsLink: "Building something bigger? See every option in the [API docs](/docs#image).",
    whichTitle: "Which type should I use?",
    types: [
      {
        title: "Photo",
        body: "Best for realistic mockups, landing pages, blog cards and client presentations. Pick a category such as nature, city, food or animals. Add black & white or blur for backgrounds.",
      },
      {
        title: "Illustration",
        body: "Best for hero sections, cards and app screens that need color without a real-world subject. Landscapes, soft gradients, waves and geometric shapes, also available as SVG.",
      },
      {
        title: "Solid color",
        body: "Best for wireframes, documentation and layout testing. The image shows its own size, or your text, so everyone can see what goes where. Fast, lightweight and works offline as a downloaded SVG.",
      },
    ],
    faqTitle: "Placeholder image FAQ",
  },

  whatIsPage: {
    title: "What Is Lorem Ipsum?",
    description:
      "Where Lorem Ipsum comes from, what it means, the standard passage, the original Cicero text, and when to use placeholder text and when not to.",
    intro: "The world's most-used placeholder text: where it comes from, what it means, and when to use it.",
    /**
     * The article. Block types: p, h2, ul (items), quote ("standard" or "cicero": the Latin passages, not translated).
     * Text is rich text.
     */
    body: [
      {
        type: "p",
        text: "**Lorem Ipsum** is dummy text that designers, developers and publishers use to fill a layout before the final copy exists. It looks like ordinary prose, with words of varied length, sentences and paragraphs, but it is meaningless. Readers judge the design rather than the words.",
      },
      { type: "h2", text: "The standard passage" },
      { type: "quote", text: "standard" },
      { type: "h2", text: "Where does it come from?" },
      {
        type: "p",
        text: "Lorem Ipsum is not random. It is a scrambled, shortened version of a passage from sections 1.10.32–33 of *De Finibus Bonorum et Malorum* (“On the Ends of Good and Evil”), a treatise on ethics written by the Roman statesman Marcus Tullius Cicero in 45 BC. The words “lorem ipsum” come from the middle of the word *dolorem ipsum* (“pain itself”).",
      },
      { type: "p", text: "The original Latin reads:" },
      { type: "quote", text: "cicero" },
      {
        type: "p",
        text: "In H. Rackham's 1914 English translation, the key line reads: “Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain…”",
      },
      {
        type: "p",
        text: "The text is widely said to have entered typesetting as filler centuries ago. It became widespread with Letraset dry-transfer sheets in the 1960s and later with desktop publishing software. Today it is built into design tools, page builders and code editors everywhere.",
      },
      { type: "h2", text: "Does Lorem Ipsum mean anything?" },
      {
        type: "p",
        text: "Not really. Because words were cut, dropped and altered, the standard passage is not grammatical Latin. That is the point: it keeps the look of a real language without carrying any message.",
      },
      { type: "h2", text: "When should you use placeholder text?" },
      {
        type: "ul",
        items: [
          "**Early layout work:** to judge typography, spacing and hierarchy before copy is written.",
          "**Templates and themes:** to show how a CMS, blog or e-commerce template handles real-length content.",
          "**Testing:** to check overflow, truncation, line clamping and responsive behaviour. Use exact word or character counts for this.",
          "**Fixtures and seed data:** to fill databases, Storybook stories and API mocks.",
        ],
      },
      { type: "h2", text: "When should you avoid it?" },
      {
        type: "ul",
        items: [
          "**Content-first design:** if the message drives the layout, draft real copy early.",
          "**Client reviews:** Latin can distract or confuse. Try [readable English placeholder text](/english-placeholder-text) instead.",
          "**Launch:** search “lorem” across your site before going live. Leftover filler text is a common and embarrassing bug.",
        ],
      },
      { type: "h2", text: "Generate your own" },
      {
        type: "p",
        text: "Use the [Loremly generator](/) to create Lorem Ipsum by paragraph, sentence, word, list item or exact character count, with HTML, Markdown, JSON or JSX output, or call the [free API](/docs).",
      },
    ] as Block[],
  },

  faqPage: {
    title: "FAQ",
    description:
      "Answers to common questions about Lorem Ipsum and Loremly: the text generator, placeholder images, the free API, licensing and privacy.",
    h1: "Frequently Asked Questions",
    intro: "Everything about Lorem Ipsum, the generator, placeholder images and the API.",
    topics: "FAQ topics",
    groups: {
      general: "General",
      text: "Text Generator",
      images: "Placeholder Images",
      api: "API",
      privacy: "Privacy & Accounts",
    },
    stillTitle: "Still have a question?",
    /** Rich text. {email} is the contact address. */
    stillBody: "Email us at {email}, or see the [API docs](/docs) for developer details.",
  },

  aboutPage: {
    metaTitle: "About",
    description:
      "Loremly is a free Lorem Ipsum generator for designers, developers and writers. Learn what it does, who it's for and how it protects your privacy.",
    title: "About Loremly",
    intro: "A free, simple Lorem Ipsum generator for anyone who needs placeholder text.",
    /** Same block format as whatIsPage.body. {email} is the contact address. */
    body: [
      { type: "h2", text: "What is Loremly?" },
      {
        type: "p",
        text: "**Loremly** is a free online **Lorem Ipsum generator**. It creates dummy text, placeholder text and filler text for websites, apps, mockups, documents and print layouts. There is no account to create and nothing to install. Open the page, choose what you need and copy it.",
      },
      { type: "h2", text: "Who is it for?" },
      {
        type: "ul",
        items: [
          "**Designers** filling layouts in Figma, Sketch or Adobe XD before the final copy is ready.",
          "**Developers** building templates and themes, or needing sample data for tests.",
          "**Writers and marketers** planning pages, emails and social posts with exact length limits.",
          "**Students and teachers** learning design, typography and web development.",
        ],
      },
      { type: "h2", text: "What makes it different?" },
      {
        type: "ul",
        items: [
          "**Exact lengths:** get an exact number of paragraphs, sentences, words, list items or characters.",
          "**Many formats:** copy or download plain text, HTML, Markdown, JSON or JSX.",
          "**Real content elements:** add headings, lists, links, quotes, code blocks and tables to test your design.",
          "**More than Latin:** choose readable English, a themed style, or your own words.",
          "**Shareable results:** share a link that opens exactly the same text.",
          "**Free API:** developers can generate text from their own code. See the [API docs](/docs).",
        ],
      },
      { type: "h2", text: "Your privacy" },
      {
        type: "p",
        text: "Text is generated in your browser. Your settings and any custom words you type stay on your device and are never uploaded. Read our [privacy policy](/privacy) for details.",
      },
      { type: "h2", text: "Contact us" },
      { type: "p", text: "Have an idea, found a bug, or want to say hello? Email us at {email}." },
      { type: "p", text: "[Start generating Lorem Ipsum →](/)" },
    ] as Block[],
  },

  contactPage: {
    title: "Contact",
    description: "Get in touch with Loremly: questions, bug reports, API help, partnerships and press.",
    intro: "Questions, ideas or found a bug? We'd love to hear from you.",
    emailUs: "Email us at",
    topicsTitle: "What's it about?",
    topicsIntro: "Pick a topic to start an email with the subject already filled in.",
    topics: [
      { title: "Support", body: "Questions about the generator, or something not working.", subject: "Support" },
      { title: "API & Developers", body: "Help with the API, higher usage, or integrations.", subject: "API & developers" },
      { title: "Partnerships & Press", body: "Working together, writing about Loremly, or media requests.", subject: "Partnerships & press" },
    ],
    writeToUs: "Write to us →",
    quickTitle: "Looking for a quick answer?",
    quickBody: "Most questions about the generator, images, licensing and the API are answered in the FAQ.",
    readFaq: "Read the FAQ →",
    bugTitle: "Reporting a bug?",
    bugBody: "Tell us the page, what you expected and what happened. If it's about generated text or an image, include the share link or URL.",
  },

  notFound: {
    title: "Lorem ipsum… page not found",
    body: "This page doesn't exist, but plenty of placeholder text does.",
    cta: "Open the generator",
  },

  /** Text on the social-share images (Latin-script languages only; others use English). */
  og: {
    home: {
      title: "Free Lorem Ipsum Generator",
      subtitle: "Placeholder text, photos and images in seconds.",
      pills: ["Text", "HTML", "Markdown", "Photos", "Free API"],
      alt: "Loremly Lorem Ipsum Generator",
    },
    images: {
      eyebrow: "Lorem Ipsum for photos",
      title: "Placeholder Image Generator",
      subtitle: "Real photos, illustrations or color boxes.",
      pills: ["Any size", "Photos", "SVG & PNG", "Free API"],
      alt: "Loremly placeholder image generator",
    },
    generator: {
      eyebrow: "Free generator",
      pills: ["Copy in one click", "No sign-up", "Free API"],
      alt: "Loremly generator",
    },
  },
};

export type Block = { type: "p" | "h2"; text: string } | { type: "quote"; text: "standard" | "cicero" } | { type: "ul"; items: string[] };

export type Dictionary = typeof en;
export default en;
