# Linked project-graph demo corpus

This folder is a ready-to-load local corpus for Palo Noir.

- `Project_A`, `Project_B`, and `Project_C` are neutral example directories.
- Each directory contains 1,500 work-item JSON documents arranged as 100
  corresponding 15-item graphs, for 4,500 work items in total.
- Matching logical items normally share titles across projects but use
  different IDs. The acquisition test case exercises a historical
  `HLTC_3` to `LLTC_1` to `LLTC_4` rename and is correlated through its
  shared `verifies` target.
- Titles are function-based (`readSignalSample_HLR_1`,
  `readSignalSample_LLTC_1`, `readSignalSample_Checklist`); the declaration is
  stored separately in `fld_prototype`.
- Every graph runs from API through HLR and LLR requirements to source,
  test-case and HLTP/LLTP implementation, with result, checklist, problem and
  hazard records attached through the exported relationship format.
- Selected fields and dates intentionally diverge while the graph shape stays
  comparable. The renamed test case has distinct descriptions, input tables,
  output tables and expected results in all three projects.

Choose this folder with **Open projects folder** to exercise directory loading without setup.
