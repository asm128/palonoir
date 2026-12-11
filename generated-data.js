"use strict";

globalThis.palonoirProjectData = [
    {
        "name":  "Project_A",
        "prefix":  "ITEM_A",
        "items":  [
                      {
                          "file":  "ITEM_A-101.json",
                          "document":  {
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
                                       }
                      },
                      {
                          "file":  "ITEM_A-102.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/ITEM_A-102"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/ITEM_A-102",
                                                                     "attributes":  {
                                                                                        "id":  "ITEM_A-102",
                                                                                        "type":  "wi_check",
                                                                                        "title":  "Example item 2",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThis neutral fixture demonstrates the first comparison variation.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "high",
                                                                                        "priority":  "75",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-01-03T09:00:00.0000000+00:00",
                                                                                        "updated":  "2026-03-03T12:00:00.0000000+00:00",
                                                                                        "fld_demoText":  {
                                                                                                             "type":  "text/plain",
                                                                                                             "value":  "Generic text variation 1-2."
                                                                                                         },
                                                                                        "fld_demoMetric":  20,
                                                                                        "fld_demoFlag":  true,
                                                                                        "fld_demoTable":  {
                                                                                                              "type":  "text/html",
                                                                                                              "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eKey\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eExample\u003c/td\u003e\u003ctd\u003e2\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                          },
                                                                                        "fld_demoLink":  "https://palonoir.example/Project_A/ITEM_A-102",
                                                                                        "fld_demoList":  [
                                                                                                             "entry-2",
                                                                                                             "entry-3"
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
                                                                                   "self":  "https://palonoir.example/Project_A/ITEM_A-102",
                                                                                   "portal":  "https://palonoir.example/Project_A/ITEM_A-102/view"
                                                                               }
                                                                 }
                                                    }
                                       }
                      },
                      {
                          "file":  "ITEM_A-103.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/ITEM_A-103"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/ITEM_A-103",
                                                                     "attributes":  {
                                                                                        "id":  "ITEM_A-103",
                                                                                        "type":  "wi_record",
                                                                                        "title":  "Example item 3",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThis neutral fixture demonstrates the first comparison variation.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "low",
                                                                                        "priority":  "25",
                                                                                        "status":  "complete",
                                                                                        "created":  "2026-01-04T09:00:00.0000000+00:00",
                                                                                        "updated":  "2026-03-04T12:00:00.0000000+00:00",
                                                                                        "fld_demoText":  {
                                                                                                             "type":  "text/plain",
                                                                                                             "value":  "Generic text variation 1-3."
                                                                                                         },
                                                                                        "fld_demoMetric":  30,
                                                                                        "fld_demoFlag":  false,
                                                                                        "fld_demoTable":  {
                                                                                                              "type":  "text/html",
                                                                                                              "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eKey\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eExample\u003c/td\u003e\u003ctd\u003e3\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                          },
                                                                                        "fld_demoLink":  "https://palonoir.example/Project_A/ITEM_A-103",
                                                                                        "fld_demoList":  [
                                                                                                             "entry-3",
                                                                                                             "entry-4"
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
                                                                                   "self":  "https://palonoir.example/Project_A/ITEM_A-103",
                                                                                   "portal":  "https://palonoir.example/Project_A/ITEM_A-103/view"
                                                                               }
                                                                 }
                                                    }
                                       }
                      }
                  ]
    },
    {
        "name":  "Project_B",
        "prefix":  "ITEM_B",
        "items":  [
                      {
                          "file":  "ITEM_B-101.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/ITEM_B-101"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/ITEM_B-101",
                                                                     "attributes":  {
                                                                                        "id":  "ITEM_B-101",
                                                                                        "type":  "wi_example",
                                                                                        "title":  "Example item 1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThis neutral fixture demonstrates an alternate comparison variation.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "high",
                                                                                        "priority":  "75",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-01-04T09:00:00.0000000+00:00",
                                                                                        "updated":  "2026-03-05T12:00:00.0000000+00:00",
                                                                                        "fld_demoText":  {
                                                                                                             "type":  "text/plain",
                                                                                                             "value":  "Generic text variation 2-1."
                                                                                                         },
                                                                                        "fld_demoMetric":  "10",
                                                                                        "fld_demoFlag":  true,
                                                                                        "fld_demoTable":  {
                                                                                                              "type":  "text/html",
                                                                                                              "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eKey\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eExample\u003c/td\u003e\u003ctd\u003e2\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                          },
                                                                                        "fld_demoLink":  "https://palonoir.example/Project_B/ITEM_B-101",
                                                                                        "fld_demoList":  [
                                                                                                             "entry-1",
                                                                                                             "entry-3"
                                                                                                         ],
                                                                                        "fld_demoShared":  "shared neutral value",
                                                                                        "fld_demoProjectOnly":  "This generic field exists only in one project."
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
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
                                                                                                                             "id":  "item_b_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/ITEM_B-101",
                                                                                   "portal":  "https://palonoir.example/Project_B/ITEM_B-101/view"
                                                                               }
                                                                 }
                                                    }
                                       }
                      },
                      {
                          "file":  "ITEM_B-102.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/ITEM_B-102"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/ITEM_B-102",
                                                                     "attributes":  {
                                                                                        "id":  "ITEM_B-102",
                                                                                        "type":  "wi_check",
                                                                                        "title":  "Example item 2",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThis neutral fixture demonstrates an alternate comparison variation.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "low",
                                                                                        "priority":  "25",
                                                                                        "status":  "complete",
                                                                                        "created":  "2026-01-05T09:00:00.0000000+00:00",
                                                                                        "updated":  "2026-03-06T12:00:00.0000000+00:00",
                                                                                        "fld_demoText":  {
                                                                                                             "type":  "text/plain",
                                                                                                             "value":  "Generic text variation 2-2."
                                                                                                         },
                                                                                        "fld_demoMetric":  "20",
                                                                                        "fld_demoFlag":  false,
                                                                                        "fld_demoTable":  {
                                                                                                              "type":  "text/html",
                                                                                                              "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eKey\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eExample\u003c/td\u003e\u003ctd\u003e3\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                          },
                                                                                        "fld_demoLink":  "https://palonoir.example/Project_B/ITEM_B-102",
                                                                                        "fld_demoList":  [
                                                                                                             "entry-2",
                                                                                                             "entry-4"
                                                                                                         ],
                                                                                        "fld_demoShared":  "shared neutral value",
                                                                                        "fld_demoProjectOnly":  "This generic field exists only in one project."
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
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
                                                                                                                             "id":  "item_b_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/ITEM_B-102",
                                                                                   "portal":  "https://palonoir.example/Project_B/ITEM_B-102/view"
                                                                               }
                                                                 }
                                                    }
                                       }
                      },
                      {
                          "file":  "ITEM_B-103.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/ITEM_B-103"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/ITEM_B-103",
                                                                     "attributes":  {
                                                                                        "id":  "ITEM_B-103",
                                                                                        "type":  "wi_record",
                                                                                        "title":  "Example item 3",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThis neutral fixture demonstrates an alternate comparison variation.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "draft",
                                                                                        "created":  "2026-01-06T09:00:00.0000000+00:00",
                                                                                        "updated":  "2026-03-07T12:00:00.0000000+00:00",
                                                                                        "fld_demoText":  {
                                                                                                             "type":  "text/plain",
                                                                                                             "value":  "Generic text variation 2-3."
                                                                                                         },
                                                                                        "fld_demoMetric":  "30",
                                                                                        "fld_demoFlag":  true,
                                                                                        "fld_demoTable":  {
                                                                                                              "type":  "text/html",
                                                                                                              "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eKey\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eExample\u003c/td\u003e\u003ctd\u003e4\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                          },
                                                                                        "fld_demoLink":  "https://palonoir.example/Project_B/ITEM_B-103",
                                                                                        "fld_demoList":  [
                                                                                                             "entry-3",
                                                                                                             "entry-5"
                                                                                                         ],
                                                                                        "fld_demoShared":  "shared neutral value",
                                                                                        "fld_demoProjectOnly":  "This generic field exists only in one project."
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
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
                                                                                                                             "id":  "item_b_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/ITEM_B-103",
                                                                                   "portal":  "https://palonoir.example/Project_B/ITEM_B-103/view"
                                                                               }
                                                                 }
                                                    }
                                       }
                      }
                  ]
    },
    {
        "name":  "Project_C",
        "prefix":  "ITEM_C",
        "items":  [
                      {
                          "file":  "ITEM_C-101.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/ITEM_C-101"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/ITEM_C-101",
                                                                     "attributes":  {
                                                                                        "id":  "ITEM_C-101",
                                                                                        "type":  "wi_example",
                                                                                        "title":  "Example item 1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThis neutral fixture demonstrates another comparison variation.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "low",
                                                                                        "priority":  "25",
                                                                                        "status":  "complete",
                                                                                        "created":  "2026-01-06T09:00:00.0000000+00:00",
                                                                                        "updated":  "2026-03-08T12:00:00.0000000+00:00",
                                                                                        "fld_demoText":  {
                                                                                                             "type":  "text/plain",
                                                                                                             "value":  "Generic text variation 3-1."
                                                                                                         },
                                                                                        "fld_demoMetric":  {
                                                                                                               "type":  "text/plain",
                                                                                                               "value":  "metric 10"
                                                                                                           },
                                                                                        "fld_demoFlag":  false,
                                                                                        "fld_demoTable":  {
                                                                                                              "type":  "text/html",
                                                                                                              "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eKey\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eExample\u003c/td\u003e\u003ctd\u003e3\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                          },
                                                                                        "fld_demoLink":  "https://palonoir.example/Project_C/ITEM_C-101",
                                                                                        "fld_demoList":  [
                                                                                                             "entry-1",
                                                                                                             "entry-4"
                                                                                                         ],
                                                                                        "fld_demoShared":  "shared neutral value"
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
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
                                                                                                                             "id":  "item_c_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/ITEM_C-101",
                                                                                   "portal":  "https://palonoir.example/Project_C/ITEM_C-101/view"
                                                                               }
                                                                 }
                                                    }
                                       }
                      },
                      {
                          "file":  "ITEM_C-102.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/ITEM_C-102"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/ITEM_C-102",
                                                                     "attributes":  {
                                                                                        "id":  "ITEM_C-102",
                                                                                        "type":  "wi_check",
                                                                                        "title":  "Example item 2",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThis neutral fixture demonstrates another comparison variation.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "draft",
                                                                                        "created":  "2026-01-07T09:00:00.0000000+00:00",
                                                                                        "updated":  "2026-03-09T12:00:00.0000000+00:00",
                                                                                        "fld_demoText":  {
                                                                                                             "type":  "text/plain",
                                                                                                             "value":  "Generic text variation 3-2."
                                                                                                         },
                                                                                        "fld_demoMetric":  {
                                                                                                               "type":  "text/plain",
                                                                                                               "value":  "metric 20"
                                                                                                           },
                                                                                        "fld_demoFlag":  true,
                                                                                        "fld_demoTable":  {
                                                                                                              "type":  "text/html",
                                                                                                              "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eKey\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eExample\u003c/td\u003e\u003ctd\u003e4\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                          },
                                                                                        "fld_demoLink":  "https://palonoir.example/Project_C/ITEM_C-102",
                                                                                        "fld_demoList":  [
                                                                                                             "entry-2",
                                                                                                             "entry-5"
                                                                                                         ],
                                                                                        "fld_demoShared":  "shared neutral value"
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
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
                                                                                                                             "id":  "item_c_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/ITEM_C-102",
                                                                                   "portal":  "https://palonoir.example/Project_C/ITEM_C-102/view"
                                                                               }
                                                                 }
                                                    }
                                       }
                      },
                      {
                          "file":  "ITEM_C-103.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/ITEM_C-103"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/ITEM_C-103",
                                                                     "attributes":  {
                                                                                        "id":  "ITEM_C-103",
                                                                                        "type":  "wi_record",
                                                                                        "title":  "Example item 3",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThis neutral fixture demonstrates another comparison variation.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "high",
                                                                                        "priority":  "75",
                                                                                        "status":  "active",
                                                                                        "created":  "2026-01-08T09:00:00.0000000+00:00",
                                                                                        "updated":  "2026-03-10T12:00:00.0000000+00:00",
                                                                                        "fld_demoText":  {
                                                                                                             "type":  "text/plain",
                                                                                                             "value":  "Generic text variation 3-3."
                                                                                                         },
                                                                                        "fld_demoMetric":  {
                                                                                                               "type":  "text/plain",
                                                                                                               "value":  "metric 30"
                                                                                                           },
                                                                                        "fld_demoFlag":  false,
                                                                                        "fld_demoTable":  {
                                                                                                              "type":  "text/html",
                                                                                                              "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eKey\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eExample\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                          },
                                                                                        "fld_demoLink":  "https://palonoir.example/Project_C/ITEM_C-103",
                                                                                        "fld_demoList":  [
                                                                                                             "entry-3",
                                                                                                             "entry-6"
                                                                                                         ],
                                                                                        "fld_demoShared":  "shared neutral value"
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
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
                                                                                                                             "id":  "item_c_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/ITEM_C-103",
                                                                                   "portal":  "https://palonoir.example/Project_C/ITEM_C-103/view"
                                                                               }
                                                                 }
                                                    }
                                       }
                      }
                  ]
    }
];
