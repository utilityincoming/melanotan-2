# melanotan-2

A Next.js application with Vercel Web Analytics configured.

## Features

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Vercel Web Analytics** for tracking user behavior and performance

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Vercel Analytics

This project includes Vercel Web Analytics, which is automatically configured in `app/layout.tsx`. The Analytics component tracks page views and performance metrics.

To enable analytics on your deployed application:
1. Deploy to Vercel
2. Navigate to Analytics in the Vercel dashboard sidebar
3. Click "Enable" to activate analytics for your project

## Build

To create a production build:

```bash
npm run build
```

## Linting

To run ESLint:

```bash
npm run lint
```

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Analytics Documentation](https://vercel.com/docs/analytics)
