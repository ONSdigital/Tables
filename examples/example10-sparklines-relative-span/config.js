config = {
    "graphicDataURL": "data.csv",
    "colTypes": "nnnnnnnn",
    "nullText": "-",
    "firstColHeader": "Series",
    "numberFormat": ",.0f",
    "tableDescription": "Illustrative series from 2019 to 2024. The largest within-row percentage range, 20%, fills the plotting height. Other percentage changes use proportional heights. Each line is centred independently, so starting positions differ between rows.",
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
        "yAxisScale": "relative-span",
        "drawZero": false
    },
    "freezeFirstColumn": { "enabled": false },
    "pagination": { "enabled": false }
};