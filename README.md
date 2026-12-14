# Palo Noir work-item desktop

Generate the existing LLC recursive content index over the parent that contains
the exported project folders:

```text
idx.exe --recursive -- D:\path\to\work-item-projects
idx.exe --recursive --content --force -- D:\path\to\work-item-projects
```

Then open `index.html`, choose **Open project folder**, and select that parent.
The page reads every project `.json` and the generated `llc_index.html` pages
below it. It does not upload the files, start a server, make network requests,
or rebuild a second browser-side search index.

Loading a folder only builds the catalog and connects it to the generated LLC
index. It does not select a project, choose an item, or display item data. Start
typing any work-item content in **Search all work-item content**. Results update
on every keystroke; there is no submit button. Search covers field names and
values from every indexed JSON, not a fixed schema or a field-name-only list.
Common English and Spanish articles are ignored when useful.

Search results remain a closed aggregate containing the match and participating
project counts. Opening it groups corresponding items by type and title, so a
logical item appears once even when every project uses a different ID. Opening
that title shows only its differing content fields; equal values are not
repeated, and each distinct value identifies the projects that own it.

HTML tables stored in item values are treated as data rather than trusted
presentation. Palo Noir extracts their rows, cells and spans, then rebuilds
every table through one responsive renderer. The rebuilt table fills its local
disclosure width, keeps cells on one line when possible and contains horizontal
overflow inside that field when the content genuinely cannot fit.

For an immediate trial, select the included `demo-projects` folder. It contains
three fictional projects, 4,500 linked work-item JSON files, and their generated
recursive LLC index pages. The same catalog is already loaded when the page
opens.

The demo is three diverging copies of 100 logical product graphs. Corresponding
items normally keep the same title while their IDs, dates and selected field
values differ. In every graph one linked test case deliberately changed from
`HLTC_3` to `LLTC_1` and later to `LLTC_4`; the comparison keeps those names
together by their shared `verifies` target and exposes the title as another
difference. Each graph contains an API, two HLRs, two refining LLRs,
source items implementing both requirement levels, a test case for each LLR,
an HLTP and LLTP implementing those test cases, plus a result, checklist,
problem report and hazard. Their links exercise all supported relationship
roles using the exported five-part linked-work-item identifier.

The fixture titles follow the exported function convention rather than prose:
`readSignalSample_API_1`, `readSignalSample_HLR_1`,
`readSignalSample_LLR_1`, `readSignalSample_LLTC_1`,
`readSignalSample_HLTP_1`, `readSignalSample_LLTP_1`,
`readSignalSample_TR_1` and `readSignalSample_Checklist`. The API stores the
actual declaration separately as `fld_prototype`.

The expected input shape is:

```text
palonoir-projects/
  llc_index.html
  AnyProjectName/
    llc_index.html
    ANY_ID-11.json
    ANY_ID-12.json
  AnotherProject/
    llc_index.html
    OTHER_ID-4.json
```

The generator creates the root and per-project `llc_index.html` files. Palo
Noir consumes their existing `llc-drive-index-page` message contract and maps
the returned JSON paths to the loaded work items.

Only the work-item envelope `item.data.attributes` is required. Attribute
names are not validated against a schema,
`fld_*` attributes are shown under **Custom**, and a field may use different
runtime value types in different items. Rendering and comparison infer the
useful type from each value independently.

Linked work items are read from `relationships.linkedWorkItems.data`. Each
`linkedworkitems` identifier uses
`source-project/source-item/role/target-project/target-item`; the target may
be enriched from included resources, and an identifier-level self link is
retained. The supported exported roles are `refines`, `verifies`,
`implements`, `derived_from`, `contains` and `corrects`. Each present role is
searchable as `relationshipRole.<role>`, and multiple targets remain grouped
inside the matching work item's inline field value.
