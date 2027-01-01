# Umais Jafry: portfolio

My developer portfolio: Python backends, AI automation, desktop tools and the game *Eclipse of the Order*.

**Live at [umais-jafry.vercel.app](https://umais-jafry.vercel.app)**

![Burning eclipse with the name Umais Jafry](public/open-graph.jpg)

## What's on it

- **Projects:** case studies for [triage-api](https://umais-jafry.vercel.app/projects/triage-api), [Sanctum Ledger](https://umais-jafry.vercel.app/projects/sanctum-ledger), [Eclipse of the Order](https://umais-jafry.vercel.app/projects/project-4/eclipse-of-the-order) and more.
- **Work:** independent and freelance work.
- **Search:** finds projects by keyword in the browser.
- **Resume:** a PDF made from [`resume/resume.html`](resume/resume.html).

## Built with

Astro, TypeScript, Tailwind CSS and SolidJS. Vercel deploys every push to `main`.

The dark-gothic look comes from *Eclipse of the Order*: a pixel-art burning eclipse that follows the pointer, rising embers, and a parchment version for light mode. The motion is switched off for visitors who prefer reduced motion.

## Run it locally

```bash
npm install
npm run dev
```

`npm run build` type-checks the site and builds it into `dist/`.

| Folder | What's in it |
| :--- | :--- |
| `src/content/projects` | One Markdown file per project |
| `src/content/work` | Work entries |
| `src/consts.ts` | Site title, links and skills |
| `src/pages`, `src/layouts`, `src/components` | Pages and building blocks |
| `public` | Images, video and the resume PDF |

## Credits

Based on [Astro Sphere](https://github.com/markhorn-dev/astro-sphere) by Mark Horn, used under the MIT license. See [LICENSE](LICENSE).
