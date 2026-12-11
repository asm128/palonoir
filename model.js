"use strict";

globalThis.palonoirModel = {
    "item":  {
                 "links":  {
                               "self":  "https://palonoir.example/Project_A/ITEM_A-101"
                           },
                 "data":  {
                              "type":  "workitems",
                              "id":  "Project_A/ITEM_A-101",
                              "attributes":  {
                                                 "id":  "ITEM_A-101",
                                                 "type":  "wi_example",
                                                 "title":  "Example item 1",
                                                 "description":  {
                                                                     "type":  "text/html",
                                                                     "value":  "\u003cp\u003eThis neutral fixture demonstrates the first comparison variation.\u003c/p\u003e"
                                                                 },
                                                 "severity":  "normal",
                                                 "priority":  "50",
                                                 "status":  "active",
                                                 "created":  "2026-01-02T09:00:00.0000000+00:00",
                                                 "updated":  "2026-03-02T12:00:00.0000000+00:00",
                                                 "fld_demoText":  {
                                                                      "type":  "text/plain",
                                                                      "value":  "Generic text variation 1-1."
                                                                  },
                                                 "fld_demoMetric":  10,
                                                 "fld_demoFlag":  false,
                                                 "fld_demoTable":  {
                                                                       "type":  "text/html",
                                                                       "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eKey\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eExample\u003c/td\u003e\u003ctd\u003e1\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                   },
                                                 "fld_demoLink":  "https://palonoir.example/Project_A/ITEM_A-101",
                                                 "fld_demoList":  [
                                                                      "entry-1",
                                                                      "entry-2"
                                                                  ],
                                                 "fld_demoShared":  "shared neutral value"
                                             },
                              "relationships":  {
                                                    "project":  {
                                                                    "data":  {
                                                                                 "type":  "projects",
                                                                                 "id":  "Project_A"
                                                                             }
                                                                },
                                                    "author":  {
                                                                   "data":  {
                                                                                "type":  "users",
                                                                                "id":  "example_author"
                                                                            }
                                                               },
                                                    "assignee":  {
                                                                     "data":  [
                                                                                  {
                                                                                      "type":  "users",
                                                                                      "id":  "item_a_owner"
                                                                                  }
                                                                              ]
                                                                 }
                                                },
                              "links":  {
                                            "self":  "https://palonoir.example/Project_A/ITEM_A-101",
                                            "portal":  "https://palonoir.example/Project_A/ITEM_A-101/view"
                                        }
                          }
             }
};
