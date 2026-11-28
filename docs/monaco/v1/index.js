import columns from "./columns.json" with { type: "json" };
import data from "./data.json" with { type: "json" };

const start = () => {
    try {
        // Render the form.simple container from the supplied columns.
        window.ks.jsonRenderers.build.form.render({
            type: "simple",
            data,
            columns,
            targetHtmlId: "dom-render-container",
            classToApply: "",
            appendPosition: "replace"
        });
    } catch (err) {
        console.error("Error in form.simple:", err);
    }
};

start();
