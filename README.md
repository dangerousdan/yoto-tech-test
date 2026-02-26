# Yoto technical test

Original docs can be found [here](./ref/DOCS.md).

## Install & Setup

This repo uses pnpm & node v22+.

`pnpm i && pnpm build && pnpm start`

Alternatively, if you have bun: `pnpm && pnpm dev`

Endpoints for the routes are at:
`http://localhost:5088/products`
`http://localhost:5088/products/{cuid}`

The product listing endpoint can query by:

- limit=number
- offset=number
- store=number
- in-stock=boolean
- age=number
- min-price=number
- max-price=number

## Spec

The server runs on hono. There are 2 almost identical entrypoints, to allow for building and running on both node or bun. The app is built and run on node, and benchmarks are run against the node build. Bun is purely for hot reloading.

The app uses custom validation for best performance. (See section below about this).

The app has some test coverage, e2e tests and vite benchmarks.

A log of notes throughout building this have been left below.

## Validation choices (and regrets)

The spec mentions that that app expects high traffic. The initial plan was to split the app into two:

1. A parser and validator that can run on a cron
2. A server that serves cached data

This would be best for performance, but since re-reading the spec (and also noticing that cached stock-values could cause over-sells), I focused on speed in other ways.

I planned to use vitest benchmarks to find improvements, and noticed that a custom validator was roughly ~10x faster than zod while also being quite small and elegant. It looked like a sane decision at the time, but what I didn't anticipate was how much typescript generics were required to make it typesafe. This ate up a lot of time, and in retrospect, I worry it only makes me look like I've never seen a validation library before.

I was using superstruct since before zod and typebox were cool. I know that these are the de-facto industry standard choices. In my defence, i saw `~70req/s` on benchmarks and the target of `40reqs/s` in the docs alongside a ~10x improvement on zod. I realised that although zod is slower than expected, the real bottleneck is the file IO from re-loading the json on every request. Sorry.

## Benchmarks

The app achieves 75 req/s on the benchmarks for the `/products` endpoint.
These are available to run with `pnpm bench`

The app also has internal vite benchmarks to compare and find the fastest approaches. These can be run with `pnpm test:bench`

---

#### Dev Log

- explore the data. create a script to list paths and object types and counts
  so we can see what we're working with.

  create a script to get all values of a particular path. eg. `age: '4-10'` or `age: '4+'`.
  so we can see all potential values that need to be parsed.

  keep tools around in `/src/debug`. even though they won't be used in the solution,
  they're useful for debugging. They'd be useful to fix additional unexpected fields
  in a real world scenario.

- Log unexpected fields, so we can see what hasn't been handled yet.
- split the data up into chunks if needed.
- use a circular JSON type to avoid TS any errors
- use zod? zod can transform data, so should be able to lookup from different paths.
  zod might possibly be too heavy. but we could still use it for validation after we've
  parsed it ourselves.

  Make sure Zod doesnt throw. proper error handling so it doesnt break if
  anything is unexpected. compare zod performance against others. AFAIK zod does intersections and transforms best which is what we'll need. I don't see any mention of transforms on valibot or typebox docs.

- use zed. It can handle scrolling through the json file.

- use vitest bench to benchmark different approaches. hold off on tests until we've
  got a decent architecture.

- endpoint: add a cache layer. it doesn't specify, but it's surely better to parse on
  an interval then the api can use the parsed data. ideally SQL so we can lookup by indexes, but start with a clean JSON dump.

--

it looks like theres no mixed types in the data, but we should still enforce types anyway as data may change.

--

Zod safe-parsing is 10x slower than manually parsing strings. The doc mentions performance expectations on
the API, but not on the parsing. Genuinely unsure as to what the test is asking for.

- For best performance, we should store and serve the parsed data. If that's the case, then parsing with zod is best as it's less LOC and easier to maintain.

- Items have a stock level. Using cached data would cause over-selling.

- Best of both? We could fetch only the uuid, price and stock, and cache the rest.

--

coercing values in zod is a bit dodgy. for example `z.coerce.number()` will parse true as `1`. We will need manual coercion to avoid this, as this is _potentially_ wrong.

--

Ditching zod as its slow. dont think theres another validator that can union types easily. Manually parsing is safe, as there only X types to check for as it's from JSON.

Zod can still be used after manual parsing if we want to generate json schema or anything.
But we have types anyway so should be okay without it. Keeping old zod parse attempts in
the `old` dir. Need to start on the server filtering before time is up.

Looking up other validation docs to steal terminology. We might need:

- enum validation
- require. fail early, then we can remove failed parses and log them out.
- additional checks. eg: negative prices etc.

--

Some choices like using a reducer to pass an array of function to modify the parsed data we're really nice at first but have become a burden now that we're trying to get everything typesafe. So many generics...

So many `---` line breaks in this file looks offensive.

--

benchmark results: 75 req/s
1,895 req/s if we skip the file fetching (which would be cheating).
