"use strict";

globalThis.palonoirTypeOptions = [
  { value: "wi_API", family: "interface", classifiers: ["api"], markers: ["API"] },
  { value: "wi_highLevelReq", family: "requirement", classifiers: ["hlr"], markers: ["HLR"] },
  { value: "wi_lowLevelReq", family: "requirement", classifiers: ["llr"], markers: ["LLR"] },
  { value: "wi_sourceCode", family: "implementation", classifiers: ["source"], markers: ["SC"] },
  { value: "wi_testCase", family: "verification", classifiers: ["test case"], markers: ["TC"] },
  { value: "wi_testProcedure", family: "verification", classifiers: ["test procedure"], markers: ["HLTP", "LLTP"] },
  { value: "wi_testResult", family: "verification", classifiers: ["test result"], markers: ["TR"] },
  { value: "wi_testcase_checklist", family: "verification", classifiers: ["checklist"], markers: ["CL"] },
  { value: "wi_problemReport", family: "maintenance", classifiers: ["problem report"], markers: ["PR"] },
  { value: "wi_hazard", family: "safety", classifiers: ["hazard"], markers: ["HZ"] }
];
