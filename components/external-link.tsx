// only tested whatsappflow 
{
  "version": "7.3",
  "screens": [
    {
      "id": "RECOMMEND",
      "title": "Home",
      "terminal": false,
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
                "text": "Hijfkjf This is title"
              },
              {
                "type": "TextInput",
                "required": true,
                "label": "Text Input",
                "name": "text_input"
              },
              {
                "type": "RadioButtonsGroup",
                "label": "Choose One",
                "name": "recommend_radio",
                "data-source": [
                  { "id": "0", "title": "Yes" },
                  { "id": "1", "title": "No" },
                  { "id": "2", "title": "No" }
                ],
                "required": true
              },
              {
                "type": "TextArea",
                "required": true,
                "label": "Text Area",
                "name": "text_area"
              }
            ]
          },
          {
            "type": "Footer",
            "label": "Continue here",
            "on-click-action": {
              "name": "navigate",
              "next": {
                "type": "screen",
                "name": "RATES"
              },
              "payload": {
                "recommend_radio":"$form.recommend_radio"
              
              }
            }
          }
        ]
      }
    },
    {
      "id": "RATES",
      "title": "Rate Us",
      "terminal": false,
      "data": {
        "recommend_radio":{
          "type":"string",
          "__example__":"Example"
        }
      },
      "layout": {
        "type": "SingleColumnLayout",
        "children": [
          {
            "type": "TextHeading",
            "text": "How would you rate us?"
          },
          {
            "type": "RadioButtonsGroup",
            "label": "Rating",
            "name": "rating",
            "data-source": [
              { "id": "1", "title": "⭐" },
              { "id": "2", "title": "⭐⭐" },
              { "id": "3", "title": "⭐⭐⭐" },
              { "id": "4", "title": "⭐⭐⭐⭐" },
              { "id": "5", "title": "⭐⭐⭐⭐⭐" }
            ],
            "required": true
          },
          {
            "type": "Footer",
            "label": "Submit",
            "on-click-action": {
              "name": "navigate",
              "next": {
                "type": "screen",
                "name": "RAT"
              },
              "payload": {}
            }
          }
        ]
      }
    },
    {
      "id": "RAT",
      "title": "Rate Us",
      "terminal": true,
      "data": {
        
      },
      "layout": {
        "type": "SingleColumnLayout",
        "children": [
          {
            "type": "TextHeading",
            "text": "How would you rate us?"
          },
          {
            "type": "RadioButtonsGroup",
            "label": "Rating",
            "name": "rating",
            "data-source": [
              { "id": "1", "title": "⭐" },
              { "id": "2", "title": "⭐⭐" },
              { "id": "3", "title": "⭐⭐⭐" },
              { "id": "4", "title": "⭐⭐⭐⭐" },
              { "id": "5", "title": "⭐⭐⭐⭐⭐" }
            ],
            "required": true
          },
          {
            "type": "Footer",
            "label": "Submit",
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
