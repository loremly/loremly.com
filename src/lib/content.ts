import type { FaqItem } from "@/components/Faq";

export const HOME_FAQ: FaqItem[] = [
  {
    q: "What is Lorem Ipsum?",
    a: "Lorem Ipsum is dummy text that designers, developers and publishers use as a placeholder before the real content is ready. It comes from a Latin text written by Cicero in 45 BC and has been standard filler text in printing and web design for decades.",
  },
  {
    q: "What does “Lorem ipsum dolor sit amet” mean?",
    a: "Not much. It's a scrambled fragment of Cicero's “De Finibus Bonorum et Malorum”. The word “lorem” comes from “dolorem” (pain), so the phrase loosely relates to “pain itself”. Words were cut and changed over time, so the standard passage doesn't translate into real sentences.",
  },
  {
    q: "Why do designers use Lorem Ipsum instead of real text?",
    a: "Placeholder text looks like real writing, with normal word lengths and paragraph shapes, but it can't be read. People reviewing a design focus on the layout, fonts and spacing instead of the words, and the design can move ahead before the final copy is written.",
  },
  {
    q: "Is this Lorem Ipsum generator free?",
    a: "Yes. Loremly is completely free, with no account, sign-up or download needed.",
  },
  {
    q: "Can I use the generated text in commercial projects?",
    a: "Yes. Lorem Ipsum is based on a 2,000-year-old public-domain text, and anything you generate here is free to use in personal and commercial projects without attribution.",
  },
  {
    q: "How many words are in a paragraph of Lorem Ipsum?",
    a: "A medium paragraph in Loremly is usually about 30–80 words. You can switch to short, long or mixed lengths, or choose Words to get an exact word count.",
  },
  {
    q: "Can I generate an exact number of words or characters?",
    a: "Yes. Choose Words or Characters and type the number you need. The result always matches it exactly, which is useful for meta descriptions (about 155 characters), social posts and form-field limits.",
  },
  {
    q: "Can I copy Lorem Ipsum as HTML or Markdown?",
    a: "Yes. Pick Text, HTML, Markdown, JSON or JSX above the result, then press Copy or download it as a file. Under More options you can add headings, lists, links, quotes, code blocks and tables.",
  },
  {
    q: "How do I add Lorem Ipsum in Word or Google Docs?",
    a: "In Microsoft Word, type =lorem() and press Enter for built-in placeholder paragraphs. For Google Docs and other editors, generate text here, choose HTML, keep Preview on and press Copy. Headings, bold text and lists paste with their formatting.",
  },
  {
    q: "Is there an alternative to Latin placeholder text?",
    a: "Yes. Open Text style and choose Readable English for natural-sounding sentences, or a themed style such as Corporate, Tech, Foodie or Space. You can also paste your own words to make on-brand or non-English dummy text.",
  },
  {
    q: "Is my text sent to a server?",
    a: "No. The generator runs entirely in your browser. Your settings and custom words stay on your device.",
  },
  {
    q: "Does Loremly have an API?",
    a: "Yes. Developers can request placeholder text from a free REST API with the same options as the website, with no API key needed. See the API page for details.",
  },
];

export const BENEFITS: { title: string; body: string }[] = [
  { title: "Exact length", body: "Get the exact number of paragraphs, words or characters you need." },
  { title: "Any format", body: "Copy plain text, HTML, Markdown, JSON or JSX with one click." },
  { title: "Free & private", body: "No sign-up and no ads in your way. Everything runs in your browser." },
];

export const USES = [
  "Website and landing page mockups",
  "WordPress, Shopify and Webflow themes",
  "Figma, Sketch and Adobe XD designs",
  "Email and newsletter templates",
  "Mobile app screens and prototypes",
  "Brochures, flyers and print layouts",
  "Testing fonts, spacing and text overflow",
  "Sample data for developers and testers",
];

