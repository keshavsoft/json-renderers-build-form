# json-renderers-build-form

Build a form from a supplied set of columns, then render it into the page with `json-to-dom`.

The current package entry point is the highest versioned source in this repository: `src/v10`. Its `form.simple` renderer uses each column's `columnName` to create a field. The current recipe emits a default text input for every column; the richer field metadata and sample records are not yet mapped into the rendered form. See the [form data flow guide](docs/form-data-flow.md) for the implementation details.

## Install

```bash
npm install json-renderers-build-form
```

Package listing: [json-renderers-build-form on npm](https://www.npmjs.com/package/json-renderers-build-form). Browse the [published docs](https://keshavsoft.github.io/json-renderers-build-form/) for the Monaco sample and data-flow guide.

## Render a form

```js
import render from "json-renderers-build-form";

render({
  type: "simple",
  columns: [
    { columnName: "itemName" },
    { columnName: "category" },
    { columnName: "baseUnit" }
  ],
  data: [
    { itemName: "High tensile bolt", category: "Fasteners", baseUnit: "kgs" }
  ],
  targetHtmlId: "form-host"
});
```

Create an element with `id="form-host"` before calling `render`. The renderer builds the `form.simple` JSON spec from `columns` and mounts it in that element. `data` is part of the renderer input and is passed to the instruction runner, but the current `form.simple` field-building instruction does not read the records or prefill the controls.

In the browser bundle, the same renderer is registered at `window.ks.jsonRenderers.build.form.render`. The checked-in sample uses that global:

```js
window.ks.jsonRenderers.build.form.render({
  type: "simple",
  columns,
  data,
  targetHtmlId: "dom-render-container",
  appendPosition: "replace"
});
```

The `type` value is the variant name (`"simple"`); the family is already fixed to `form` by this package. `targetHtmlId` is required to mount the output. `classToApply` defaults to an empty string, `appendPosition` defaults to `"replace"`, and `showLog` is optional.

## What `form.simple` renders today

The renderer creates a Bootstrap card titled **Data Entry Form**, adds one field per column, and includes Reset and Submit buttons. Each field uses `columnName` for its label, `id`, and `name`, with a placeholder in the form `Enter <columnName>...`.

The sample's column objects also include `label`, `type`, `width`, `placeholder`, `required`, and `options`. Those properties are not applied by the current `form.simple` template, so a column marked `type: "select"` still renders as a text input. The sample data records are passed to the renderer but are not shown as initial field values. The buttons are rendered as markup; this package entry point does not add application-specific save handling.

## Run the browser sample

The browser example is in [`samples/form/v1/containers/form/`](samples/form/v1/containers/form/). It loads the current bundle from `docs/dist/v10/min.js`, reads `columns.json` and `data.json`, and renders into `dom-render-container`.

The published [docs homepage](https://keshavsoft.github.io/json-renderers-build-form/) links to the [Monaco browser sample](https://keshavsoft.github.io/json-renderers-build-form/monaco/v1/) and the current bundle.

From the repository root, start the static server:

```bash
npx serve .
```

Then open `http://localhost:3000/samples/form/v1/containers/form/` (or the equivalent path on the port printed by the server).

The rendered browser view shows the generated card and its three fields. The field names and default text inputs reflect the current implementation described above. The sample includes Bootstrap 5 CSS for styling.

## Source and build versions

- Package version: `1.10.1`.
- Highest versioned source directory: `src/v10`.
- `src/index.js` re-exports `src/v10/index.js`.
- `vite.config.js` selects the highest `src/vN` directory for builds and writes the bundle under `docs/dist/v10/` (with the latest bundle also copied to `docs/dist/min.js`).

The version in a sample path, such as `samples/form/v1`, identifies that sample collection; it is separate from the package version and source directory version.
