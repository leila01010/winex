# Winex

# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Code quality

- `npm run lint` checks JavaScript, TypeScript, and Vue files with ESLint.
- `npm run lint:fix` applies ESLint's automatic fixes.
- `npm run format:check` checks formatting; `npm run format` applies it.

`npm install` sets up the Husky pre-commit hook. On commit, lint-staged runs ESLint and Prettier on matching staged files only. If a check still fails after automatic fixes, the commit is blocked.

## Local icons

Place SVG files in [app/assets/icons/](app/assets/icons/) and use the filename without `.svg` with the `wi:` prefix. For example, `check.svg` is available as `<Icon name="wi:check" />`. The app serves these icons locally and does not fall back to the public Iconify API.

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
