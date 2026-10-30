config = {
    "graphicDataURL": "data.csv",
    "colTypes": "nnnnnnnn",
    "nullText": "-",
    "firstColHeader": "Series",
    "numberFormat": ",.0f",
    "tableDescription": "Illustrative series from 2019 to 2024. All sparklines use a common relative range, from 10% below to 20% above each row's starting value. The row starting at 10,000 has bounds of 9,000 and 12,000.",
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
        "yAxisScale": "relative",
        "drawZero": false
    },
    "freezeFirstColumn": { "enabled": false },
    "pagination": { "enabled": false }
};