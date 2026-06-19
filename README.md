# AntPixel React Website

## Project Analysis

- Source upload inspected: `/Users/jayaprakashdash/Downloads/Website logo animation design`
- Original tech: generated static `.dc.html` page plus `support.js` runtime and PNG assets.
- Backend config: no Java/Spring files were found, so there is no `application.yml`, `application.yaml`, or `application.properties` to run.
- Current app tech: React 19, Vite 7, React Router.
- Routing: `src/routes.jsx` maps `/` to the website and redirects unknown paths back to `/`.

## Run Locally

```bash
npm install
npm run dev
```

Open the Vite URL printed in the terminal, usually `http://localhost:5173/`.

## Build

```bash
npm run build
npm run preview
```
