# Chart Maker

A static, dependency-free pie chart creator. Edit labels, values and colours, toggle percentages and legend, and export SVG or PNG. Drag a border between two nonzero slices to redistribute their values while preserving the total. All data stays in the browser.

## Run locally

Open `index.html` in a modern browser.

## Development

The chart type selector currently offers Pie chart only. Additional chart types can be added later.

The page follows the system colour preference by default. The circular sun/moon button overrides it and saves the preference locally. Preview colours follow the active theme through CSS; exported chart graphics retain a white background for consistent exports in either theme. Drag handles are excluded from exports.

When changing JavaScript or CSS, increment the asset version query strings in `index.html` in the same commit (currently `v=8`). This helps browsers fetch updated assets rather than cached copies after deployment.
