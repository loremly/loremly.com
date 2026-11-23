---
title: How to Add Lorem Ipsum in WordPress
description: WordPress has no built-in filler text command. Here is how to paste Lorem Ipsum into the block editor, add HTML, test your theme and clean up after.
date: 2026-11-10
author: Loremly Team
tag: How-to
---

WordPress does not have a built-in command for placeholder text. The easiest way is to make Lorem Ipsum in a generator, copy it, and paste it into the block editor. If you want headings, lists and quotes too, you can paste HTML through the Code editor or a Custom HTML block.

## Step 1: Make your placeholder text

First, get the text you need. Open the [Lorem Ipsum generator](/) and pick what you want:

- A number of paragraphs, sentences or an exact word count.
- A text style, like Classic Lorem Ipsum or Readable English.
- A format. Use **Text** for plain paragraphs, or **HTML** if you want tags.

If you plan to test a theme, open **More options**. There you can add headings, bold and italic text, links, lists, quotes, code blocks and tables. Then click **Copy**.

## Step 2: Paste text into the block editor

The block editor is the default editor in modern WordPress. Each piece of content (a paragraph, a heading, an image) is its own "block".

To add plain paragraphs:

1. Open a post or page, or create a new one.
2. Click into the empty area where it says to start writing. This creates a Paragraph block.
3. Paste your text with Ctrl+V (or Cmd+V on a Mac).

When you paste several paragraphs at once, WordPress usually splits them into separate Paragraph blocks. That makes it easy to move or delete them later.

You can also type `/paragraph` in an empty line to add a new Paragraph block, then paste into it.

## Step 3: Paste HTML for richer content

Plain paragraphs do not show much of your theme. To test headings, lists and quotes, paste HTML instead. There are two ways.

### Option A: The Code editor

The Code editor lets you edit the raw HTML of the whole post.

1. Click the three-dot menu in the top-right corner of the editor.
2. Choose **Code editor**.
3. Paste your HTML into the text area.
4. Click **Exit code editor** to go back to the visual view.

WordPress will try to turn your HTML into blocks. Depending on your version, some of it may show up inside a Classic block. If that happens, you can usually convert it to blocks from the block's toolbar.

Menu names can change between WordPress versions. If you do not see these options, check the editor's settings menu.

### Option B: A Custom HTML block

This is handy when you only want one chunk of HTML.

1. Click the **+** button to add a block.
2. Search for **Custom HTML** and add it.
3. Paste your HTML into the block.
4. Use the **Preview** option in the block to see how it looks.

The catch: content inside a Custom HTML block stays as raw HTML. It is good for a quick look, but it does not test how your theme styles normal blocks as well as Option A does.

For ready-made markup, the [HTML Lorem Ipsum generator](/html-lorem-ipsum) gives you clean tags you can paste straight in.

## Tips for testing a theme

Placeholder text is great for checking that a theme holds up with all kinds of content. Here are a few things to try:

- **Long titles.** Write a post title that runs two or three lines. Check the post page, the blog list and any widgets that show titles.
- **Very short titles.** One word titles can look odd in some designs too.
- **All heading levels.** Add H2 through H6 to see if each one looks clear and different.
- **Lists.** Add bullet lists, numbered lists and a list inside a list.
- **Quotes.** Add a Quote block and a Pullquote block if your theme supports it.
- **Tables and code.** These often break narrow layouts on phones.
- **Long words and links.** A long URL can push past the edge of the page.
- **Excerpts.** Check how your theme trims long posts on archive and home pages.

Do not forget images. You can grab free [placeholder images](/placeholder-images) in any size to fill featured images and galleries.

It also helps to check the site on a phone, not just a desktop screen.

## Remove it before you publish

Leftover Lorem Ipsum on a live site looks sloppy. It can also show up in search results. Here are some simple habits:

1. **Keep test posts as drafts.** Do not publish them on a live site.
2. **Test on a staging site if you can.** A staging site is a private copy of your site for testing.
3. **Search for it.** In the dashboard, go to Posts (and Pages) and search for "lorem". Any match is a post that still has filler.
4. **Check other places.** Look at widgets, menus, the site tagline, footer text and product descriptions.
5. **Empty the trash.** Deleted test posts sit in the trash for a while. Clear it when you are done.

A quick final read of each page before launch will catch most leftovers.

## The short answer

To add Lorem Ipsum in WordPress, generate it, copy it, and paste it into a Paragraph block. For headings, lists and quotes, paste HTML through the Code editor or a Custom HTML block. Use a mix of long titles, lists, quotes and headings to test your theme. Then search for "lorem" and clear it all out before you go live.

For other apps, see our guide on [adding Lorem Ipsum in Word, Google Docs, Figma and VS Code](/blog/add-lorem-ipsum-word-google-docs-figma-vs-code).