export const IMAGE_FAQ: FaqItem[] = [
  {
    q: "What is a placeholder image?",
    a: "A placeholder image is a temporary picture that fills a layout until the real image is ready. It shows how a design looks with images of the right size, and lets designs and prototypes move ahead without waiting for photography.",
  },
  {
    q: "Where do the photos come from?",
    a: "Photos come from Loremly's own library of public-domain photographs, so they are free to use with no credit needed. Illustrations (landscapes, gradients, waves and shapes) are drawn by Loremly.",
  },
  {
    q: "How do I get the same picture every time?",
    a: "Choose “Same every time” and type any word. The same word, category or style, and size always return the same picture, which keeps designs and screenshots consistent. Choose “Random” to get a different picture on every load.",
  },
  {
    q: "Can I make a placeholder with my own text and colors?",
    a: "Yes. Choose “Solid color”, pick a background and text color, and type a label. Leave the label empty to show the image size, such as 600 × 400. You can download it as SVG or PNG.",
  },
  {
    q: "Can I use these images in my website or app?",
    a: "Yes, for personal and commercial projects, with no credit needed. Copy the image URL, HTML tag or Markdown and paste it into your project. The URLs work directly in <img> tags, CSS and design tools.",
  },
  {
    q: "What sizes are supported?",
    a: "Photos and illustrations can be up to 3,000 × 3,000 pixels and are cropped to the exact size you ask for. Solid-color placeholders can be up to 4,000 pixels as SVG and 2,000 pixels as PNG on each side.",
  },
];

/** Extra questions that only appear on the FAQ page. */
const MORE_GENERAL: FaqItem[] = [
  {
    q: "Who is Loremly for?",
    a: "Designers filling mockups, developers building templates or test data, and writers and marketers planning pages with length limits. Anyone who needs placeholder text or images quickly.",
  },
];

const API_FAQ: FaqItem[] = [
  {
    q: "Do I need an API key?",
    a: "No. The API is free and open. Send a GET request to /api/v1/lorem, /api/v1/photo or /api/v1/image and you get the result straight away.",
  },
  {
    q: "Can I call the API from my own website?",
    a: "Yes. The API allows requests from any website (CORS), so you can call it from browser JavaScript or use image URLs directly in <img> tags.",
  },
  {
    q: "How do I get the same result every time?",
    a: "Add a seed, for example seed=homepage. The same seed and options always return the same text or picture. Without a seed, every request returns something new, and the seed that was used is sent back in a response header so you can repeat it.",
  },
  {
    q: "Are there usage limits?",
    a: "The API is free for development, testing and production on a fair-use basis. Very heavy automated traffic may be slowed down or limited. Requests with a seed are cached, so repeating them is fast.",
  },
];

const PRIVACY_FAQ: FaqItem[] = [
  {
    q: "Do I need an account?",
    a: "No. There is nothing to sign up for. Open the site and start generating.",
  },
  {
    q: "Does Loremly use cookies?",
    a: "No tracking cookies. Loremly remembers your generator settings and light or dark theme in your browser's local storage, on your device only. You can clear it at any time in your browser settings.",
  },
];

const byQ = (q: string) => HOME_FAQ.find((f) => f.q === q)!;

/** All questions, grouped, for the /faq page. */
export const FAQ_GROUPS: { id: string; title: string; items: FaqItem[] }[] = [
  {
    id: "general",
    title: "General",
    items: [
      byQ("What is Lorem Ipsum?"),
      byQ("What does “Lorem ipsum dolor sit amet” mean?"),
      byQ("Why do designers use Lorem Ipsum instead of real text?"),
      ...MORE_GENERAL,
      byQ("Is this Lorem Ipsum generator free?"),
      byQ("Can I use the generated text in commercial projects?"),
    ],
  },
  {
    id: "text",
    title: "Text Generator",
    items: [
      byQ("How many words are in a paragraph of Lorem Ipsum?"),
      byQ("Can I generate an exact number of words or characters?"),
      byQ("Can I copy Lorem Ipsum as HTML or Markdown?"),
      byQ("How do I add Lorem Ipsum in Word or Google Docs?"),
      byQ("Is there an alternative to Latin placeholder text?"),
    ],
  },
  { id: "images", title: "Placeholder Images", items: IMAGE_FAQ },
  { id: "api", title: "API", items: [byQ("Does Loremly have an API?"), ...API_FAQ] },
  { id: "privacy", title: "Privacy & Accounts", items: [byQ("Is my text sent to a server?"), ...PRIVACY_FAQ] },
];
