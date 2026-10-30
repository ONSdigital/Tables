## `lib-tables`

`lib` files that are specific to tables.

### Sparkline scales

Both table templates support `sparklines.yAxisScale`:

- `"shared"` (default): one absolute y-axis domain across all rows.
- `"row"`: each row's own minimum and maximum.
- `"relative"`: common percentage-deviation bounds applied to each row's first valid value.
- `"relative-span"`: common percentage scale with each row centred independently, allowing different starting positions.

Relative mode examines every valid point, not just endpoints. For a baseline `b`, deviation is `(value - b) / Math.abs(b)`. The common bounds include zero deviation, and each row's domain is `[b + Math.abs(b) * minimumDeviation, b + Math.abs(b) * maximumDeviation]`. This also supports negative starting values without reversing the axis.

Relative-span mode finds the largest within-row range `(rowMaximum - rowMinimum) / Math.abs(firstValidValue)`. Each row receives that percentage span, centred on the midpoint of its own minimum and maximum. The widest percentage-range line fills the plotting height; a line with half that percentage range uses half the height. This preserves comparable percentage gradients without forcing starting values to align. Six pixels of SVG padding at each edge prevent stroke clipping.

Blank, nonnumeric and nonfinite values are ignored. Rows starting at zero cannot have a percentage deviation, so they are excluded from the relative bounds and use their own absolute extent. Empty rows display `nullText`. Constant domains are expanded by one unit on either side to avoid a degenerate scale.

`yAxisRange: [min, max]` overrides all modes. With automatic ranges, `drawZero: true` additionally extends each domain to include zero; use `false` to preserve the percentage bounds. Domains are calculated from all data rows before pagination.

`sparklines.height` sets SVG height in pixels (default 70, minimum 20). `sparklines.drawBaseline: true` adds a dotted guide at each row's first valid value without changing the scale domain; the default is false.