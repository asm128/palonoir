# Palo Noir work-item desktop

Open `index.html`, choose **Open project folder**, and select the root that
contains the exported project folders. The page reads every `.json` below each
immediate project folder and builds the complete local catalog. It does not
upload the files, start a server, or make network requests.

The comparison keeps three visible slots. Each slot can select any indexed
project and any work item from that project, so the same catalog supports
two-project or three-project comparisons without another folder dialog.

For an immediate trial, select the included `demo-projects` folder. It contains
three fictional projects and 36 varied work-item JSON files.

The expected input shape is:

```text
palonoir-projects/
  AnyProjectName/
    ANY_ID-11.json
    ANY_ID-12.json
  AnotherProject/
    OTHER_ID-4.json
```

Only the work-item envelope `item.data.attributes` is required. Attribute
names are not validated against a schema,
`fld_*` attributes are shown under **Custom**, and a field may use different
runtime value types in different items. Rendering and comparison infer the
useful type from each value independently.
