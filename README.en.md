# Zhilio Toolbox (知了工具箱)

[简体中文](./README.md) | English

## Overview

**Zhilio Toolbox** — An all-in-one online tools platform.

It is a modern, efficient, out-of-the-box minimalist workbench for developers and digital workflows. Zero-latency and ready to use.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript + React 19
- **Styling**: Tailwind CSS v4 + `tw-animate-css`
- **UI & Icons**: Radix UI, `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge`
- **Theme & i18n**: `next-themes` (Light / Dark mode) + custom `lib/i18n`
- **Content Processing**: `marked`, `highlight.js`
- **Deployment**: Cloudflare Workers + OpenNext (`@opennextjs/cloudflare`, `wrangler`)
- **Runtime**: Node.js 22 + pnpm

## Directory Structure

- `app/`: Next.js app entry, global styles, and page routes (including `tools/`, `about/`)
- `components/`: Shared UI components (`ui/`) and tool-specific components (e.g., `markdown-to-wechat/`, `oppo-widget-cover/`)
- `data/tools.ts`: Tool metadata and category configuration
- `lib/`: Utility functions and i18n modules (`i18n/`)
- `public/`: Static assets and tool preview images
- `wrangler.toml` / `open-next.config.ts`: Cloudflare Workers deployment configuration

## Core Features

- Homepage tool grid with real-time search and category filtering
- Tool pinning and favorites (`localStorage` persistence)
- Featured tools showcase and dedicated tool workbench pages
- Responsive layout, Light / Dark mode, and Chinese / English language switching

## Tool List

- **MD to WeChat** (`/tools/markdown-to-wechat`): Online Markdown to WeChat Official Account rich-text formatter with multi-theme switching and one-click copy
- **OPPO Widget Cover** (`/tools/oppo-widget-cover`): OPPO phone home screen widget cover image generator
- **Other Tool Entries** (defined in `data/tools.ts`): JSON Formatter, Base64 Encoder/Decoder, Color Picker, Timestamp Converter, HTML to MD, MD Formatter, MD Multi-Format Export, MD to Xiaohongshu, URL Encoder/Decoder, UUID Generator, Hash Generator, Unit Converter

## Local Development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` in your browser.

## Scripts

- `pnpm dev`: Start the local development server
- `pnpm build`: Build Next.js for production
- `pnpm start`: Run the production build
- `pnpm lint`: Run ESLint checks
- `pnpm cf:build`: Build for Cloudflare with OpenNext
- `pnpm cf:preview`: Build and start local Wrangler preview
- `pnpm cf:deploy` / `pnpm deploy`: Build and deploy to Cloudflare Workers

## Deployment

The project is configured for Cloudflare Workers via `wrangler.toml` (entry `.open-next/worker.js`, static assets `.open-next/assets`). Make sure you are authenticated with `wrangler` before deploying.

## Extending Tools

1. Add a new tool configuration entry in `data/tools.ts`.
2. Create a standalone tool page at `app/tools/<id>/page.tsx`, or extend `app/tools/[id]/page.tsx`.
