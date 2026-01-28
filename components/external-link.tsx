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

/// code for games whatsappflow 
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
                "text": "Fill up this form"
              },
              {
                "type": "TextInput",
                "required": true,
                "label": "UID",
                "name": "text_input"
              },
              {
                "type": "RadioButtonsGroup",
                "label": "Choose One",
                "name": "recommend_radio",
                "data-source": [
                  { "id": "0", "title": "Product 1" },
                  { "id": "1", "title": "Product 2" },
                  { "id": "2", "title": "Product 3" }
                ],
                "required": true
              },
              {
                "type": "TextArea",
                "required": true,
                "label": "Name or any remark",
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
            "text": "Select Package"
          },
          {
            "type": "RadioButtonsGroup",
            "label": "Rating",
            "name": "rating",
            "data-source": [
              { "id": "1", "title": "Package1" },
              { "id": "2", "title": "Package2" },
              { "id": "3", "title": "Package3" },
              { "id": "4", "title": "Package4" },
              { "id": "5", "title": "Package5" }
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
                "type": "PhotoPicker",
                "name": "photo_picker",
                "label": "Upload photos",
                "description": "Please attach images about the received items",
                "photo-source": "camera_gallery",
                "min-uploaded-photos": 1,
                "max-uploaded-photos": 10,
                "max-file-size-kb": 10240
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
