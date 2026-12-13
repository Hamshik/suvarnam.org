# Suvarnam

This is a Next.js application generated with
[Create Fumadocs](https://github.com/fuma-nama/fumadocs).

Run development server:

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

Open <http://localhost:3000> with your browser to see the result.

## AI chat configuration

The documentation chat is served through OpenRouter from `/api/chat`. It defaults to the free NVIDIA Nemotron 3.5 Lightning model:

- `OPENROUTER_MODEL` to select another OpenRouter model
- `OPENROUTER_API_KEY` for the server-side credential

Create a local `.env.local` file:

```dotenv
OPENROUTER_API_KEY=your-openrouter-api-key
OPENROUTER_MODEL=nvidia/nemotron-3.5-lightning:free
```

Restart the Next.js development server after changing environment variables.

OpenRouter free models have request limits and may be unavailable or slower at busy times. Its current FAQ lists 50 free-model requests per day without a credit purchase; limits and availability can change. If free requests are exhausted, the chat may return an error until the limit resets or you switch to a paid model.

Never prefix these variables with `NEXT_PUBLIC_`, put the key in source files, or send it in chat requests. The key is read only by the server route, so any visitor can use the shared deployment endpoint without having a personal key.

For public deployments, configure limits and monitoring in OpenRouter and on the hosting platform:

- Set a monthly or per-user budget
- Restrict API-key permissions when supported
- Add authentication or rate limiting before exposing a public, high-cost model
- Use a moderate model for general public traffic

For hosting platforms, add the same variables to the platform's encrypted environment settings. Do not commit `.env.local`, `.env`, or deployment secret files.

## Explore

In the project, you can see:

- `lib/source.ts`: Code for content source adapter, [`loader()`](https://fumadocs.dev/docs/headless/source-api) provides the interface to access your content.
- `lib/layout.shared.tsx`: Shared options for layouts, optional but preferred to keep.

| Route                     | Description                                            |
| ------------------------- | ------------------------------------------------------ |
| `app/(home)`              | The route group for your landing page and other pages. |
| `app/docs`                | The documentation layout and pages.                    |
| `app/api/search/route.ts` | The Route Handler for search.                          |

### Fumadocs MDX

A `source.config.ts` config file has been included, you can customise different options like frontmatter schema.

Read the [Introduction](https://fumadocs.dev/docs/mdx) for further details.

## Learn More

To learn more about Next.js and Fumadocs, take a look at the following
resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js
  features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [Fumadocs](https://fumadocs.dev) - learn about Fumadocs
