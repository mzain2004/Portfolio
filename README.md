# mzain.me

The portfolio of Muhammad Zain, founder of PhishSlayer. Built with Next.js, TypeScript and plain CSS, and served as one static page.

```bash
npm ci
npm run dev      # http://localhost:3000
npm test
npm run lint
npm run build
```

- All the words are in `config/content.ts`, and the links in `config/site.ts`. You don't need to touch a component to add a project, job or certificate.
- `components/` has one file for each part of the page. `tile.ts` draws the eight-pointed star of the tiles, which the page, the icon and the link preview share.
- To add a résumé, put `resume.pdf` in `public/` and set `resumeUrl` in `config/site.ts`.
- `Images/` keeps the original pictures. The page uses the smaller ones in `public/images/`.

The font is Rethink Sans, under the SIL Open Font License in `app/fonts/LICENSE.txt`.
