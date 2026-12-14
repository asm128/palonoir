"use strict";

globalThis.palonoirGeneratedProjects = [
    {
        "name":  "Project_A",
        "prefix":  "AITEM",
        "items":  [
                      {
                          "file":  "AITEM-101.json",
                          "document":  {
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
                                       }
                      },
                      {
                          "file":  "AITEM-102.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/AITEM-102"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/AITEM-102",
                                                                     "attributes":  {
                                                                                        "id":  "AITEM-102",
                                                                                        "type":  "wi_highLevelReq",
                                                                                        "title":  "readSignalSample_HLR_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThe capability shall provide a sample whenever the service is available.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-06-05T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-02T06:00:00.0000000-03:00",
                                                                                        "fld_requirement":  {
                                                                                                                "type":  "text/plain",
                                                                                                                "value":  "Provide a sample for every accepted request."
                                                                                                            },
                                                                                        "fld_acceptanceCriteria":  {
                                                                                                                       "type":  "text/plain",
                                                                                                                       "value":  "A request completes within the configured response interval."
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
                                                                                                                                    "id":  "Project_A/AITEM-102/derived_from/Project_A/AITEM-101"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_A/AITEM-102/linkedworkitems"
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
                                                                                   "self":  "https://palonoir.example/Project_A/AITEM-102",
                                                                                   "portal":  "https://palonoir.example/Project_A/AITEM-102/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-102/derived_from/Project_A/AITEM-101",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-102/derived_from/Project_A/AITEM-101"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_A/AITEM-101",
                                                                             "attributes":  {
                                                                                                "id":  "AITEM-101",
                                                                                                "type":  "wi_API",
                                                                                                "title":  "readSignalSample_API_1",
                                                                                                "status":  "reviewed"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "AITEM-103.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/AITEM-103"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/AITEM-103",
                                                                     "attributes":  {
                                                                                        "id":  "AITEM-103",
                                                                                        "type":  "wi_highLevelReq",
                                                                                        "title":  "readSignalSample_HLR_2",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThe capability shall identify samples that cannot be trusted.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-06-07T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-03T06:00:00.0000000-03:00",
                                                                                        "fld_requirement":  {
                                                                                                                "type":  "text/plain",
                                                                                                                "value":  "Report the validity state with every sample."
                                                                                                            },
                                                                                        "fld_acceptanceCriteria":  {
                                                                                                                       "type":  "text/plain",
                                                                                                                       "value":  "Invalid input cannot be reported as valid output."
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
                                                                                                                                    "id":  "Project_A/AITEM-103/derived_from/Project_A/AITEM-101"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_A/AITEM-103/linkedworkitems"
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
                                                                                   "self":  "https://palonoir.example/Project_A/AITEM-103",
                                                                                   "portal":  "https://palonoir.example/Project_A/AITEM-103/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-103/derived_from/Project_A/AITEM-101",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-103/derived_from/Project_A/AITEM-101"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_A/AITEM-101",
                                                                             "attributes":  {
                                                                                                "id":  "AITEM-101",
                                                                                                "type":  "wi_API",
                                                                                                "title":  "readSignalSample_API_1",
                                                                                                "status":  "reviewed"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "AITEM-104.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/AITEM-104"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/AITEM-104",
                                                                     "attributes":  {
                                                                                        "id":  "AITEM-104",
                                                                                        "type":  "wi_lowLevelReq",
                                                                                        "title":  "readSignalSample_LLR_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThe implementation shall acquire one sample from the selected channel.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-06-09T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-04T06:00:00.0000000-03:00",
                                                                                        "fld_requirement":  {
                                                                                                                "type":  "text/plain",
                                                                                                                "value":  "Read exactly one channel value per invocation."
                                                                                                            },
                                                                                        "fld_rationale":  {
                                                                                                              "type":  "text/plain",
                                                                                                              "value":  "A bounded read keeps the interface deterministic."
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
                                                                                                                                    "id":  "Project_A/AITEM-104/refines/Project_A/AITEM-102"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_A/AITEM-104/linkedworkitems"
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
                                                                                   "self":  "https://palonoir.example/Project_A/AITEM-104",
                                                                                   "portal":  "https://palonoir.example/Project_A/AITEM-104/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-104/refines/Project_A/AITEM-102",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-104/refines/Project_A/AITEM-102"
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
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "AITEM-105.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/AITEM-105"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/AITEM-105",
                                                                     "attributes":  {
                                                                                        "id":  "AITEM-105",
                                                                                        "type":  "wi_lowLevelReq",
                                                                                        "title":  "readSignalSample_LLR_2",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThe implementation shall validate the acquired sample before returning it.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-06-11T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-05T06:00:00.0000000-03:00",
                                                                                        "fld_requirement":  {
                                                                                                                "type":  "text/plain",
                                                                                                                "value":  "Validate range and freshness before publishing the sample."
                                                                                                            },
                                                                                        "fld_rationale":  {
                                                                                                              "type":  "text/plain",
                                                                                                              "value":  "Consumers require an explicit validity decision."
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
                                                                                                                                    "id":  "Project_A/AITEM-105/refines/Project_A/AITEM-103"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_A/AITEM-105/linkedworkitems"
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
                                                                                   "self":  "https://palonoir.example/Project_A/AITEM-105",
                                                                                   "portal":  "https://palonoir.example/Project_A/AITEM-105/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-105/refines/Project_A/AITEM-103",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-105/refines/Project_A/AITEM-103"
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
                                       }
                      },
                      {
                          "file":  "AITEM-106.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/AITEM-106"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/AITEM-106",
                                                                     "attributes":  {
                                                                                        "id":  "AITEM-106",
                                                                                        "type":  "wi_sourceCode",
                                                                                        "title":  "readSignalSample.c",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eImplements sample acquisition for the public interface.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-06-13T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-06T06:00:00.0000000-03:00",
                                                                                        "fld_sourcePath":  "source/sample_acquisition.cpp",
                                                                                        "fld_implementationUnit":  {
                                                                                                                       "type":  "text/plain",
                                                                                                                       "value":  "readSignalSample"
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
                                                                                                                                    "id":  "Project_A/AITEM-106/implements/Project_A/AITEM-102"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_A/AITEM-106/implements/Project_A/AITEM-104"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_A/AITEM-106/linkedworkitems"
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
                                                                                   "self":  "https://palonoir.example/Project_A/AITEM-106",
                                                                                   "portal":  "https://palonoir.example/Project_A/AITEM-106/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-106/implements/Project_A/AITEM-102",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-106/implements/Project_A/AITEM-102"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-106/implements/Project_A/AITEM-104",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-106/implements/Project_A/AITEM-104"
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
                                                                             "id":  "Project_A/AITEM-104",
                                                                             "attributes":  {
                                                                                                "id":  "AITEM-104",
                                                                                                "type":  "wi_lowLevelReq",
                                                                                                "title":  "readSignalSample_LLR_1",
                                                                                                "status":  "reviewed"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "AITEM-107.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/AITEM-107"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/AITEM-107",
                                                                     "attributes":  {
                                                                                        "id":  "AITEM-107",
                                                                                        "type":  "wi_sourceCode",
                                                                                        "title":  "readSignalSampleValidate.c",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eImplements validity checks for acquired samples.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-06-15T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-07T06:00:00.0000000-03:00",
                                                                                        "fld_sourcePath":  "source/sample_validation.cpp",
                                                                                        "fld_implementationUnit":  {
                                                                                                                       "type":  "text/plain",
                                                                                                                       "value":  "readSignalSampleValidate"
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
                                                                                                                                    "id":  "Project_A/AITEM-107/implements/Project_A/AITEM-103"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_A/AITEM-107/implements/Project_A/AITEM-105"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_A/AITEM-107/linkedworkitems"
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
                                                                                   "self":  "https://palonoir.example/Project_A/AITEM-107",
                                                                                   "portal":  "https://palonoir.example/Project_A/AITEM-107/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-107/implements/Project_A/AITEM-103",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-107/implements/Project_A/AITEM-103"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-107/implements/Project_A/AITEM-105",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-107/implements/Project_A/AITEM-105"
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
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_A/AITEM-105",
                                                                             "attributes":  {
                                                                                                "id":  "AITEM-105",
                                                                                                "type":  "wi_lowLevelReq",
                                                                                                "title":  "readSignalSample_LLR_2",
                                                                                                "status":  "reviewed"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "AITEM-108.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/AITEM-108"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/AITEM-108",
                                                                     "attributes":  {
                                                                                        "id":  "AITEM-108",
                                                                                        "type":  "wi_testCase",
                                                                                        "title":  "readSignalSample_HLTC_3",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eVerifies through the public interface that the selected channel produces one sample.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-06-17T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-08T06:00:00.0000000-03:00",
                                                                                        "fld_inputs":  {
                                                                                                           "type":  "text/html",
                                                                                                           "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eInput\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003echannel\u003c/td\u003e\u003ctd\u003eprimary\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003emode\u003c/td\u003e\u003ctd\u003esingle\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                       },
                                                                                        "fld_expectedResults":  {
                                                                                                                    "type":  "text/plain",
                                                                                                                    "value":  "One sample is returned for the selected channel."
                                                                                                                },
                                                                                        "fld_outputs":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eOutput\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003esample\u003c/td\u003e\u003ctd\u003eraw\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003evalid\u003c/td\u003e\u003ctd\u003etrue\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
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
                                                                                                                                    "id":  "Project_A/AITEM-108/verifies/Project_A/AITEM-104"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_A/AITEM-108/linkedworkitems"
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
                                                                                   "self":  "https://palonoir.example/Project_A/AITEM-108",
                                                                                   "portal":  "https://palonoir.example/Project_A/AITEM-108/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-108/verifies/Project_A/AITEM-104",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-108/verifies/Project_A/AITEM-104"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_A/AITEM-104",
                                                                             "attributes":  {
                                                                                                "id":  "AITEM-104",
                                                                                                "type":  "wi_lowLevelReq",
                                                                                                "title":  "readSignalSample_LLR_1",
                                                                                                "status":  "reviewed"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "AITEM-109.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/AITEM-109"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/AITEM-109",
                                                                     "attributes":  {
                                                                                        "id":  "AITEM-109",
                                                                                        "type":  "wi_testCase",
                                                                                        "title":  "readSignalSample_LLTC_2",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eVerifies that invalid input is reported with an invalid sample state.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-06-19T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-09T06:00:00.0000000-03:00",
                                                                                        "fld_inputs":  {
                                                                                                           "type":  "text/html",
                                                                                                           "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eInput\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003esample\u003c/td\u003e\u003ctd\u003eout of range\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eage\u003c/td\u003e\u003ctd\u003eexpired\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                       },
                                                                                        "fld_expectedResults":  {
                                                                                                                    "type":  "text/plain",
                                                                                                                    "value":  "The returned sample is marked invalid."
                                                                                                                },
                                                                                        "fld_outputs":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eOutput\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003esample\u003c/td\u003e\u003ctd\u003eunchanged\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003evalid\u003c/td\u003e\u003ctd\u003efalse\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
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
                                                                                                                                    "id":  "Project_A/AITEM-109/verifies/Project_A/AITEM-105"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_A/AITEM-109/linkedworkitems"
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
                                                                                   "self":  "https://palonoir.example/Project_A/AITEM-109",
                                                                                   "portal":  "https://palonoir.example/Project_A/AITEM-109/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-109/verifies/Project_A/AITEM-105",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-109/verifies/Project_A/AITEM-105"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_A/AITEM-105",
                                                                             "attributes":  {
                                                                                                "id":  "AITEM-105",
                                                                                                "type":  "wi_lowLevelReq",
                                                                                                "title":  "readSignalSample_LLR_2",
                                                                                                "status":  "reviewed"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "AITEM-110.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/AITEM-110"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/AITEM-110",
                                                                     "attributes":  {
                                                                                        "id":  "AITEM-110",
                                                                                        "type":  "wi_testProcedure",
                                                                                        "title":  "readSignalSample_HLTP_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eExecutes the acquisition test through the public interface.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-06-21T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-10T06:00:00.0000000-03:00",
                                                                                        "fld_procedureLevel":  "HLTP",
                                                                                        "fld_steps":  {
                                                                                                          "type":  "text/html",
                                                                                                          "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eStep\u003c/th\u003e\u003cth\u003eAction\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e1\u003c/td\u003e\u003ctd\u003eConfigure the channel\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e2\u003c/td\u003e\u003ctd\u003eRequest one sample\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e3\u003c/td\u003e\u003ctd\u003eRecord the response\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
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
                                                                                                                                    "id":  "Project_A/AITEM-110/implements/Project_A/AITEM-108"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_A/AITEM-110/linkedworkitems"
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
                                                                                   "self":  "https://palonoir.example/Project_A/AITEM-110",
                                                                                   "portal":  "https://palonoir.example/Project_A/AITEM-110/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-110/implements/Project_A/AITEM-108",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-110/implements/Project_A/AITEM-108"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_A/AITEM-108",
                                                                             "attributes":  {
                                                                                                "id":  "AITEM-108",
                                                                                                "type":  "wi_testCase",
                                                                                                "title":  "readSignalSample_HLTC_3",
                                                                                                "status":  "reviewed"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "AITEM-111.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/AITEM-111"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/AITEM-111",
                                                                     "attributes":  {
                                                                                        "id":  "AITEM-111",
                                                                                        "type":  "wi_testProcedure",
                                                                                        "title":  "readSignalSample_LLTP_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eExecutes validation checks directly against the implementation unit.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-06-23T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-11T06:00:00.0000000-03:00",
                                                                                        "fld_procedureLevel":  "LLTP",
                                                                                        "fld_steps":  {
                                                                                                          "type":  "text/html",
                                                                                                          "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eStep\u003c/th\u003e\u003cth\u003eAction\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e1\u003c/td\u003e\u003ctd\u003eInject an invalid sample\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e2\u003c/td\u003e\u003ctd\u003eRun validation\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e3\u003c/td\u003e\u003ctd\u003eInspect validity\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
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
                                                                                                                                    "id":  "Project_A/AITEM-111/implements/Project_A/AITEM-109"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_A/AITEM-111/linkedworkitems"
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
                                                                                   "self":  "https://palonoir.example/Project_A/AITEM-111",
                                                                                   "portal":  "https://palonoir.example/Project_A/AITEM-111/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-111/implements/Project_A/AITEM-109",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-111/implements/Project_A/AITEM-109"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_A/AITEM-109",
                                                                             "attributes":  {
                                                                                                "id":  "AITEM-109",
                                                                                                "type":  "wi_testCase",
                                                                                                "title":  "readSignalSample_LLTC_2",
                                                                                                "status":  "reviewed"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "AITEM-112.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/AITEM-112"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/AITEM-112",
                                                                     "attributes":  {
                                                                                        "id":  "AITEM-112",
                                                                                        "type":  "wi_testResult",
                                                                                        "title":  "readSignalSample_TR_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eRecords the latest execution of both test procedures.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-06-25T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-12T06:00:00.0000000-03:00",
                                                                                        "fld_resultStatus":  "passed",
                                                                                        "fld_resultSummary":  {
                                                                                                                  "type":  "text/plain",
                                                                                                                  "value":  "Both procedures completed and produced the expected observations."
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
                                                                                                                                    "id":  "Project_A/AITEM-112/derived_from/Project_A/AITEM-110"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_A/AITEM-112/derived_from/Project_A/AITEM-111"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_A/AITEM-112/linkedworkitems"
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
                                                                                   "self":  "https://palonoir.example/Project_A/AITEM-112",
                                                                                   "portal":  "https://palonoir.example/Project_A/AITEM-112/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-112/derived_from/Project_A/AITEM-110",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-112/derived_from/Project_A/AITEM-110"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-112/derived_from/Project_A/AITEM-111",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-112/derived_from/Project_A/AITEM-111"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_A/AITEM-110",
                                                                             "attributes":  {
                                                                                                "id":  "AITEM-110",
                                                                                                "type":  "wi_testProcedure",
                                                                                                "title":  "readSignalSample_HLTP_1",
                                                                                                "status":  "reviewed"
                                                                                            }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_A/AITEM-111",
                                                                             "attributes":  {
                                                                                                "id":  "AITEM-111",
                                                                                                "type":  "wi_testProcedure",
                                                                                                "title":  "readSignalSample_LLTP_1",
                                                                                                "status":  "reviewed"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "AITEM-113.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/AITEM-113"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/AITEM-113",
                                                                     "attributes":  {
                                                                                        "id":  "AITEM-113",
                                                                                        "type":  "wi_testcase_checklist",
                                                                                        "title":  "readSignalSample_Checklist",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eCollects the test cases required for capability verification.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-06-27T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-13T06:00:00.0000000-03:00",
                                                                                        "fld_checklist":  {
                                                                                                              "type":  "text/html",
                                                                                                              "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eCheck\u003c/th\u003e\u003cth\u003eRequired\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eAcquisition\u003c/td\u003e\u003ctd\u003eyes\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eValidation\u003c/td\u003e\u003ctd\u003eyes\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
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
                                                                                                                                    "id":  "Project_A/AITEM-113/contains/Project_A/AITEM-108"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_A/AITEM-113/contains/Project_A/AITEM-109"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_A/AITEM-113/linkedworkitems"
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
                                                                                   "self":  "https://palonoir.example/Project_A/AITEM-113",
                                                                                   "portal":  "https://palonoir.example/Project_A/AITEM-113/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-113/contains/Project_A/AITEM-108",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-113/contains/Project_A/AITEM-108"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-113/contains/Project_A/AITEM-109",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-113/contains/Project_A/AITEM-109"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_A/AITEM-108",
                                                                             "attributes":  {
                                                                                                "id":  "AITEM-108",
                                                                                                "type":  "wi_testCase",
                                                                                                "title":  "readSignalSample_HLTC_3",
                                                                                                "status":  "reviewed"
                                                                                            }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_A/AITEM-109",
                                                                             "attributes":  {
                                                                                                "id":  "AITEM-109",
                                                                                                "type":  "wi_testCase",
                                                                                                "title":  "readSignalSample_LLTC_2",
                                                                                                "status":  "reviewed"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "AITEM-114.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/AITEM-114"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/AITEM-114",
                                                                     "attributes":  {
                                                                                        "id":  "AITEM-114",
                                                                                        "type":  "wi_problemReport",
                                                                                        "title":  "readSignalSampleReport",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eTracks a representative divergence found during validation.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-06-29T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-14T06:00:00.0000000-03:00",
                                                                                        "fld_observedBehavior":  {
                                                                                                                     "type":  "text/plain",
                                                                                                                     "value":  "A stale sample was accepted during one execution."
                                                                                                                 },
                                                                                        "fld_expectedBehavior":  {
                                                                                                                     "type":  "text/plain",
                                                                                                                     "value":  "A stale sample is rejected."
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
                                                                                                                                    "id":  "Project_A/AITEM-114/corrects/Project_A/AITEM-107"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_A/AITEM-114/linkedworkitems"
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
                                                                                   "self":  "https://palonoir.example/Project_A/AITEM-114",
                                                                                   "portal":  "https://palonoir.example/Project_A/AITEM-114/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-114/corrects/Project_A/AITEM-107",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-114/corrects/Project_A/AITEM-107"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_A/AITEM-107",
                                                                             "attributes":  {
                                                                                                "id":  "AITEM-107",
                                                                                                "type":  "wi_sourceCode",
                                                                                                "title":  "readSignalSampleValidate.c",
                                                                                                "status":  "reviewed"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "AITEM-115.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_A/AITEM-115"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_A/AITEM-115",
                                                                     "attributes":  {
                                                                                        "id":  "AITEM-115",
                                                                                        "type":  "wi_hazard",
                                                                                        "title":  "readSignalSampleHazard",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eCaptures the effect of unavailable or invalid sample data.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "reviewed",
                                                                                        "created":  "2026-07-01T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-15T06:00:00.0000000-03:00",
                                                                                        "fld_hazardEffect":  {
                                                                                                                 "type":  "text/plain",
                                                                                                                 "value":  "A consumer may act on unavailable or invalid data."
                                                                                                             },
                                                                                        "fld_mitigation":  {
                                                                                                               "type":  "text/plain",
                                                                                                               "value":  "Expose availability and validity with every sample."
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
                                                                                                                                    "id":  "Project_A/AITEM-115/derived_from/Project_A/AITEM-102"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_A/AITEM-115/derived_from/Project_A/AITEM-103"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_A/AITEM-115/linkedworkitems"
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
                                                                                   "self":  "https://palonoir.example/Project_A/AITEM-115",
                                                                                   "portal":  "https://palonoir.example/Project_A/AITEM-115/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-115/derived_from/Project_A/AITEM-102",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-115/derived_from/Project_A/AITEM-102"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_A/AITEM-115/derived_from/Project_A/AITEM-103",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_A/AITEM-115/derived_from/Project_A/AITEM-103"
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
                                       }
                      }
                  ]
    },
    {
        "name":  "Project_B",
        "prefix":  "BITEM",
        "items":  [
                      {
                          "file":  "BITEM-101.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/BITEM-101"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/BITEM-101",
                                                                     "attributes":  {
                                                                                        "id":  "BITEM-101",
                                                                                        "type":  "wi_API",
                                                                                        "title":  "readSignalSample_API_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eExposes the signal routing capability to its consumers for the Project_B variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "70",
                                                                                        "status":  "in_review",
                                                                                        "created":  "2026-06-08T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-09T06:00:00.0000000-03:00",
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
                                                                                                                        "id":  "Project_B"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-101/contains/Project_B/BITEM-102"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-101/contains/Project_B/BITEM-103"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_B/BITEM-101/linkedworkitems"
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
                                                                                                                             "id":  "bitem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/BITEM-101",
                                                                                   "portal":  "https://palonoir.example/Project_B/BITEM-101/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-101/contains/Project_B/BITEM-102",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-101/contains/Project_B/BITEM-102"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-101/contains/Project_B/BITEM-103",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-101/contains/Project_B/BITEM-103"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-102",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-102",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_1",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-103",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-103",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_2",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "BITEM-102.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/BITEM-102"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/BITEM-102",
                                                                     "attributes":  {
                                                                                        "id":  "BITEM-102",
                                                                                        "type":  "wi_highLevelReq",
                                                                                        "title":  "readSignalSample_HLR_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThe capability shall provide a sample whenever the service is available for the Project_B variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "70",
                                                                                        "status":  "in_review",
                                                                                        "created":  "2026-06-10T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-10T06:00:00.0000000-03:00",
                                                                                        "fld_requirement":  {
                                                                                                                "type":  "text/plain",
                                                                                                                "value":  "Provide a sample for every accepted request."
                                                                                                            },
                                                                                        "fld_acceptanceCriteria":  {
                                                                                                                       "type":  "text/plain",
                                                                                                                       "value":  "A request completes within the configured response interval."
                                                                                                                   }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-102/derived_from/Project_B/BITEM-101"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_B/BITEM-102/linkedworkitems"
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
                                                                                                                             "id":  "bitem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/BITEM-102",
                                                                                   "portal":  "https://palonoir.example/Project_B/BITEM-102/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-102/derived_from/Project_B/BITEM-101",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-102/derived_from/Project_B/BITEM-101"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-101",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-101",
                                                                                                "type":  "wi_API",
                                                                                                "title":  "readSignalSample_API_1",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "BITEM-103.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/BITEM-103"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/BITEM-103",
                                                                     "attributes":  {
                                                                                        "id":  "BITEM-103",
                                                                                        "type":  "wi_highLevelReq",
                                                                                        "title":  "readSignalSample_HLR_2",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThe capability shall identify samples that cannot be trusted for the Project_B variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "70",
                                                                                        "status":  "in_review",
                                                                                        "created":  "2026-06-12T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-11T06:00:00.0000000-03:00",
                                                                                        "fld_requirement":  {
                                                                                                                "type":  "text/plain",
                                                                                                                "value":  "Report the validity state with every sample."
                                                                                                            },
                                                                                        "fld_acceptanceCriteria":  {
                                                                                                                       "type":  "text/plain",
                                                                                                                       "value":  "Invalid input cannot be reported as valid output."
                                                                                                                   }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-103/derived_from/Project_B/BITEM-101"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_B/BITEM-103/linkedworkitems"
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
                                                                                                                             "id":  "bitem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/BITEM-103",
                                                                                   "portal":  "https://palonoir.example/Project_B/BITEM-103/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-103/derived_from/Project_B/BITEM-101",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-103/derived_from/Project_B/BITEM-101"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-101",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-101",
                                                                                                "type":  "wi_API",
                                                                                                "title":  "readSignalSample_API_1",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "BITEM-104.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/BITEM-104"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/BITEM-104",
                                                                     "attributes":  {
                                                                                        "id":  "BITEM-104",
                                                                                        "type":  "wi_lowLevelReq",
                                                                                        "title":  "readSignalSample_LLR_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThe implementation shall acquire one sample from the selected channel for the Project_B variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "70",
                                                                                        "status":  "in_review",
                                                                                        "created":  "2026-06-14T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-12T06:00:00.0000000-03:00",
                                                                                        "fld_requirement":  {
                                                                                                                "type":  "text/plain",
                                                                                                                "value":  "Read exactly one channel value per invocation."
                                                                                                            },
                                                                                        "fld_rationale":  {
                                                                                                              "type":  "text/plain",
                                                                                                              "value":  "A bounded read keeps the interface deterministic."
                                                                                                          }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-104/refines/Project_B/BITEM-102"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_B/BITEM-104/linkedworkitems"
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
                                                                                                                             "id":  "bitem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/BITEM-104",
                                                                                   "portal":  "https://palonoir.example/Project_B/BITEM-104/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-104/refines/Project_B/BITEM-102",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-104/refines/Project_B/BITEM-102"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-102",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-102",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_1",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "BITEM-105.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/BITEM-105"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/BITEM-105",
                                                                     "attributes":  {
                                                                                        "id":  "BITEM-105",
                                                                                        "type":  "wi_lowLevelReq",
                                                                                        "title":  "readSignalSample_LLR_2",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThe implementation shall validate the acquired sample before returning it for the Project_B variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "70",
                                                                                        "status":  "in_review",
                                                                                        "created":  "2026-06-16T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-13T06:00:00.0000000-03:00",
                                                                                        "fld_requirement":  {
                                                                                                                "type":  "text/plain",
                                                                                                                "value":  "Validate range and freshness before publishing the sample."
                                                                                                            },
                                                                                        "fld_rationale":  {
                                                                                                              "type":  "text/plain",
                                                                                                              "value":  "Consumers require a range and freshness decision."
                                                                                                          }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-105/refines/Project_B/BITEM-103"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_B/BITEM-105/linkedworkitems"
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
                                                                                                                             "id":  "bitem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/BITEM-105",
                                                                                   "portal":  "https://palonoir.example/Project_B/BITEM-105/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-105/refines/Project_B/BITEM-103",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-105/refines/Project_B/BITEM-103"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-103",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-103",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_2",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "BITEM-106.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/BITEM-106"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/BITEM-106",
                                                                     "attributes":  {
                                                                                        "id":  "BITEM-106",
                                                                                        "type":  "wi_sourceCode",
                                                                                        "title":  "readSignalSample.c",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eImplements sample acquisition for the public interface for the Project_B variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "70",
                                                                                        "status":  "in_review",
                                                                                        "created":  "2026-06-18T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-14T06:00:00.0000000-03:00",
                                                                                        "fld_sourcePath":  "source/sample_acquisition.cpp",
                                                                                        "fld_implementationUnit":  {
                                                                                                                       "type":  "text/plain",
                                                                                                                       "value":  "readSignalSample"
                                                                                                                   }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-106/implements/Project_B/BITEM-102"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-106/implements/Project_B/BITEM-104"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_B/BITEM-106/linkedworkitems"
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
                                                                                                                             "id":  "bitem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/BITEM-106",
                                                                                   "portal":  "https://palonoir.example/Project_B/BITEM-106/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-106/implements/Project_B/BITEM-102",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-106/implements/Project_B/BITEM-102"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-106/implements/Project_B/BITEM-104",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-106/implements/Project_B/BITEM-104"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-102",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-102",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_1",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-104",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-104",
                                                                                                "type":  "wi_lowLevelReq",
                                                                                                "title":  "readSignalSample_LLR_1",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "BITEM-107.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/BITEM-107"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/BITEM-107",
                                                                     "attributes":  {
                                                                                        "id":  "BITEM-107",
                                                                                        "type":  "wi_sourceCode",
                                                                                        "title":  "readSignalSampleValidate.c",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eImplements validity checks for acquired samples for the Project_B variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "70",
                                                                                        "status":  "in_review",
                                                                                        "created":  "2026-06-20T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-15T06:00:00.0000000-03:00",
                                                                                        "fld_sourcePath":  "source/validated_sample.cpp",
                                                                                        "fld_implementationUnit":  {
                                                                                                                       "type":  "text/plain",
                                                                                                                       "value":  "readSignalSampleValidate"
                                                                                                                   }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-107/implements/Project_B/BITEM-103"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-107/implements/Project_B/BITEM-105"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_B/BITEM-107/linkedworkitems"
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
                                                                                                                             "id":  "bitem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/BITEM-107",
                                                                                   "portal":  "https://palonoir.example/Project_B/BITEM-107/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-107/implements/Project_B/BITEM-103",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-107/implements/Project_B/BITEM-103"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-107/implements/Project_B/BITEM-105",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-107/implements/Project_B/BITEM-105"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-103",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-103",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_2",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-105",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-105",
                                                                                                "type":  "wi_lowLevelReq",
                                                                                                "title":  "readSignalSample_LLR_2",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "BITEM-108.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/BITEM-108"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/BITEM-108",
                                                                     "attributes":  {
                                                                                        "id":  "BITEM-108",
                                                                                        "type":  "wi_testCase",
                                                                                        "title":  "readSignalSample_LLTC_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eVerifies at implementation level that a calibrated channel produces one sample and diagnostic status.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "70",
                                                                                        "status":  "in_review",
                                                                                        "created":  "2026-06-22T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-16T06:00:00.0000000-03:00",
                                                                                        "fld_inputs":  {
                                                                                                           "type":  "text/html",
                                                                                                           "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eInput\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003echannel\u003c/td\u003e\u003ctd\u003ecalibrated\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003emode\u003c/td\u003e\u003ctd\u003esingle\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003etimeout\u003c/td\u003e\u003ctd\u003e20 ms\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                       },
                                                                                        "fld_expectedResults":  {
                                                                                                                    "type":  "text/plain",
                                                                                                                    "value":  "The calibrated sample and channel diagnostic are returned before timeout."
                                                                                                                },
                                                                                        "fld_outputs":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eOutput\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003esample\u003c/td\u003e\u003ctd\u003ecalibrated\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003ediag\u003c/td\u003e\u003ctd\u003ehealthy\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                        }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-108/verifies/Project_B/BITEM-104"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_B/BITEM-108/linkedworkitems"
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
                                                                                                                             "id":  "bitem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/BITEM-108",
                                                                                   "portal":  "https://palonoir.example/Project_B/BITEM-108/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-108/verifies/Project_B/BITEM-104",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-108/verifies/Project_B/BITEM-104"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-104",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-104",
                                                                                                "type":  "wi_lowLevelReq",
                                                                                                "title":  "readSignalSample_LLR_1",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "BITEM-109.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/BITEM-109"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/BITEM-109",
                                                                     "attributes":  {
                                                                                        "id":  "BITEM-109",
                                                                                        "type":  "wi_testCase",
                                                                                        "title":  "readSignalSample_LLTC_2",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eVerifies that invalid input is reported with an invalid sample state for the Project_B variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "70",
                                                                                        "status":  "in_review",
                                                                                        "created":  "2026-06-24T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-17T06:00:00.0000000-03:00",
                                                                                        "fld_inputs":  {
                                                                                                           "type":  "text/html",
                                                                                                           "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eInput\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003esample\u003c/td\u003e\u003ctd\u003eout of range\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eage\u003c/td\u003e\u003ctd\u003eexpired\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                       },
                                                                                        "fld_expectedResults":  {
                                                                                                                    "type":  "text/plain",
                                                                                                                    "value":  "The returned sample is marked invalid."
                                                                                                                },
                                                                                        "fld_outputs":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eOutput\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003esample\u003c/td\u003e\u003ctd\u003eunchanged\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003evalid\u003c/td\u003e\u003ctd\u003efalse\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                        }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-109/verifies/Project_B/BITEM-105"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_B/BITEM-109/linkedworkitems"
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
                                                                                                                             "id":  "bitem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/BITEM-109",
                                                                                   "portal":  "https://palonoir.example/Project_B/BITEM-109/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-109/verifies/Project_B/BITEM-105",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-109/verifies/Project_B/BITEM-105"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-105",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-105",
                                                                                                "type":  "wi_lowLevelReq",
                                                                                                "title":  "readSignalSample_LLR_2",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "BITEM-110.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/BITEM-110"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/BITEM-110",
                                                                     "attributes":  {
                                                                                        "id":  "BITEM-110",
                                                                                        "type":  "wi_testProcedure",
                                                                                        "title":  "readSignalSample_HLTP_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eExecutes the acquisition test through the public interface for the Project_B variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "70",
                                                                                        "status":  "in_review",
                                                                                        "created":  "2026-06-26T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-18T06:00:00.0000000-03:00",
                                                                                        "fld_procedureLevel":  "HLTP",
                                                                                        "fld_steps":  {
                                                                                                          "type":  "text/html",
                                                                                                          "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eStep\u003c/th\u003e\u003cth\u003eAction\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e1\u003c/td\u003e\u003ctd\u003eConfigure the channel\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e2\u003c/td\u003e\u003ctd\u003eRequest one sample\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e3\u003c/td\u003e\u003ctd\u003eRecord the response\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                      }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-110/implements/Project_B/BITEM-108"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_B/BITEM-110/linkedworkitems"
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
                                                                                                                             "id":  "bitem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/BITEM-110",
                                                                                   "portal":  "https://palonoir.example/Project_B/BITEM-110/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-110/implements/Project_B/BITEM-108",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-110/implements/Project_B/BITEM-108"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-108",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-108",
                                                                                                "type":  "wi_testCase",
                                                                                                "title":  "readSignalSample_LLTC_1",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "BITEM-111.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/BITEM-111"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/BITEM-111",
                                                                     "attributes":  {
                                                                                        "id":  "BITEM-111",
                                                                                        "type":  "wi_testProcedure",
                                                                                        "title":  "readSignalSample_LLTP_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eExecutes validation checks directly against the implementation unit for the Project_B variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "70",
                                                                                        "status":  "in_review",
                                                                                        "created":  "2026-06-28T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-19T06:00:00.0000000-03:00",
                                                                                        "fld_procedureLevel":  "LLTP",
                                                                                        "fld_steps":  {
                                                                                                          "type":  "text/html",
                                                                                                          "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eStep\u003c/th\u003e\u003cth\u003eAction\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e1\u003c/td\u003e\u003ctd\u003eInject an invalid sample\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e2\u003c/td\u003e\u003ctd\u003eRun validation\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e3\u003c/td\u003e\u003ctd\u003eInspect validity\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                      }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-111/implements/Project_B/BITEM-109"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_B/BITEM-111/linkedworkitems"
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
                                                                                                                             "id":  "bitem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/BITEM-111",
                                                                                   "portal":  "https://palonoir.example/Project_B/BITEM-111/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-111/implements/Project_B/BITEM-109",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-111/implements/Project_B/BITEM-109"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-109",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-109",
                                                                                                "type":  "wi_testCase",
                                                                                                "title":  "readSignalSample_LLTC_2",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "BITEM-112.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/BITEM-112"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/BITEM-112",
                                                                     "attributes":  {
                                                                                        "id":  "BITEM-112",
                                                                                        "type":  "wi_testResult",
                                                                                        "title":  "readSignalSample_TR_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eRecords the latest execution of both test procedures for the Project_B variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "70",
                                                                                        "status":  "in_review",
                                                                                        "created":  "2026-06-30T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-20T06:00:00.0000000-03:00",
                                                                                        "fld_resultStatus":  "failed",
                                                                                        "fld_resultSummary":  {
                                                                                                                  "type":  "text/plain",
                                                                                                                  "value":  "Both procedures completed and produced the expected observations."
                                                                                                              }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-112/derived_from/Project_B/BITEM-110"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-112/derived_from/Project_B/BITEM-111"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_B/BITEM-112/linkedworkitems"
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
                                                                                                                             "id":  "bitem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/BITEM-112",
                                                                                   "portal":  "https://palonoir.example/Project_B/BITEM-112/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-112/derived_from/Project_B/BITEM-110",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-112/derived_from/Project_B/BITEM-110"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-112/derived_from/Project_B/BITEM-111",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-112/derived_from/Project_B/BITEM-111"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-110",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-110",
                                                                                                "type":  "wi_testProcedure",
                                                                                                "title":  "readSignalSample_HLTP_1",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-111",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-111",
                                                                                                "type":  "wi_testProcedure",
                                                                                                "title":  "readSignalSample_LLTP_1",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "BITEM-113.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/BITEM-113"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/BITEM-113",
                                                                     "attributes":  {
                                                                                        "id":  "BITEM-113",
                                                                                        "type":  "wi_testcase_checklist",
                                                                                        "title":  "readSignalSample_Checklist",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eCollects the test cases required for capability verification for the Project_B variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "70",
                                                                                        "status":  "in_review",
                                                                                        "created":  "2026-07-02T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-21T06:00:00.0000000-03:00",
                                                                                        "fld_checklist":  {
                                                                                                              "type":  "text/html",
                                                                                                              "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eCheck\u003c/th\u003e\u003cth\u003eRequired\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eAcquisition\u003c/td\u003e\u003ctd\u003eyes\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eValidation\u003c/td\u003e\u003ctd\u003eyes\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                          }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-113/contains/Project_B/BITEM-108"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-113/contains/Project_B/BITEM-109"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_B/BITEM-113/linkedworkitems"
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
                                                                                                                             "id":  "bitem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/BITEM-113",
                                                                                   "portal":  "https://palonoir.example/Project_B/BITEM-113/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-113/contains/Project_B/BITEM-108",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-113/contains/Project_B/BITEM-108"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-113/contains/Project_B/BITEM-109",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-113/contains/Project_B/BITEM-109"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-108",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-108",
                                                                                                "type":  "wi_testCase",
                                                                                                "title":  "readSignalSample_LLTC_1",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-109",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-109",
                                                                                                "type":  "wi_testCase",
                                                                                                "title":  "readSignalSample_LLTC_2",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "BITEM-114.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/BITEM-114"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/BITEM-114",
                                                                     "attributes":  {
                                                                                        "id":  "BITEM-114",
                                                                                        "type":  "wi_problemReport",
                                                                                        "title":  "readSignalSampleReport",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eTracks a representative divergence found during validation for the Project_B variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "70",
                                                                                        "status":  "in_review",
                                                                                        "created":  "2026-07-04T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-22T06:00:00.0000000-03:00",
                                                                                        "fld_observedBehavior":  {
                                                                                                                     "type":  "text/plain",
                                                                                                                     "value":  "A stale sample was accepted during one execution."
                                                                                                                 },
                                                                                        "fld_expectedBehavior":  {
                                                                                                                     "type":  "text/plain",
                                                                                                                     "value":  "A stale sample is rejected."
                                                                                                                 }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-114/corrects/Project_B/BITEM-107"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_B/BITEM-114/linkedworkitems"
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
                                                                                                                             "id":  "bitem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/BITEM-114",
                                                                                   "portal":  "https://palonoir.example/Project_B/BITEM-114/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-114/corrects/Project_B/BITEM-107",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-114/corrects/Project_B/BITEM-107"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-107",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-107",
                                                                                                "type":  "wi_sourceCode",
                                                                                                "title":  "readSignalSampleValidate.c",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "BITEM-115.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_B/BITEM-115"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_B/BITEM-115",
                                                                     "attributes":  {
                                                                                        "id":  "BITEM-115",
                                                                                        "type":  "wi_hazard",
                                                                                        "title":  "readSignalSampleHazard",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eCaptures the effect of unavailable or invalid sample data for the Project_B variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "major",
                                                                                        "priority":  "70",
                                                                                        "status":  "in_review",
                                                                                        "created":  "2026-07-06T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-23T06:00:00.0000000-03:00",
                                                                                        "fld_hazardEffect":  {
                                                                                                                 "type":  "text/plain",
                                                                                                                 "value":  "A consumer may act on unavailable or invalid data."
                                                                                                             },
                                                                                        "fld_mitigation":  {
                                                                                                               "type":  "text/plain",
                                                                                                               "value":  "Expose availability and validity with every sample."
                                                                                                           }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_B"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-115/derived_from/Project_B/BITEM-102"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_B/BITEM-115/derived_from/Project_B/BITEM-103"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_B/BITEM-115/linkedworkitems"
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
                                                                                                                             "id":  "bitem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_B/BITEM-115",
                                                                                   "portal":  "https://palonoir.example/Project_B/BITEM-115/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-115/derived_from/Project_B/BITEM-102",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-115/derived_from/Project_B/BITEM-102"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_B/BITEM-115/derived_from/Project_B/BITEM-103",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_B/BITEM-115/derived_from/Project_B/BITEM-103"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-102",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-102",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_1",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_B/BITEM-103",
                                                                             "attributes":  {
                                                                                                "id":  "BITEM-103",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_2",
                                                                                                "status":  "in_review"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      }
                  ]
    },
    {
        "name":  "Project_C",
        "prefix":  "CITEM",
        "items":  [
                      {
                          "file":  "CITEM-101.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/CITEM-101"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/CITEM-101",
                                                                     "attributes":  {
                                                                                        "id":  "CITEM-101",
                                                                                        "type":  "wi_API",
                                                                                        "title":  "readSignalSample_API_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eExposes the signal routing capability to its consumers for the Project_C variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "approved",
                                                                                        "created":  "2026-06-07T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-05T06:00:00.0000000-03:00",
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
                                                                                                                        "id":  "Project_C"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-101/contains/Project_C/CITEM-102"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-101/contains/Project_C/CITEM-103"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_C/CITEM-101/linkedworkitems"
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
                                                                                                                             "id":  "citem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/CITEM-101",
                                                                                   "portal":  "https://palonoir.example/Project_C/CITEM-101/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-101/contains/Project_C/CITEM-102",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-101/contains/Project_C/CITEM-102"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-101/contains/Project_C/CITEM-103",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-101/contains/Project_C/CITEM-103"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-102",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-102",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_1",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-103",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-103",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_2",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "CITEM-102.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/CITEM-102"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/CITEM-102",
                                                                     "attributes":  {
                                                                                        "id":  "CITEM-102",
                                                                                        "type":  "wi_highLevelReq",
                                                                                        "title":  "readSignalSample_HLR_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThe capability shall provide a sample whenever the service is available for the Project_C variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "approved",
                                                                                        "created":  "2026-06-09T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-06T06:00:00.0000000-03:00",
                                                                                        "fld_requirement":  {
                                                                                                                "type":  "text/plain",
                                                                                                                "value":  "Provide a sample for every accepted request."
                                                                                                            },
                                                                                        "fld_acceptanceCriteria":  {
                                                                                                                       "type":  "text/plain",
                                                                                                                       "value":  "A request completes within the configured response interval."
                                                                                                                   }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-102/derived_from/Project_C/CITEM-101"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_C/CITEM-102/linkedworkitems"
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
                                                                                                                             "id":  "citem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/CITEM-102",
                                                                                   "portal":  "https://palonoir.example/Project_C/CITEM-102/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-102/derived_from/Project_C/CITEM-101",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-102/derived_from/Project_C/CITEM-101"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-101",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-101",
                                                                                                "type":  "wi_API",
                                                                                                "title":  "readSignalSample_API_1",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "CITEM-103.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/CITEM-103"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/CITEM-103",
                                                                     "attributes":  {
                                                                                        "id":  "CITEM-103",
                                                                                        "type":  "wi_highLevelReq",
                                                                                        "title":  "readSignalSample_HLR_2",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThe capability shall identify samples that cannot be trusted for the Project_C variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "approved",
                                                                                        "created":  "2026-06-11T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-07T06:00:00.0000000-03:00",
                                                                                        "fld_requirement":  {
                                                                                                                "type":  "text/plain",
                                                                                                                "value":  "Report the validity state with every sample."
                                                                                                            },
                                                                                        "fld_acceptanceCriteria":  {
                                                                                                                       "type":  "text/plain",
                                                                                                                       "value":  "Invalid input cannot be reported as valid output."
                                                                                                                   }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-103/derived_from/Project_C/CITEM-101"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_C/CITEM-103/linkedworkitems"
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
                                                                                                                             "id":  "citem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/CITEM-103",
                                                                                   "portal":  "https://palonoir.example/Project_C/CITEM-103/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-103/derived_from/Project_C/CITEM-101",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-103/derived_from/Project_C/CITEM-101"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-101",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-101",
                                                                                                "type":  "wi_API",
                                                                                                "title":  "readSignalSample_API_1",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "CITEM-104.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/CITEM-104"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/CITEM-104",
                                                                     "attributes":  {
                                                                                        "id":  "CITEM-104",
                                                                                        "type":  "wi_lowLevelReq",
                                                                                        "title":  "readSignalSample_LLR_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThe implementation shall acquire one sample from the selected channel for the Project_C variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "approved",
                                                                                        "created":  "2026-06-13T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-08T06:00:00.0000000-03:00",
                                                                                        "fld_requirement":  {
                                                                                                                "type":  "text/plain",
                                                                                                                "value":  "Read exactly one channel value per invocation."
                                                                                                            },
                                                                                        "fld_rationale":  {
                                                                                                              "type":  "text/plain",
                                                                                                              "value":  "A bounded read keeps the interface deterministic."
                                                                                                          }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-104/refines/Project_C/CITEM-102"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_C/CITEM-104/linkedworkitems"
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
                                                                                                                             "id":  "citem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/CITEM-104",
                                                                                   "portal":  "https://palonoir.example/Project_C/CITEM-104/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-104/refines/Project_C/CITEM-102",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-104/refines/Project_C/CITEM-102"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-102",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-102",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_1",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "CITEM-105.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/CITEM-105"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/CITEM-105",
                                                                     "attributes":  {
                                                                                        "id":  "CITEM-105",
                                                                                        "type":  "wi_lowLevelReq",
                                                                                        "title":  "readSignalSample_LLR_2",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eThe implementation shall validate the acquired sample before returning it for the Project_C variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "approved",
                                                                                        "created":  "2026-06-15T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-09T06:00:00.0000000-03:00",
                                                                                        "fld_requirement":  {
                                                                                                                "type":  "text/plain",
                                                                                                                "value":  "Validate range and freshness before publishing the sample."
                                                                                                            },
                                                                                        "fld_rationale":  {
                                                                                                              "type":  "text/plain",
                                                                                                              "value":  "Validity is carried with the sample."
                                                                                                          }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-105/refines/Project_C/CITEM-103"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_C/CITEM-105/linkedworkitems"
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
                                                                                                                             "id":  "citem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/CITEM-105",
                                                                                   "portal":  "https://palonoir.example/Project_C/CITEM-105/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-105/refines/Project_C/CITEM-103",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-105/refines/Project_C/CITEM-103"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-103",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-103",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_2",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "CITEM-106.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/CITEM-106"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/CITEM-106",
                                                                     "attributes":  {
                                                                                        "id":  "CITEM-106",
                                                                                        "type":  "wi_sourceCode",
                                                                                        "title":  "readSignalSample.c",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eImplements sample acquisition for the public interface for the Project_C variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "approved",
                                                                                        "created":  "2026-06-17T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-10T06:00:00.0000000-03:00",
                                                                                        "fld_sourcePath":  "source/sample_acquisition.cpp",
                                                                                        "fld_implementationUnit":  {
                                                                                                                       "type":  "text/plain",
                                                                                                                       "value":  "readSignalSample"
                                                                                                                   }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-106/implements/Project_C/CITEM-102"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-106/implements/Project_C/CITEM-104"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_C/CITEM-106/linkedworkitems"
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
                                                                                                                             "id":  "citem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/CITEM-106",
                                                                                   "portal":  "https://palonoir.example/Project_C/CITEM-106/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-106/implements/Project_C/CITEM-102",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-106/implements/Project_C/CITEM-102"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-106/implements/Project_C/CITEM-104",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-106/implements/Project_C/CITEM-104"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-102",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-102",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_1",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-104",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-104",
                                                                                                "type":  "wi_lowLevelReq",
                                                                                                "title":  "readSignalSample_LLR_1",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "CITEM-107.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/CITEM-107"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/CITEM-107",
                                                                     "attributes":  {
                                                                                        "id":  "CITEM-107",
                                                                                        "type":  "wi_sourceCode",
                                                                                        "title":  "readSignalSampleValidate.c",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eImplements validity checks for acquired samples for the Project_C variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "approved",
                                                                                        "created":  "2026-06-19T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-11T06:00:00.0000000-03:00",
                                                                                        "fld_sourcePath":  "source/sample_validation.cpp",
                                                                                        "fld_implementationUnit":  {
                                                                                                                       "type":  "text/plain",
                                                                                                                       "value":  "readSignalSampleValidate"
                                                                                                                   }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-107/implements/Project_C/CITEM-103"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-107/implements/Project_C/CITEM-105"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_C/CITEM-107/linkedworkitems"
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
                                                                                                                             "id":  "citem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/CITEM-107",
                                                                                   "portal":  "https://palonoir.example/Project_C/CITEM-107/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-107/implements/Project_C/CITEM-103",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-107/implements/Project_C/CITEM-103"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-107/implements/Project_C/CITEM-105",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-107/implements/Project_C/CITEM-105"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-103",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-103",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_2",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-105",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-105",
                                                                                                "type":  "wi_lowLevelReq",
                                                                                                "title":  "readSignalSample_LLR_2",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "CITEM-108.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/CITEM-108"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/CITEM-108",
                                                                     "attributes":  {
                                                                                        "id":  "CITEM-108",
                                                                                        "type":  "wi_testCase",
                                                                                        "title":  "readSignalSample_LLTC_4",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eVerifies that a buffered channel produces one sample with its validity state.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "approved",
                                                                                        "created":  "2026-06-21T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-12T06:00:00.0000000-03:00",
                                                                                        "fld_inputs":  {
                                                                                                           "type":  "text/html",
                                                                                                           "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eInput\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003echannel\u003c/td\u003e\u003ctd\u003ebackup\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003emode\u003c/td\u003e\u003ctd\u003ebuffered\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                       },
                                                                                        "fld_expectedResults":  {
                                                                                                                    "type":  "text/plain",
                                                                                                                    "value":  "The latest buffered sample is returned with an explicit freshness state."
                                                                                                                },
                                                                                        "fld_outputs":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eOutput\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003esample\u003c/td\u003e\u003ctd\u003ebuffered\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003estatus\u003c/td\u003e\u003ctd\u003efresh\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                        }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-108/verifies/Project_C/CITEM-104"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_C/CITEM-108/linkedworkitems"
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
                                                                                                                             "id":  "citem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/CITEM-108",
                                                                                   "portal":  "https://palonoir.example/Project_C/CITEM-108/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-108/verifies/Project_C/CITEM-104",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-108/verifies/Project_C/CITEM-104"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-104",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-104",
                                                                                                "type":  "wi_lowLevelReq",
                                                                                                "title":  "readSignalSample_LLR_1",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "CITEM-109.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/CITEM-109"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/CITEM-109",
                                                                     "attributes":  {
                                                                                        "id":  "CITEM-109",
                                                                                        "type":  "wi_testCase",
                                                                                        "title":  "readSignalSample_LLTC_2",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eVerifies that invalid input is reported with an invalid sample state for the Project_C variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "approved",
                                                                                        "created":  "2026-06-23T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-13T06:00:00.0000000-03:00",
                                                                                        "fld_inputs":  {
                                                                                                           "type":  "text/html",
                                                                                                           "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eInput\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003esample\u003c/td\u003e\u003ctd\u003eout of range\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eage\u003c/td\u003e\u003ctd\u003eexpired\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                       },
                                                                                        "fld_expectedResults":  {
                                                                                                                    "type":  "text/plain",
                                                                                                                    "value":  "The returned sample is marked invalid."
                                                                                                                },
                                                                                        "fld_outputs":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eOutput\u003c/th\u003e\u003cth\u003eValue\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003esample\u003c/td\u003e\u003ctd\u003eunchanged\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003evalid\u003c/td\u003e\u003ctd\u003efalse\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                        }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-109/verifies/Project_C/CITEM-105"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_C/CITEM-109/linkedworkitems"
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
                                                                                                                             "id":  "citem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/CITEM-109",
                                                                                   "portal":  "https://palonoir.example/Project_C/CITEM-109/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-109/verifies/Project_C/CITEM-105",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-109/verifies/Project_C/CITEM-105"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-105",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-105",
                                                                                                "type":  "wi_lowLevelReq",
                                                                                                "title":  "readSignalSample_LLR_2",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "CITEM-110.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/CITEM-110"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/CITEM-110",
                                                                     "attributes":  {
                                                                                        "id":  "CITEM-110",
                                                                                        "type":  "wi_testProcedure",
                                                                                        "title":  "readSignalSample_HLTP_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eExecutes the acquisition test through the public interface for the Project_C variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "approved",
                                                                                        "created":  "2026-06-25T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-14T06:00:00.0000000-03:00",
                                                                                        "fld_procedureLevel":  "HLTP",
                                                                                        "fld_steps":  {
                                                                                                          "type":  "text/html",
                                                                                                          "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eStep\u003c/th\u003e\u003cth\u003eAction\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e1\u003c/td\u003e\u003ctd\u003eConfigure the channel\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e2\u003c/td\u003e\u003ctd\u003eRequest one sample\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e3\u003c/td\u003e\u003ctd\u003eRecord the response\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                      }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-110/implements/Project_C/CITEM-108"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_C/CITEM-110/linkedworkitems"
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
                                                                                                                             "id":  "citem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/CITEM-110",
                                                                                   "portal":  "https://palonoir.example/Project_C/CITEM-110/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-110/implements/Project_C/CITEM-108",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-110/implements/Project_C/CITEM-108"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-108",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-108",
                                                                                                "type":  "wi_testCase",
                                                                                                "title":  "readSignalSample_LLTC_4",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "CITEM-111.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/CITEM-111"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/CITEM-111",
                                                                     "attributes":  {
                                                                                        "id":  "CITEM-111",
                                                                                        "type":  "wi_testProcedure",
                                                                                        "title":  "readSignalSample_LLTP_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eExecutes validation checks directly against the implementation unit for the Project_C variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "approved",
                                                                                        "created":  "2026-06-27T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-15T06:00:00.0000000-03:00",
                                                                                        "fld_procedureLevel":  "LLTP",
                                                                                        "fld_steps":  {
                                                                                                          "type":  "text/html",
                                                                                                          "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eStep\u003c/th\u003e\u003cth\u003eAction\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e1\u003c/td\u003e\u003ctd\u003eInject an invalid sample\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e2\u003c/td\u003e\u003ctd\u003eRun validation\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e3\u003c/td\u003e\u003ctd\u003eInspect validity\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                      }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-111/implements/Project_C/CITEM-109"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_C/CITEM-111/linkedworkitems"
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
                                                                                                                             "id":  "citem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/CITEM-111",
                                                                                   "portal":  "https://palonoir.example/Project_C/CITEM-111/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-111/implements/Project_C/CITEM-109",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-111/implements/Project_C/CITEM-109"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-109",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-109",
                                                                                                "type":  "wi_testCase",
                                                                                                "title":  "readSignalSample_LLTC_2",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "CITEM-112.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/CITEM-112"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/CITEM-112",
                                                                     "attributes":  {
                                                                                        "id":  "CITEM-112",
                                                                                        "type":  "wi_testResult",
                                                                                        "title":  "readSignalSample_TR_1",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eRecords the latest execution of both test procedures for the Project_C variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "approved",
                                                                                        "created":  "2026-06-29T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-16T06:00:00.0000000-03:00",
                                                                                        "fld_resultStatus":  "passed_with_note",
                                                                                        "fld_resultSummary":  {
                                                                                                                  "type":  "text/plain",
                                                                                                                  "value":  "Both procedures completed and produced the expected observations."
                                                                                                              }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-112/derived_from/Project_C/CITEM-110"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-112/derived_from/Project_C/CITEM-111"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_C/CITEM-112/linkedworkitems"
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
                                                                                                                             "id":  "citem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/CITEM-112",
                                                                                   "portal":  "https://palonoir.example/Project_C/CITEM-112/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-112/derived_from/Project_C/CITEM-110",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-112/derived_from/Project_C/CITEM-110"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-112/derived_from/Project_C/CITEM-111",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-112/derived_from/Project_C/CITEM-111"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-110",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-110",
                                                                                                "type":  "wi_testProcedure",
                                                                                                "title":  "readSignalSample_HLTP_1",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-111",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-111",
                                                                                                "type":  "wi_testProcedure",
                                                                                                "title":  "readSignalSample_LLTP_1",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "CITEM-113.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/CITEM-113"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/CITEM-113",
                                                                     "attributes":  {
                                                                                        "id":  "CITEM-113",
                                                                                        "type":  "wi_testcase_checklist",
                                                                                        "title":  "readSignalSample_Checklist",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eCollects the test cases required for capability verification for the Project_C variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "approved",
                                                                                        "created":  "2026-07-01T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-17T06:00:00.0000000-03:00",
                                                                                        "fld_checklist":  {
                                                                                                              "type":  "text/html",
                                                                                                              "value":  "\u003ctable\u003e\u003ctr\u003e\u003cth\u003eCheck\u003c/th\u003e\u003cth\u003eRequired\u003c/th\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eAcquisition\u003c/td\u003e\u003ctd\u003eyes\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eValidation\u003c/td\u003e\u003ctd\u003eyes\u003c/td\u003e\u003c/tr\u003e\u003c/table\u003e"
                                                                                                          }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-113/contains/Project_C/CITEM-108"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-113/contains/Project_C/CITEM-109"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_C/CITEM-113/linkedworkitems"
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
                                                                                                                             "id":  "citem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/CITEM-113",
                                                                                   "portal":  "https://palonoir.example/Project_C/CITEM-113/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-113/contains/Project_C/CITEM-108",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-113/contains/Project_C/CITEM-108"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-113/contains/Project_C/CITEM-109",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-113/contains/Project_C/CITEM-109"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-108",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-108",
                                                                                                "type":  "wi_testCase",
                                                                                                "title":  "readSignalSample_LLTC_4",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-109",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-109",
                                                                                                "type":  "wi_testCase",
                                                                                                "title":  "readSignalSample_LLTC_2",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "CITEM-114.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/CITEM-114"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/CITEM-114",
                                                                     "attributes":  {
                                                                                        "id":  "CITEM-114",
                                                                                        "type":  "wi_problemReport",
                                                                                        "title":  "readSignalSampleReport",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eTracks a representative divergence found during validation for the Project_C variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "approved",
                                                                                        "created":  "2026-07-03T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-18T06:00:00.0000000-03:00",
                                                                                        "fld_expectedBehavior":  {
                                                                                                                     "type":  "text/plain",
                                                                                                                     "value":  "A stale sample is rejected."
                                                                                                                 }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-114/corrects/Project_C/CITEM-107"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_C/CITEM-114/linkedworkitems"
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
                                                                                                                             "id":  "citem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/CITEM-114",
                                                                                   "portal":  "https://palonoir.example/Project_C/CITEM-114/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-114/corrects/Project_C/CITEM-107",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-114/corrects/Project_C/CITEM-107"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-107",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-107",
                                                                                                "type":  "wi_sourceCode",
                                                                                                "title":  "readSignalSampleValidate.c",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      },
                      {
                          "file":  "CITEM-115.json",
                          "document":  {
                                           "item":  {
                                                        "links":  {
                                                                      "self":  "https://palonoir.example/Project_C/CITEM-115"
                                                                  },
                                                        "data":  {
                                                                     "type":  "workitems",
                                                                     "id":  "Project_C/CITEM-115",
                                                                     "attributes":  {
                                                                                        "id":  "CITEM-115",
                                                                                        "type":  "wi_hazard",
                                                                                        "title":  "readSignalSampleHazard",
                                                                                        "description":  {
                                                                                                            "type":  "text/html",
                                                                                                            "value":  "\u003cp\u003eCaptures the effect of unavailable or invalid sample data for the Project_C variant.\u003c/p\u003e"
                                                                                                        },
                                                                                        "severity":  "normal",
                                                                                        "priority":  "50",
                                                                                        "status":  "approved",
                                                                                        "created":  "2026-07-05T06:00:00.0000000-03:00",
                                                                                        "updated":  "2026-10-19T06:00:00.0000000-03:00",
                                                                                        "fld_hazardEffect":  {
                                                                                                                 "type":  "text/plain",
                                                                                                                 "value":  "A consumer may act on unavailable or invalid data."
                                                                                                             },
                                                                                        "fld_mitigation":  {
                                                                                                               "type":  "text/plain",
                                                                                                               "value":  "Expose availability and validity with every sample."
                                                                                                           }
                                                                                    },
                                                                     "relationships":  {
                                                                                           "project":  {
                                                                                                           "data":  {
                                                                                                                        "type":  "projects",
                                                                                                                        "id":  "Project_C"
                                                                                                                    }
                                                                                                       },
                                                                                           "linkedWorkItems":  {
                                                                                                                   "data":  [
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-115/derived_from/Project_C/CITEM-102"
                                                                                                                                },
                                                                                                                                {
                                                                                                                                    "type":  "linkedworkitems",
                                                                                                                                    "id":  "Project_C/CITEM-115/derived_from/Project_C/CITEM-103"
                                                                                                                                }
                                                                                                                            ],
                                                                                                                   "links":  {
                                                                                                                                 "related":  "https://palonoir.example/Project_C/CITEM-115/linkedworkitems"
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
                                                                                                                             "id":  "citem_owner"
                                                                                                                         }
                                                                                                                     ]
                                                                                                        }
                                                                                       },
                                                                     "links":  {
                                                                                   "self":  "https://palonoir.example/Project_C/CITEM-115",
                                                                                   "portal":  "https://palonoir.example/Project_C/CITEM-115/view"
                                                                               }
                                                                 },
                                                        "included":  [
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-115/derived_from/Project_C/CITEM-102",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-115/derived_from/Project_C/CITEM-102"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "linkedworkitems",
                                                                             "id":  "Project_C/CITEM-115/derived_from/Project_C/CITEM-103",
                                                                             "attributes":  {
                                                                                                "suspect":  false
                                                                                            },
                                                                             "links":  {
                                                                                           "self":  "https://palonoir.example/Project_C/CITEM-115/derived_from/Project_C/CITEM-103"
                                                                                       }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-102",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-102",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_1",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         },
                                                                         {
                                                                             "type":  "workitems",
                                                                             "id":  "Project_C/CITEM-103",
                                                                             "attributes":  {
                                                                                                "id":  "CITEM-103",
                                                                                                "type":  "wi_highLevelReq",
                                                                                                "title":  "readSignalSample_HLR_2",
                                                                                                "status":  "approved"
                                                                                            }
                                                                         }
                                                                     ]
                                                    }
                                       }
                      }
                  ]
    }
];
