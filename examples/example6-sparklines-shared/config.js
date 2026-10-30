config = {
    "graphicDataURL": "data.csv",
    "colTypes": "nnnnnnnn",
    "nullText": "-",
    "firstColHeader": "Series",
    "numberFormat": ",.0f",
    "tableDescription": "Illustrative series from 2019 to 2024. All sparklines share a y-axis range of 1,000 to 120,000.",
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
        "yAxisScale": "shared",
        "drawZero": false
    },
    "freezeFirstColumn": { "enabled": false },
    "pagination": { "enabled": false }
};