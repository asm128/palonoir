"use strict";

globalThis.palonoirModel = {
    "item":  {
                 "links":  {
                               "self":  "https://palonoir.example/Project_A/AITEM-101"
                           },
                 "data":  {
                              "type":  "workitems",
                              "id":  "Project_A/AITEM-101",
                              "attributes":  {
                                                 "id":  "AITEM-101",
                                                 "type":  "wi_API",
                                                 "title":  "readSignalSample_API_1",
                                                 "description":  {
                                                                     "type":  "text/html",
                                                                     "value":  "\u003cp\u003eExposes the signal routing capability to its consumers.\u003c/p\u003e"
                                                                 },
                                                 "severity":  "normal",
                                                 "priority":  "50",
                                                 "status":  "reviewed",
                                                 "created":  "2026-06-03T06:00:00.0000000-03:00",
                                                 "updated":  "2026-10-01T06:00:00.0000000-03:00",
                                                 "fld_prototype":  {
                                                                                "type":  "text/plain",
                                                                                "value":  "Sample readSignalSample(Channel channel);"
                                                                            },
                                                 "fld_interfaceContract":  {
                                                                               "type":  "text/html",
                                                                               "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eInput\u003c/th\u003e\u003cth\u003eOutput\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003echannel\u003c/td\u003e\u003ctd\u003esample\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003emode\u003c/td\u003e\u003ctd\u003estatus\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                           }
                                             },
                              "relationships":  {
                                                    "project":  {
                                                                    "data":  {
                                                                                 "type":  "projects",
                                                                                 "id":  "Project_A"
                                                                             }
                                                                },
                                                    "linkedWorkItems":  {
                                                                            "data":  [
                                                                                         {
                                                                                             "type":  "linkedworkitems",
                                                                                             "id":  "Project_A/AITEM-101/contains/Project_A/AITEM-102"
                                                                                         },
                                                                                         {
                                                                                             "type":  "linkedworkitems",
                                                                                             "id":  "Project_A/AITEM-101/contains/Project_A/AITEM-103"
                                                                                         }
                                                                                     ],
                                                                            "links":  {
                                                                                          "related":  "https://palonoir.example/Project_A/AITEM-101/linkedworkitems"
                                                                                      }
                                                                        },
                                                    "author":  {
                                                                   "data":  {
                                                                                "type":  "users",
                                                                                "id":  "demo_author"
                                                                            }
                                                               },
                                                    "assignee":  {
                                                                     "data":  [
                                                                                  {
                                                                                      "type":  "users",
                                                                                      "id":  "aitem_owner"
                                                                                  }
                                                                              ]
                                                                 }
                                                },
                              "links":  {
                                            "self":  "https://palonoir.example/Project_A/AITEM-101",
                                            "portal":  "https://palonoir.example/Project_A/AITEM-101/view"
                                        }
                          },
                 "included":  [
                                  {
                                      "type":  "linkedworkitems",
                                      "id":  "Project_A/AITEM-101/contains/Project_A/AITEM-102",
                                      "attributes":  {
                                                         "suspect":  false
                                                     },
                                      "links":  {
                                                    "self":  "https://palonoir.example/Project_A/AITEM-101/contains/Project_A/AITEM-102"
                                                }
                                  },
                                  {
                                      "type":  "linkedworkitems",
                                      "id":  "Project_A/AITEM-101/contains/Project_A/AITEM-103",
                                      "attributes":  {
                                                         "suspect":  false
                                                     },
                                      "links":  {
                                                    "self":  "https://palonoir.example/Project_A/AITEM-101/contains/Project_A/AITEM-103"
                                                }
                                  },
                                  {
                                      "type":  "workitems",
                                      "id":  "Project_A/AITEM-102",
                                      "attributes":  {
                                                         "id":  "AITEM-102",
                                                         "type":  "wi_highLevelReq",
                                                         "title":  "readSignalSample_HLR_1",
                                                         "status":  "reviewed"
                                                     }
                                  },
                                  {
                                      "type":  "workitems",
                                      "id":  "Project_A/AITEM-103",
                                      "attributes":  {
                                                         "id":  "AITEM-103",
                                                         "type":  "wi_highLevelReq",
                                                         "title":  "readSignalSample_HLR_2",
                                                         "status":  "reviewed"
                                                     }
                                  }
                              ]
             }
};
