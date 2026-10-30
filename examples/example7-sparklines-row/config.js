config = {
    "graphicDataURL": "data.csv",
    "colTypes": "nnnnnnnn",
    "nullText": "-",
    "firstColHeader": "Series",
    "numberFormat": ",.0f",
    "tableDescription": "Illustrative series from 2019 to 2024. Each sparkline has its own y-axis range, from that row's minimum to its maximum.",
    "sourceText": "Illustrative data",
    "minColWidth": 70,
    "maxColWidth": 180,
    "categoryIcons": { "enabled": false, "columns": [] },
    "arrowIcons": { "enabled": false },
    "bars": { "enabled": false },
    "sparklines": {
        "enabled": true,
        "columns": ["2019", "2024"],
        "title": "2019-2024",
        "colourPalette": [ONScolours.oceanBlue],
        "yAxisRange": "auto",
        "yAxisScale": "row",
        "drawZero": false
    },
    "freezeFirstColumn": { "enabled": false },
    "pagination": { "enabled": false }
};