# Photo library

Real photos served by `/api/v1/photo` (and the Photo mode on `/placeholder-images`).

## Licensing rule

**Only CC0 or public-domain photos may be added.** These can be stored, cropped and redistributed through our API with no credit required.

Do **not** add photos from sites whose free licenses forbid redistribution or building a similar service. That includes most "free stock photo" sites, even if their photos are free to use in your own projects.

`manifest.json` records each photo's category, license, creator and original source page. It's our record of where each photo came from. It isn't served publicly, but keep it up to date.

## Rules for picking photos

- No identifiable people. CC0 doesn't cover the rights of the people in a photo.
- No brand logos, trademarks, license plates or readable signs.
- No artworks, religious interiors or nudity.
- Landscape orientation, at least 1600px wide.

## Adding photos

```bash
# 1. Download candidates (CC0 / public domain only) into a scratch folder
node scripts/fetch-photos.mjs /tmp/photo-candidates 12 --only=animals,food

# 2. Review them. Copy the good ones into data/photos and add their entries
#    (with the right "category") to data/photos/manifest.json

# 3. Renumber files and clean up the manifest
node scripts/fetch-photos.mjs --reindex data/photos
```

Categories must match `PHOTO_CATEGORIES` in `src/lib/images.ts`.
