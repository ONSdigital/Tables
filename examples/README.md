# Examples

This folder contains examples of different table templates with different config settings and data. 

These examples use the `script.js` file in the relevant template folder, meaning that if you want to re-use a specific example directly, you will need to update the file paths in the `index.html` file.

## Sparkline scaling examples

These three examples use identical illustrative data, with start and end values printed alongside the trends:

- [Shared scale](example6-sparklines-shared/index.html): `yAxisScale: "shared"` uses the full dataset's minimum and maximum for every row.
- [Per-row scales](example7-sparklines-row/index.html): `yAxisScale: "row"` uses each row's own minimum and maximum.
- [Relative-deviation scales](example8-sparklines-relative/index.html): `yAxisScale: "relative"` finds the minimum and maximum percentage deviations from each row's first valid value across all series, then applies these common bounds to each row's starting value.

For example, a rise from 100,000 to 120,000 sets the upper deviation to 20%. A row starting at 10,000 then has an upper bound of 12,000, even if its own values only reach 11,000. The example also includes a 10% fall, so this row's lower bound is 9,000. Equal percentage changes therefore have equal vertical distances.

All three examples use `drawZero: false` to keep the calculated bounds. A fixed `yAxisRange: [min, max]` overrides the scaling mode. See [sparkline settings](../lib-tables/README.md) for edge cases.

### Compact variation example

[Compact relative variation](example9-sparklines-relative-varied/index.html) adds eight 12-month series with repeated rises and falls. It uses `height: 40` instead of the default 70px and `drawBaseline: true` to mark each row's first valid value with a dotted guide. The shared relative bounds are -20% and +25%, so every line starts at the same vertical position, slightly below the midpoint. The guide represents the starting value, not numeric zero. Adjust `height` in this example's config to compare row density without changing the percentage bounds.

### Relative gradients with independent starts

[Relative-span example](example10-sparklines-relative-span/index.html) uses the same data and SVG dimensions as the first relative example, with `yAxisScale: "relative-span"`. Instead of aligning starting values in a shared -10% to +20% range, it uses the largest within-row percentage range (20%) and centres each line independently. The 20% rise fills the plotting height, the 10% rise uses half, and the 5% rise uses a quarter. The falling row also uses half the height but starts higher. Percentage gradients remain comparable while vertical starting positions differ. Keep `drawZero: false` to preserve this proportional scaling.