// for whatsflow code 

// for single page
{
  "version": "7.3",
  "screens": [
    {
      "id": "RECOMMEND",
      "title": "Feedback 1 of 2 here",
      "terminal": true,
      "data": {},
      "layout": {
        "type": "SingleColumnLayout",
        "children": [
          {
            "type": "Form",
            "name": "form",
            "children": [
              {
                "type": "TextSubheading",
                "text": "Would you recommend"
              }
            ]
          },
          {
            "type": "Footer",
            "label": "Proceed",
            "on-click-action": {
              "name": "complete",
              "payload": {}
            }
          }
        ]
      }
    }
  ]
}
