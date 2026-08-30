# in-local-theory

A developer-first guide to the in-* and local-* naming convention.

## Why?

- Clarity
- Debugging
- Scalability
- Collaboration

## Quick Example

```js
function hydrateTable(inData, inConfig) {
  let localRows = normalizeData(inData);
  let localTheme = applyTheme(inConfig.theme);
}
```

## The convention

This project documents a simple naming convention used to make data flow explicit:

- `in-*` indicates values coming into a function or module (inputs).
- `local-*` indicates locally derived or transformed values inside the function (locals).

Note: Hyphens are not valid JavaScript identifier characters (they are parsed as subtraction). When writing real code, convert the hyphenated form to a valid identifier style such as camelCase or snake_case. This repository uses camelCase (recommended for JavaScript).

## Mapping examples (recommended)

- `in-data` -> `inData`
- `in-config` -> `inConfig`
- `local-rows` -> `localRows`
- `local-theme` -> `localTheme`
- `in-url` -> `inUrl`

## Migration recipe (quick)

If you have documentation or code that uses hyphenated forms, update them like this:

Before (invalid JS):

```js
function hydrateTable(in-data, in-config) {
  let local-rows = normalizeData(in-data);
}
```

After (valid JS):

```js
function hydrateTable(inData, inConfig) {
  let localRows = normalizeData(inData);
}
```

## Recommendations

- Use camelCase for `in*` and `local*` identifiers in JavaScript projects.
- Keep `in*` parameter names short and descriptive to indicate they are inputs.
- Use `local*` for intermediate, derived values to make data flow easy to follow.

## Project status

This repository contains a small site (site/) and runnable examples (examples/). The developer guide in docs/ can be expanded with migration guidance and rationale if you want to publish this as a fuller style guide.

---

If you'd like, the README can be further expanded with more examples, examples in other languages, or an ESLint rule suggestion to enforce the convention.
