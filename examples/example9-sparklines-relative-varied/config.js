config = {
    "graphicDataURL": "data.csv",
    "colTypes": "nnnnnnnnnnnnnn",
    "nullText": "-",
    "firstColHeader": "Series",
    "numberFormat": ",.0f",
    "tableDescription": "Illustrative monthly series with rises and falls. Compact sparklines share percentage bounds of 20% below to 25% above each row's January value. A dotted guide marks each row's starting value.",
    "sourceText": "Illustrative data",
    "minColWidth": 60,
    "maxColWidth": 180,
    "categoryIcons": { "enabled": false, "columns": [] },
    "arrowIcons": { "enabled": false },
    "bars": { "enabled": false },
    "sparklines": {
        "enabled": true,
        "columns": ["Jan", "Dec"],
        "title": "Jan-Dec",
        "colourPalette": [ONScolours.oceanBlue],
        "yAxisRange": "auto",
        "yAxisScale": "relative",
        "height": 40,
        "drawBaseline": true,
        "drawZero": false
    },
    "freezeFirstColumn": { "enabled": false },
    "pagination": { "enabled": false }
};