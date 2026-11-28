# Form data flow

This repository's current path takes a column set, creates a form structure, and mounts that structure in the browser. The `form.simple` example is the reference for what the renderer currently produces.

## The path through the code

1. [`src/index.js`](../src/index.js) exports the current renderer from `src/v10`.
2. [`src/v10/index.js`](../src/v10/index.js) accepts `type`, `columns`, `data`, and DOM options. It calls `json-renderers-run-instructions` with family `form`, variant `type`, and `{ columns, data }`.
3. For `type: "simple"`, the instruction definition selects the `formSimple` base spec and runs `buildFormField`.
4. `buildFormField` walks `data.columns` and appends one field template for each column to the form body.
5. The template uses `columnName` to set the field label, input `id` and `name`, and the default placeholder. `json-to-dom` then mounts the completed spec in `targetHtmlId`.

`vite.config.js` finds the highest `src/vN` folder when building. The current highest folder is `src/v10`; its browser bundle is `docs/dist/v10/min.js`. The browser sample loads this bundle directly.

## Current input shape

The renderer call has this shape:

```js
render({
  type: "simple",
  columns: [
    { columnName: "itemName", label: "Item Name", type: "text", required: true },
    { columnName: "category", label: "Category", type: "select", options: ["Fasteners", "Raw Materials"] }
  ],
  data: [
    { itemName: "High tensile bolt", category: "Fasteners" }
  ],
  targetHtmlId: "form-host"
});
```

`columns` supplies the structure to `form.simple`. At present, the instruction's field template reads only `columnName`. Other column properties, including `label`, `type`, `options`, `placeholder`, `required`, and `width`, do not affect the generated field. Every column therefore produces a text input with a label based on the column name and a default `Enter <columnName>...` placeholder.

The renderer passes the `data` array to the instruction runner, but `buildFormField` reads only `data.columns`. The form fields are not prefilled from the records. In the browser sample, the first record in `data.json` is not displayed in the fields.

## The browser sample

Open [`samples/form/v1/containers/form/index.html`](../samples/form/v1/containers/form/index.html). Its `index.js` imports `columns.json` and `data.json`, then calls `window.ks.jsonRenderers.build.form.render` with `type: "simple"` and target `dom-render-container`.

The rendered card has a **Data Entry Form** heading, one default text input for each of the three columns, and Reset and Submit buttons. In the screenshot, the labels appear as `itemName`, `category`, and `baseUnit`; the category field is a text input even though its column declares `type: "select"`. This is the output of the current template, not a field-type conversion performed by the sample.

The v10 builder constructs and mounts the form DOM. It does not define app-specific handling for submitting or persisting the form values.
