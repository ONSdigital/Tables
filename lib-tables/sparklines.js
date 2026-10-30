function sparklineValues(row, columns) {
    return columns.map(col => {
        const raw = (row[col] ?? "").toString().trim();
        return raw === "" ? null : +raw;
    }).filter(value => value !== null && Number.isFinite(value));
}

export function createSparklineScales(rows, columns, settings) {
    const width = 150;
    const height = Number.isFinite(settings.height) && settings.height >= 20 ? settings.height : 70;
    const pad = 6;
    const valuesByRow = new Map(rows.map(row => [row, sparklineValues(row, columns)]));
    const allValues = Array.from(valuesByRow.values()).flat();
    const fixedDomain = Array.isArray(settings.yAxisRange) &&
        settings.yAxisRange.length === 2 &&
        settings.yAxisRange.every(value => Number.isFinite(+value))
        ? settings.yAxisRange.map(Number) : null;
    let relativeMin = 0;
    let relativeMax = 0;
    let relativeSpan = 0;

    if (settings.yAxisScale === "relative" || settings.yAxisScale === "relative-span") {
        for (const values of valuesByRow.values()) {
            const baseline = values[0];
            if (!baseline) continue;
            const extent = d3.extent(values);
            relativeSpan = Math.max(relativeSpan, (extent[1] - extent[0]) / Math.abs(baseline));
            for (const value of values) {
                const deviation = (value - baseline) / Math.abs(baseline);
                relativeMin = Math.min(relativeMin, deviation);
                relativeMax = Math.max(relativeMax, deviation);
            }
        }
    }

    function scaleFor(values) {
        let domain = fixedDomain ? [...fixedDomain] : values.length ? d3.extent(values) : [0, 1];
        if (!fixedDomain && settings.yAxisScale === "relative" && values[0]) {
            const baseline = values[0];
            domain = [baseline + Math.abs(baseline) * relativeMin,
                baseline + Math.abs(baseline) * relativeMax];
        }
        if (!fixedDomain && settings.yAxisScale === "relative-span" && values[0] && relativeSpan > 0) {
            const midpoint = domain[0] + (domain[1] - domain[0]) / 2;
            const halfSpan = Math.abs(values[0]) * relativeSpan / 2;
            domain = [midpoint - halfSpan, midpoint + halfSpan];
        }
        if (!fixedDomain && settings.drawZero) {
            domain[0] = Math.min(domain[0], 0);
            domain[1] = Math.max(domain[1], 0);
        }
        if (domain[0] === domain[1]) {
            domain[0] -= 1;
            domain[1] += 1;
        }
        return d3.scaleLinear().domain(domain).range([height - pad, pad]);
    }

    const sharedY = scaleFor(allValues);
    const rowScales = new Map();
    if (["row", "relative", "relative-span"].includes(settings.yAxisScale)) {
        for (const [row, values] of valuesByRow) rowScales.set(row, scaleFor(values));
    }
    return {
        width,
        height,
        x: d3.scalePoint().domain(columns).range([pad, width - pad]),
        y: sharedY,
        yForRow: row => rowScales.get(row) || sharedY
    };
}

/**
 * Draw a sparkline inside a table cell.
 *
 * Creates a sparkline from the columns specified in `d.cols`, optionally
 * shading the area back to zero and adding a screen-reader-only description.
 *
 * @param {Object} params Function parameters.
 * @param {d3.Selection} params.cell D3 selection of the target table cell.
 * @param {Object} params.row Row data object.
 * @param {Object} params.d Sparkline column definition.
 * @param {string[]} params.d.cols Columns to include in the sparkline series.
 * @param {string} params.d.title Accessible label used for screen readers.
 * @param {Object} params.config Table configuration object.
 * @param {string} params.config.nullText Text displayed when no valid data exists.
 * @param {Object} params.config.sparklines Sparkline configuration.
 * @param {boolean} params.config.sparklines.drawZero Whether to draw a zero line and shaded area.
 * @param {string[]} params.config.sparklines.colourPalette Colour palette for sparkline rendering.
 * @param {Object} params.sparklineScales Precomputed sparkline scales.
 * @param {number} params.sparklineScales.width SVG width.
 * @param {number} params.sparklineScales.height SVG height.
 * @param {d3.ScalePoint} params.sparklineScales.x X scale.
 * @param {d3.ScaleLinear} params.sparklineScales.y Y scale.
 * @returns {void}
 */
export function addSparkline({
    cell,
    row,
    d,
    config,
    sparklineScales
}) {
    const series = d.cols
        .map(col => {
            const raw = (row[col] ?? "").toString().trim();
            return {
                col,
                value: raw === "" ? null : +raw
            };
        })
        .filter(p => p.value !== null && Number.isFinite(p.value));

    if (!series.length) {
        cell.text(config.nullText);
        return;
    }

    const svg = cell.append("svg")
        .attr("width", sparklineScales.width)
        .attr("height", sparklineScales.height)
        .attr("aria-hidden", "true");

    const y = sparklineScales.yForRow ? sparklineScales.yForRow(row) : sparklineScales.y;
    if (config.sparklines.drawBaseline) {
        const baselineY = y(series[0].value);
        svg.append("line")
            .attr("x1", sparklineScales.x.range()[0])
            .attr("x2", sparklineScales.x.range()[1])
            .attr("y1", baselineY)
            .attr("y2", baselineY)
            .attr("stroke", ONScolours.grey40)
            .attr("stroke-width", 1)
            .attr("stroke-dasharray", "2,3");
    }
    const line = d3.line()
        .x(d => sparklineScales.x(d.col))
        .y(d => y(d.value));

    if (config.sparklines.drawZero) {
        const zeroY = y(0);

        const area = d3.area()
            .x(d => sparklineScales.x(d.col))
            .y0(zeroY)
            .y1(d => y(d.value));

        svg.append("path")
            .datum(series)
            .attr("fill", config.sparklines.colourPalette[0])
            .attr("fill-opacity", 0.2)
            .attr("d", area);

        svg.append("line")
            .attr("x1", sparklineScales.x.range()[0])
            .attr("x2", sparklineScales.x.range()[1])
            .attr("y1", zeroY)
            .attr("y2", zeroY)
            .attr("stroke", ONScolours.grey40)
            .attr("stroke-width", 1);
    }

    svg.append("path")
        .datum(series)
        .attr("fill", "none")
        .attr("stroke", config.sparklines.colourPalette[0])
        .attr("stroke-width", 2.5)
        .attr("stroke-linecap", "round")
        .attr("stroke-linejoin", "round")
        .attr("d", line);

    const descriptionText = series
        .map(v => `${v.col}: ${v.value !== null && !isNaN(v.value) ? v.value : config.nullText}`)
        .join(", ");

    cell.append("span")
        .attr("class", "visually-hidden")
        .text(`${d.title} — ${descriptionText}`);
}