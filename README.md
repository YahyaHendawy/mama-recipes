# وصفات ماما

A private Arabic recipe app. The repository is private, and the website asks for a password before it sends any recipe or photo.

## Set up on Vercel

1. **Password (required).** Settings → Environment Variables: add `APP_PASSWORD`. Use a long one (four random words is good): it is the real protection.
2. **Storage (needed so added and edited recipes show on every phone).** Storage → Create → Blob → access **Private** → connect it to this project. Without it, new recipes stay on the phone that wrote them.

Redeploy after changing any of these.

## Files

- `public/recipes.js`: the recipes typed from the notebook. Once a recipe is edited in the app, the app's version is the one shown.
- `public/pages/`: photos of the notebook pages.
- `public/kitchen.js`: ingredient names, the substitution guide and cup weights.
- `public/logic.js`: search, scaling, timers, ingredient matching and cup/spoon/gram conversion (weights are in `kitchen.js`).
- `public/app.js`, `public/style.css`, `public/index.html`: the app.
- `api/`: saving recipes and photos.
- `middleware.js`: the password lock.
- `public/fonts.css`, `public/fonts/`: the fonts, kept here so they work offline (free licences in `LICENSES.txt`).
- `public/sw.js`: offline use. If you replace a photo or font but keep its name, raise the number in `FILES`.

## Try it on a computer

`npm run dev` opens the whole app, password lock included, at http://localhost:4000 (password: `mama`). Storage is pretend, so real recipes are never touched. `npm test` checks the recipes, conversions, filters, halal notes, backup and the lock. Both need Node 22.15 or newer, and neither needs `npm install`.

## Needs

iPhone with iOS 16.4 or newer, or any current Android browser. Older phones see a message asking to update.
