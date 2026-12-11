"use strict";

(() => {
  const model = globalThis.palonoirModel;
  const typeOptions = globalThis.palonoirTypeOptions;
  const defaultProjects = globalThis.palonoirDefaultProjects;
  const item = model.item.data;
  const attributes = Object.entries(item.attributes);
  const relationships = Object.entries(item.relationships);
  const main = document.getElementById("site-main");
  const subtitle = document.getElementById("model-subtitle");
  const projectId = value => value.relationships?.project?.data?.id || value.id || "Unnamed project";
  const shortDate = value => String(value || "unknown").match(/^\d{4}-\d{2}-\d{2}/)?.[0] || String(value || "unknown");
  const bundledProjects = [
    { name: "Project_A", prefix: "ITEM_A", items: [{ file: "ITEM_A-101.json", document: defaultProjects[0] }] },
    { name: "Project_B", prefix: "ITEM_B", items: [{ file: "ITEM_B-101.json", document: defaultProjects[1] }] },
    { name: "Project_C", prefix: "ITEM_C", items: [{ file: "ITEM_C-101.json", document: defaultProjects[2] }] }
  ];
  const generatedProjects = Array.isArray(globalThis.palonoirProjectData)
    ? globalThis.palonoirProjectData.filter(project => project?.items?.length)
    : [];
  let projectCatalog = generatedProjects.length ? generatedProjects : bundledProjects;
  const entryDocument = entry => entry?.document || entry;
  const projectSlots = Array.from({ length: 3 }, (_, index) => {
    const project = projectCatalog[index];
    const document = project ? entryDocument(project.items[0]) : null;
    return {
      label: project?.name || "Comparison " + (index + 1),
      idPrefix: project?.prefix || "",
      document,
      item: document?.item?.data || null
    };
  });
  let renderComparison;
  let detailViewport;
  const detailContent = element("section", "cell-detail");

  main.classList.add("sgui-workspace");
  subtitle.textContent = item.id + " · " + attributes.length + " attributes · " + relationships.length + " relationships";

  const scalarType = value => {
    if("string" === typeof value && /^-?(?:\d+\.?\d*|\.\d+)$/.test(value.trim())) return "number";
    if("string" === typeof value && /^\d{4}-\d{2}-\d{2}(?:T|$)/.test(value)) return "datetime";
    if("string" === typeof value && /^https?:\/\//i.test(value)) return "url";
    return null === value ? "null" : typeof value;
  };

  const valueType = value => {
    if(Array.isArray(value)) return "array";
    if(value && "object" === typeof value && "type" in value && "value" in value) {
      const inferred = scalarType(value.value);
      return ["number", "datetime", "url"].includes(inferred) ? inferred : value.type;
    }
    return scalarType(value);
  };

  const valueText = value => {
    if(value && "object" === typeof value && !Array.isArray(value) && "type" in value && "value" in value)
      return String(value.value);
    return "object" === typeof value ? JSON.stringify(value, null, 2) : String(value);
  };

  const comparisonSignature = value => {
    const type = valueType(value);
    const text = valueText(value);
    if("number" === type) return "number:" + Number(text);
    if("datetime" === type) return "datetime:" + Date.parse(text);
    if("url" === type) return "url:" + text;
    return JSON.stringify(value);
  };

  const makeScalarValue = value => {
    if("boolean" === typeof value)
      return element("span", "value-badge " + (value ? "is-true" : "is-false"), value ? "true" : "false");
    const text = String(value);
    if("number" === scalarType(value))
      return element("span", "field-value is-number", text);
    if("datetime" === scalarType(value)) {
      const time = element("time", "field-value is-date", text);
      time.dateTime = text;
      return time;
    }
    if(/^https?:\/\//i.test(text)) {
      const anchor = link(text, text, "value-link");
      anchor.target = "_blank";
      anchor.rel = "noopener";
      return anchor;
    }
    if(/^enu_/i.test(text))
      return element("span", "value-badge is-enum", text);
    return element("span", "field-value", text);
  };

  const makeStructuredItem = (value, className = "") => {
    const item = element("div", "structured-item" + (className ? " " + className : ""));
    Object.entries(value).forEach(([key, itemValue]) => {
      const row = element("div", "structured-row");
      row.append(element("span", "structured-key", key), makeScalarValue(itemValue));
      item.append(row);
    });
    return item;
  };

  const makeHTMLValue = value => {
    const frame = element("iframe", "html-value-frame");
    frame.title = "Rendered Palo Noir HTML value";
    frame.setAttribute("sandbox", "");
    frame.setAttribute("referrerpolicy", "no-referrer");
    frame.srcdoc = `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"><style>
      :root{color-scheme:dark}body{margin:0;padding:10px;color:#edf6f1;background:#030806;font:16px/1.45 Consolas,monospace;overflow:hidden}
      table{width:100%;border-collapse:collapse}th,td{padding:7px 9px;border:1px solid #285e49;text-align:left;vertical-align:top}
      th{color:#61d095;background:#0b1814}a{color:#61d095}p:first-child{margin-top:0}p:last-child{margin-bottom:0}
    </style>${String(value)}`;
    return frame;
  };

  const makeValueElement = (name, value) => {
    if(Array.isArray(value)) {
      const list = element("div", "structured-list");
      value.forEach(item => list.append(
        item && "object" === typeof item
          ? makeStructuredItem(item)
          : makeScalarValue(item)
      ));
      return list;
    }
    if(value && "object" === typeof value && "type" in value && "value" in value) {
      const rich = element("div", "rich-value");
      const source = String(value.value);
      const placeholder = "text/html" === value.type && />\s*\.{3}\s*</.test(source);
      rich.append(
        element("span", "value-badge is-rich", value.type),
        "text/html" !== value.type
          ? element("span", "field-value", source)
          : placeholder
            ? element("span", "field-value html-placeholder", /<table\b/i.test(source) ? "HTML table placeholder" : "HTML content placeholder")
            : makeHTMLValue(source)
      );
      return rich;
    }
    if(value && "object" === typeof value)
      return makeStructuredItem(value);
    return makeScalarValue(value);
  };

  const makeCompactValueElement = (name, value) => {
    if(Array.isArray(value)) {
      const labels = value.map(item => item && "object" === typeof item ? item.role || item.id || Object.keys(item).join("/") : String(item));
      return element("span", "compact-value", value.length + " item" + (1 === value.length ? "" : "s") + " · " + labels.join(", "));
    }
    if(value && "object" === typeof value && "type" in value && "value" in value) {
      const source = String(value.value);
      if("text/html" === value.type) {
        const template = document.createElement("template");
        template.innerHTML = source;
        const table = template.content.querySelector("table");
        const text = template.content.textContent.trim().replace(/\s+/g, " ");
        const rowCount = table?.querySelectorAll("tr").length || 0;
        return element("span", "compact-value", table ? rowCount + " row" + (1 === rowCount ? "" : "s") : text || "HTML content");
      }
      return element("span", "compact-value", source);
    }
    if(value && "object" === typeof value)
      return element("span", "compact-value", Object.keys(value).join(", "));
    if("string" === typeof value && /^https?:\/\//i.test(value)) {
      const parsed = new URL(value);
      const label = parsed.hostname.replace(/^www\./, "") + parsed.pathname.replace(/\/$/, "");
      const anchor = link(value, label, "value-link compact-value");
      anchor.target = "_blank";
      anchor.rel = "noopener";
      anchor.title = value;
      return anchor;
    }
    return makeScalarValue(value);
  };

  const showCellDetail = (slot, name, value) => {
    const heading = slot.label + " · " + name;
    const kind = valueType(value);
    const text = valueText(value);
    const structured = Array.isArray(value) || (value && "object" === typeof value && !("type" in value && "value" in value));
    const mode = "text/html" === kind ? "document" : structured ? "structured" : text.length > 48 || text.includes("\n") ? "text" : "compact";
    const template = "document" === mode ? document.createElement("template") : null;
    if(template) template.innerHTML = text;
    const table = template?.content.querySelector("table");
    const documentRows = table?.querySelectorAll("tr").length || 0;
    const documentColumns = table?.querySelector("tr")?.children.length || 0;
    const documentFrameHeight = table ? Math.max(104, documentRows * 38 + 22) : 0;
    const structuredRows = Array.isArray(value)
      ? value.map(entry => entry && "object" === typeof entry ? Object.keys(entry).length : 1).reduce((total, count) => total + count, 0)
      : structured ? Object.keys(value).length : 0;
    const detailValue = makeValueElement(name, value);
    if(value && "object" === typeof value && "type" in value && "value" in value)
      detailValue.querySelector(":scope > .value-badge")?.remove();
    if(table)
      detailValue.querySelector(".html-value-frame").style.height = documentFrameHeight + "px";
    detailContent.replaceChildren(detailValue);
    detailViewport.dataset.windowTitle = heading;
    detailViewport.dataset.detailMode = mode;
    detailViewport.querySelector(".window-title").textContent = heading;
    const taskbarButton = document.querySelector('[data-taskbar-window="detail"]');
    taskbarButton.textContent = "Details · " + name;
    taskbarButton.title = heading;
    setViewportMaximized(detailViewport, false);
    const preferredWidth = "document" === mode ? documentColumns ? 640 + documentColumns * 160 : 760 : "structured" === mode ? 820 : "text" === mode ? 760 : 520;
    const preferredHeight = "document" === mode ? Math.min(560, documentFrameHeight + 64) : "structured" === mode ? Math.min(560, 72 + structuredRows * 34) : "text" === mode ? 150 : 120;
    const width = Math.round(Math.min(desktop.clientWidth - 32, preferredWidth));
    const height = Math.round(Math.min(desktop.clientHeight - 32, preferredHeight));
    detailViewport.style.left = Math.round((desktop.clientWidth - width) / 2) + "px";
    detailViewport.style.top = Math.round(Math.max(16, (desktop.clientHeight - height) * .32)) + "px";
    detailViewport.style.right = "auto";
    detailViewport.style.bottom = "auto";
    detailViewport.style.width = width + "px";
    detailViewport.style.height = height + "px";
    activateViewport(detailViewport);
  };

  const makeOverview = () => {
    const content = element("section", "model-overview");
    const title = element("h1", "", item.attributes.id || item.id);
    const description = element("p", "model-title", item.attributes.title || "Palo Noir work item");
    const badges = element("div", "model-badges");
    [
      [item.attributes.type || "unknown type", "model-badge is-accent"],
      [item.attributes.status || "unknown status", "model-badge is-evidence"],
      [item.attributes.severity || "no severity", "model-badge"],
      [item.attributes.priority || "no priority", "model-badge"]
    ].forEach(([text, className]) => badges.append(element("span", className, text)));

    const stats = element("dl", "model-stats");
    [
      ["Attributes", attributes.length],
      ["Relationships", relationships.length],
      ["Project", item.relationships.project?.data?.id || "—"],
      ["Resource links", Object.keys(item.links || {}).length]
    ].forEach(([label, value]) => {
      const stat = element("div", "model-stat");
      stat.append(element("dt", "", label), element("dd", "", String(value)));
      stats.append(stat);
    });
    content.append(title, description, badges, stats);
    return content;
  };

  const makeFields = () => {
    const content = element("section", "field-explorer");
    const loaders = element("div", "project-loaders");
    const toolbar = element("div", "field-toolbar");
    const search = element("input");
    const count = element("output", "field-count");
    const folderAction = element("label", "project-folder-action", "Open project folder");
    const folderInput = element("input", "project-folder-input");
    search.type = "search";
    search.placeholder = "Filter the comparison by field, type, or value";
    search.setAttribute("aria-label", search.placeholder);
    folderInput.type = "file";
    folderInput.multiple = true;
    folderInput.accept = ".json,application/json";
    folderInput.id = "project-folder-input";
    folderInput.setAttribute("webkitdirectory", "");
    folderInput.setAttribute("directory", "");
    folderInput.setAttribute("aria-label", "Open folder containing Palo Noir project folders");
    folderAction.htmlFor = folderInput.id;
    toolbar.append(search, count, folderAction, folderInput);

    const boardScroll = element("div", "comparison-board-scroll");
    const board = element("div", "comparison-board");
    const statusNodes = [];
    const itemSelects = [];
    const projectSelects = [];
    const projectChoices = [];
    let rows = [];
    let renderedSections = [];
    let comparisonRail;
    let differenceCount = 0;

    const fieldGroups = [
      { key: "identity", label: "Identity", matches: name => ["id", "type", "title", "description"].includes(name) },
      { key: "lifecycle", label: "Lifecycle", matches: name => /^(severity|priority|status|created|updated)$/.test(name) },
      { key: "custom", label: "Custom", matches: name => /^fld_/.test(name) },
      { key: "other", label: "Other", matches: () => true }
    ];
    const contextOnlyFields = new Set(["id", "created", "updated"]);
    const fieldGroup = name => fieldGroups.find(group => group.matches(name));
    const fieldLabel = name => name
      .replace(/^fld_/, "")
      .replace(/_/g, " ")
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .replace(/\burl\b/ig, "URL")
      .replace(/^./, letter => letter.toUpperCase());
    const fieldLayout = (name, group, presentEntries) => {
      const firstValue = presentEntries[0]?.value;
      const kind = presentEntries.length ? valueType(firstValue) : "missing";
      if("description" === name) return "narrative";
      if("lifecycle" === group.key || "number" === kind) return "metric";
      if("boolean" === kind) return "flag";
      if("url" === kind) return "link";
      if("text/html" === kind) return "document";
      if("array" === kind) return "collection";
      return "technical";
    };

    const readProjectDocument = (document, label) => {
      const loadedItem = document?.item?.data;
      if(!loadedItem?.attributes || "object" !== typeof loadedItem.attributes)
        throw new Error(label + " is not a Palo Noir work-item document with item.data.attributes");
      return loadedItem;
    };

    const updateProjectStatus = index => {
      const slot = projectSlots[index];
      const status = statusNodes[index];
      if(!status) return;
      status.textContent = slot.item
        ? (slot.item.attributes.id || slot.item.id || slot.label) + " · created " + shortDate(slot.item.attributes.created) + " · updated " + shortDate(slot.item.attributes.updated)
        : slot.label + " not loaded";
      status.classList.toggle("is-loaded", Boolean(slot.item));
      status.classList.remove("is-error");
    };

    const setProject = (index, document, label = "Project " + (index + 1), shouldRender = true) => {
      if(index < 0 || index >= projectSlots.length) throw new Error("Project slot index is outside the comparison table");
      const loadedItem = readProjectDocument(document, label);
      projectSlots[index] = { ...projectSlots[index], sourceLabel: label, document, item: loadedItem };
      updateProjectStatus(index);
      if(shouldRender) renderComparison();
    };

    const selectCatalogProject = (index, catalogIndex, preferredType = null, shouldRender = true) => {
      const project = projectCatalog[catalogIndex];
      const selector = itemSelects[index];
      const projectSelector = projectSelects[index];
      if(!project) {
        projectChoices[index] = [];
        selector.replaceChildren();
        projectSelector.selectedIndex = -1;
        projectSlots[index] = { label: "Comparison " + (index + 1), idPrefix: "", document: null, item: null };
        updateProjectStatus(index);
        if(shouldRender) renderComparison();
        return;
      }
      const choices = project.items.map((entry, itemIndex) => {
        const document = entryDocument(entry);
        const loadedItem = readProjectDocument(document, entry.file || project.name + " item " + (itemIndex + 1));
        const label = (loadedItem.attributes.id || loadedItem.id || "Item " + (itemIndex + 1)) + " · " + (loadedItem.attributes.type || "unknown type");
        return { document, label: entry.file || label };
      });
      const selectedIndex = Math.max(0, preferredType ? choices.findIndex(choice => choice.document.item.data.attributes.type === preferredType) : 0);
      projectChoices[index] = choices;
      selector.replaceChildren(...choices.map(choice => element("option", "", choice.label.replace(/^.*[\\/]/, ""))));
      selector.selectedIndex = selectedIndex;
      selector.setAttribute("aria-label", "Select a work item from " + project.name);
      projectSelector.value = String(catalogIndex);
      projectSlots[index] = { label: project.name, idPrefix: project.prefix || project.name, document: null, item: null, catalogIndex };
      const choice = choices[selectedIndex];
      if(choice) setProject(index, choice.document, choice.label, false);
      if(shouldRender) renderComparison();
    };

    const refreshProjectSelectors = (shouldRender = true) => {
      projectSelects.forEach((selector, index) => {
        selector.replaceChildren(...projectCatalog.map(project => element("option", "", project.name)));
        [...selector.options].forEach((option, catalogIndex) => option.value = String(catalogIndex));
        selectCatalogProject(index, index < projectCatalog.length ? index : -1, null, false);
      });
      if(shouldRender) renderComparison();
    };

    projectSlots.forEach((slot, index) => {
      const loader = element("div", "project-loader");
      loader.dataset.projectIndex = String(index);
      const status = element("span", "project-loader-status");
      const projectSelector = element("select", "project-catalog-select");
      const selector = element("select", "project-item-select");
      projectSelector.setAttribute("aria-label", "Select project for comparison " + (index + 1));
      projectSelector.addEventListener("change", () => {
        const preferredType = projectSlots[index].item?.attributes?.type || null;
        selectCatalogProject(index, Number(projectSelector.value), preferredType);
      });
      selector.addEventListener("change", () => {
        const choice = projectChoices[index][selector.selectedIndex];
        if(!choice) return;
        const selectedType = choice.document.item.data.attributes.type;
        setProject(index, choice.document, choice.label, false);
        projectChoices.forEach((availableChoices, projectIndex) => {
          if(projectIndex === index) return;
          const matchingIndex = availableChoices.findIndex(available => available.document.item.data.attributes.type === selectedType);
          if(matchingIndex < 0) return;
          const matchingChoice = availableChoices[matchingIndex];
          itemSelects[projectIndex].selectedIndex = matchingIndex;
          setProject(projectIndex, matchingChoice.document, matchingChoice.label, false);
        });
        renderComparison();
      });
      statusNodes.push(status);
      itemSelects.push(selector);
      projectSelects.push(projectSelector);
      projectChoices.push([]);
      loader.append(projectSelector, selector, status);
      loaders.append(loader);
    });

    refreshProjectSelectors(false);

    folderInput.addEventListener("change", event => {
      folderAction.classList.remove("is-error");
      folderAction.textContent = "Reading folder…";
      const files = [...event.target.files].filter(file => /\.json$/i.test(file.name));
      globalThis.palonoirFolderLoadPromise = Promise.all(files.map(file => {
        const relativePath = file.webkitRelativePath || file.name;
        const pathParts = relativePath.split(/[\\/]/).filter(Boolean);
        if(pathParts.length < 3) return null;
        return file.text().then(JSON.parse).then(document => {
          readProjectDocument(document, relativePath);
          return { projectName: pathParts[1], file: relativePath, document };
        });
      })).then(entries => {
        const documents = entries.filter(Boolean);
        if(!documents.length) throw new Error("No Palo Noir JSON files were found inside project subfolders");
        const grouped = documents.reduce((projects, entry) => {
          const items = projects.get(entry.projectName) || [];
          items.push({ file: entry.file, document: entry.document });
          projects.set(entry.projectName, items);
          return projects;
        }, new Map());
        projectCatalog = [...grouped.entries()].map(([name, items]) => {
          items.sort((left, right) => left.file.localeCompare(right.file));
          const firstItem = entryDocument(items[0]).item.data;
          const itemId = String(firstItem.attributes.id || firstItem.id || "");
          return { name, prefix: itemId.replace(/-\d+$/, "") || name, items };
        }).sort((left, right) => left.name.localeCompare(right.name));
        refreshProjectSelectors();
        folderAction.textContent = projectCatalog.length + " projects · " + documents.length + " JSONs";
        folderAction.title = "Open another project root";
        globalThis.palonoirComparison.projectCatalog = projectCatalog;
        return { projects: projectCatalog.length, items: documents.length };
      }).catch(error => {
        folderAction.textContent = "Folder load failed";
        folderAction.title = error.message;
        folderAction.classList.add("is-error");
        throw error;
      });
    });

    const updateFilter = () => {
      const query = search.value.trim().toLocaleLowerCase();
      board.classList.toggle("is-filtered", Boolean(query));
      const visible = rows.filter(row => {
        const match = !query || row.dataset.search.includes(query);
        row.hidden = !match;
        return match;
      });
      renderedSections.forEach(section => {
        section.hidden = !section.querySelector(".difference-field:not([hidden])");
      });
      if(comparisonRail)
        comparisonRail.hidden = !comparisonRail.querySelector(".difference-section:not([hidden])");
      count.textContent = visible.length + " / " + differenceCount + " content differences";
    };

    renderComparison = () => {
      const loadedSlots = projectSlots.filter(slot => slot.item);
      const originalFieldNames = [...new Set(loadedSlots.flatMap(slot => Object.keys(slot.item.attributes)))];
      const groupOrder = new Map(fieldGroups.map((group, index) => [group.key, index]));
      const fieldNames = originalFieldNames
        .filter(name => !contextOnlyFields.has(name))
        .map((name, index) => ({ name, index, group: fieldGroup(name) }))
        .sort((left, right) => groupOrder.get(left.group.key) - groupOrder.get(right.group.key) || left.index - right.index)
        .map(entry => entry.name);
      differenceCount = 0;
      board.replaceChildren();
      renderedSections = fieldGroups.map(group => {
        const section = element("section", "difference-section");
        const heading = element("h2", "", group.label);
        const grid = element("div", "difference-grid");
        section.dataset.group = group.key;
        section.append(heading, grid);
        return section;
      });
      comparisonRail = element("div", "difference-rail");
      comparisonRail.append(...renderedSections.slice(3));
      board.append(...renderedSections.slice(0, 3), comparisonRail);
      const sectionByGroup = new Map(renderedSections.map(section => [section.dataset.group, section]));

      rows = fieldNames.map(name => {
        const entries = projectSlots.map((slot, projectIndex) => {
          const loaded = Boolean(slot.item);
          const hasValue = loaded && Object.hasOwn(slot.item.attributes, name);
          const timestamp = loaded ? Date.parse(slot.item.attributes.updated || slot.item.attributes.created || "") : NaN;
          return {
            slot,
            projectIndex,
            loaded,
            hasValue,
            timestamp,
            value: hasValue ? slot.item.attributes[name] : undefined,
            signature: hasValue ? comparisonSignature(slot.item.attributes[name]) : "__palonoir_missing_field__"
          };
        });
        const activeEntries = entries.filter(entry => entry.loaded);
        const valueGroups = new Map();
        activeEntries.forEach(entry => {
          const groupEntries = valueGroups.get(entry.signature) || [];
          groupEntries.push(entry);
          valueGroups.set(entry.signature, groupEntries);
        });
        if(activeEntries.length < 2 || valueGroups.size < 2) return null;

        const presentEntries = activeEntries.filter(entry => entry.hasValue);
        const missingEntries = activeEntries.filter(entry => !entry.hasValue);
        const group = fieldGroup(name);
        const row = element("article", "difference-field");
        const nameCell = element("header", "difference-field-header");
        const valuesCell = element("div", "comparison-variants");
        const rowStates = [];
        const label = fieldLabel(name);
        const searchValues = [name, label, group.label];
        ++differenceCount;
        row.dataset.group = group.key;
        row.dataset.layout = fieldLayout(name, group, presentEntries);
        row.dataset.field = name;
        row.title = name;
        nameCell.append(element("h3", "", label));

        valueGroups.forEach((groupEntries, signature) => {
          const missing = "__palonoir_missing_field__" === signature;
          let state;
          if(missing) {
            const newerThanEveryPresent = presentEntries.length
              && groupEntries.every(entry => Number.isFinite(entry.timestamp)
                && presentEntries.every(present => Number.isFinite(present.timestamp) && entry.timestamp > present.timestamp));
            state = newerThanEveryPresent ? "removed" : "missing";
          }
          else if(missingEntries.length) {
            const newerThanEveryMissing = groupEntries.every(entry => Number.isFinite(entry.timestamp)
              && missingEntries.every(missingEntry => Number.isFinite(missingEntry.timestamp) && entry.timestamp > missingEntry.timestamp));
            state = newerThanEveryMissing ? "added" : groupEntries.length > 1 ? "equal" : "different";
          }
          else state = groupEntries.length > 1 ? "equal" : "different";

          const variant = element("article", "comparison-variant");
          variant.dataset.state = state;
          variant.dataset.projects = groupEntries.map(entry => entry.projectIndex).join(",");
          rowStates.push(state);
          groupEntries.forEach(entry => {
            variant.classList.add("has-project-" + entry.projectIndex);
            searchValues.push(entry.slot.label, entry.slot.idPrefix);
          });
          variant.title = groupEntries.map(entry => entry.slot.label).join(", ");

          if(missing) {
            variant.dataset.kind = "missing";
            variant.append(element("span", "comparison-empty", "Not present"));
            searchValues.push(state, "not present");
          }
          else {
            const representative = groupEntries[0];
            const kind = valueType(representative.value);
            const summarizedValue = Array.isArray(representative.value)
              || (representative.value && "object" === typeof representative.value
                && !("type" in representative.value && "value" in representative.value))
              || (representative.value && "object" === typeof representative.value
                && "text/html" === representative.value.type && /<table\b/i.test(String(representative.value.value)));
            variant.dataset.kind = kind;
            variant.append(makeCompactValueElement(name, representative.value));
            if(summarizedValue) {
              variant.classList.add("has-detail");
              variant.tabIndex = 0;
              variant.title += " · open " + name + " in a detail viewport";
              const openDetail = () => showCellDetail(representative.slot, name, representative.value);
              variant.addEventListener("click", event => {
                if(!event.target.closest("a,button")) openDetail();
              });
              variant.addEventListener("keydown", event => {
                if("Enter" === event.key || " " === event.key) {
                  event.preventDefault();
                  openDetail();
                }
              });
            }
            searchValues.push(state, kind, valueText(representative.value));
          }
          valuesCell.append(variant);
        });

        row.dataset.state = ["removed", "added", "different", "missing"].find(state => rowStates.includes(state)) || "equal";
        row.dataset.search = searchValues.join(" ").toLocaleLowerCase();
        row.append(nameCell, valuesCell);
        sectionByGroup.get(group.key).querySelector(".difference-grid").append(row);
        return row;
      }).filter(Boolean);
      renderedSections.forEach(section => {
        section.hidden = !section.querySelector(".difference-field");
      });
      const comparisonTitle = "Project comparison (" + differenceCount + " content differences)";
      const comparisonViewport = document.querySelector('[data-window-id="fields"]');
      if(comparisonViewport) {
        comparisonViewport.dataset.windowTitle = comparisonTitle;
        comparisonViewport.querySelector(".window-title").textContent = comparisonTitle;
        const comparisonButton = viewportButtons.querySelector('[data-taskbar-window="fields"]');
        comparisonButton.textContent = comparisonTitle;
        comparisonButton.title = comparisonTitle;
      }
      updateFilter();
    };

    search.addEventListener("input", updateFilter);
    boardScroll.append(board);
    content.append(toolbar, loaders, boardScroll);
    globalThis.palonoirComparison = { setProject, projectCatalog, projectSelects, itemSelects, folderInput };
    renderComparison();
    return content;
  };

  const makeRelationships = () => {
    const content = element("section", "relationship-list");
    relationships.forEach(([name, value]) => {
      const card = element("details", "relationship-card");
      const summary = element("summary");
      const hasData = Object.hasOwn(value, "data");
      const hasLinks = Object.hasOwn(value, "links");
      summary.append(element("strong", "", name), element("span", "", hasData && hasLinks ? "data + links" : hasData ? "data" : "links"));
      const json = element("pre", "", JSON.stringify(value, null, 2));
      card.append(summary, json);
      content.append(card);
    });
    if(!relationships.length) content.append(element("p", "model-empty", "No relationships"));
    return content;
  };

  const makeTypeOptions = () => {
    const content = element("section", "type-options");
    const current = item.attributes.type;
    const introduction = element("p", "type-options-intro", "Current value: ");
    introduction.append(element("code", "", current));
    const tableWrap = element("div", "field-table-wrap");
    const table = element("table", "field-table type-table");
    const head = element("thead");
    const header = element("tr");
    ["Type value", "Family", "Classifier", "Title/source marker"].forEach(label => header.append(element("th", "", label)));
    head.append(header);
    const body = element("tbody");
    typeOptions.forEach(option => {
      const row = element("tr", option.value === current ? "is-current" : "");
      row.append(
        element("td", "", option.value),
        element("td", "", option.family),
        element("td", "", option.classifiers.join(", ")),
        element("td", "", option.markers.join(", "))
      );
      body.append(row);
    });
    table.append(head, body);
    tableWrap.append(table);
    content.append(introduction, tableWrap);
    return content;
  };

  const makeGenerator = () => {
    const content = element("section", "generator-panel");
    const introduction = element("p", "generator-intro", "Generate reusable Palo Noir-shaped JSON variations from the known field model. Project base dates are jittered per item so older and newer ranges overlap.");
    const projectSection = element("section", "generator-section");
    const projectHeading = element("h2", "", "Projects");
    const projectRows = element("div", "generator-projects");
    const addProject = element("button", "generator-add-project", "Add project");
    addProject.type = "button";

    const addProjectRow = (name = "", prefix = "", baseDate = "2026-12-01") => {
      const row = element("div", "generator-project");
      const nameInput = element("input");
      const prefixInput = element("input");
      const dateInput = element("input");
      const remove = element("button", "generator-remove", "×");
      nameInput.value = name;
      nameInput.placeholder = "Project name";
      nameInput.setAttribute("aria-label", "Project name");
      prefixInput.value = prefix;
      prefixInput.placeholder = "Work-item prefix";
      prefixInput.setAttribute("aria-label", "Work-item prefix");
      dateInput.type = "date";
      dateInput.value = baseDate;
      dateInput.setAttribute("aria-label", "Base update date");
      remove.type = "button";
      remove.title = "Remove project";
      remove.setAttribute("aria-label", remove.title);
      remove.addEventListener("click", () => row.remove());
      row.append(nameInput, prefixInput, dateInput, remove);
      projectRows.append(row);
    };

    [
      ["Project_A", "ITEM_A", "2026-12-01"],
      ["Project_B", "ITEM_B", "2026-12-06"],
      ["Project_C", "ITEM_C", "2026-12-04"]
    ].forEach(project => addProjectRow(...project));
    addProject.addEventListener("click", () => addProjectRow());
    projectSection.append(projectHeading, projectRows, addProject);

    const settings = element("section", "generator-section generator-settings");
    const typeLabel = element("label", "generator-control");
    const typeSelect = element("select");
    typeSelect.multiple = true;
    typeSelect.size = typeOptions.length;
    typeOptions.forEach((option, index) => {
      const choice = element("option", "", option.value);
      choice.value = option.value;
      choice.selected = index < 3;
      typeSelect.append(choice);
    });
    typeLabel.append(element("strong", "", "Item types"), typeSelect);

    const countLabel = element("label", "generator-control");
    const countInput = element("input");
    countInput.type = "number";
    countInput.min = "1";
    countInput.max = "20";
    countInput.value = "3";
    countLabel.append(element("strong", "", "Items per project"), countInput);

    const variationLabel = element("label", "generator-control");
    const variationInput = element("input");
    const variationOutput = element("output", "generator-variation", "45%");
    variationInput.type = "range";
    variationInput.min = "0";
    variationInput.max = "100";
    variationInput.value = "45";
    variationInput.addEventListener("input", () => variationOutput.textContent = variationInput.value + "%");
    variationLabel.append(element("strong", "", "Variation / deformation"), variationInput, variationOutput);

    const seedLabel = element("label", "generator-control generator-seed");
    const seedInput = element("textarea");
    seedInput.rows = 4;
    seedInput.value = "The generic example record describes a reusable comparison value.";
    seedLabel.append(element("strong", "", "Example text seed"), seedInput);
    settings.append(typeLabel, countLabel, variationLabel, seedLabel);

    const actions = element("div", "generator-actions");
    const generate = element("button", "generator-generate", "Generate variations");
    const status = element("output", "generator-status", "Ready");
    generate.type = "button";
    actions.append(generate, status);
    const results = element("div", "generator-results");

    const downloadDocument = document => {
      const id = document.item.data.attributes.id;
      const url = URL.createObjectURL(new Blob([JSON.stringify(document, null, 2)], { type: "application/json" }));
      const anchor = element("a");
      anchor.href = url;
      anchor.download = id + ".json";
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 0);
    };

    generate.addEventListener("click", () => {
      const projects = [...projectRows.querySelectorAll(".generator-project")].map(row => ({
        name: row.children[0].value.trim(),
        prefix: row.children[1].value.trim(),
        baseDate: row.children[2].value
      })).filter(project => project.name && project.prefix && project.baseDate);
      const types = [...typeSelect.selectedOptions].map(option => option.value);
      if(!projects.length || !types.length) {
        status.textContent = "Add at least one complete project and select one item type.";
        return;
      }
      const generated = globalThis.palonoirItemGenerator.generate({
        template: model,
        projects,
        types,
        itemsPerProject: Number(countInput.value),
        variation: Number(variationInput.value),
        seedText: seedInput.value.trim() || "Generated Palo Noir work item."
      });
      results.replaceChildren();
      generated.forEach(entry => {
        const generatedItem = entry.document.item.data;
        const card = element("article", "generator-result");
        card.dataset.projectIndex = String(entry.projectIndex);
        const heading = element("h3", "", generatedItem.attributes.id + " · " + generatedItem.attributes.type);
        const metadata = element("p", "", generatedItem.relationships.project.data.id + " · updated " + generatedItem.attributes.updated);
        const buttons = element("div", "generator-result-actions");
        projectSlots.forEach((slot, slotIndex) => {
          const load = element("button", "", "Load → " + (slotIndex + 1));
          load.type = "button";
          load.dataset.loadSlot = String(slotIndex);
          load.title = "Load into " + slot.label;
          load.addEventListener("click", () => globalThis.palonoirComparison.setProject(slotIndex, entry.document, generatedItem.attributes.id));
          buttons.append(load);
        });
        const download = element("button", "", "Download JSON");
        download.type = "button";
        download.addEventListener("click", () => downloadDocument(entry.document));
        buttons.append(download);
        card.append(heading, metadata, buttons);
        results.append(card);
      });
      globalThis.palonoirGeneratedItems = generated;
      status.textContent = generated.length + " items generated across " + projects.length + " projects";
    });

    content.append(introduction, projectSection, settings, actions, results);
    return content;
  };

  const makeJSON = () => element("pre", "json-view", JSON.stringify(model, null, 2));

  const taskbar = element("nav", "desktop-taskbar");
  taskbar.setAttribute("aria-label", "Viewport bar");
  const launchers = element("div", "taskbar-launchers");
  const viewportButtons = element("div", "taskbar-windows");
  const identity = element("div", "taskbar-identity");
  identity.append(
    element("span", "name", "Palo Noir"),
    " · ",
    link("example JSONs", "./examples/")
  );
  launchers.append(viewportButtons);
  taskbar.append(launchers, identity);

  const desktop = main;
  const viewportNodes = new Map();
  let viewportZ = 20;
  let attachViewport;
  let attachTaskbar;

  const updateViewportBar = () => {
    document.querySelectorAll("[data-taskbar-window]").forEach(button => {
      const viewport = viewportNodes.get(button.dataset.taskbarWindow);
      button.classList.toggle("is-active", viewport?.classList.contains("is-active"));
      button.classList.toggle("is-minimized", viewport?.classList.contains("is-minimized"));
      button.classList.toggle("is-closed", viewport?.classList.contains("is-closed"));
    });
  };

  const activateViewport = viewport => {
    if(!viewport || viewport.classList.contains("is-closed")) return;
    document.querySelectorAll(".sgui-window.is-active").forEach(node => node.classList.remove("is-active"));
    viewport.classList.add("is-active");
    viewport.style.zIndex = String(++viewportZ);
    updateViewportBar();
  };

  const setViewportMaximized = (viewport, maximized) => {
    viewport.classList.remove("is-minimized", "is-closed");
    viewport.classList.toggle("is-maximized", maximized);
    if(!maximized)
      ["left", "top", "right", "bottom", "width", "height"].forEach(property => viewport.style.removeProperty(property));
    const button = viewport.querySelector('[data-window-command="maximize"]');
    button.textContent = maximized ? "❐" : "□";
    button.title = (maximized ? "Restore " : "Maximize ") + viewport.dataset.windowTitle;
    button.setAttribute("aria-label", button.title);
    activateViewport(viewport);
  };

  attachViewport = viewport => {
    const titlebar = viewport.querySelector(".window-titlebar");

    viewport.addEventListener("pointerdown", event => {
      activateViewport(viewport);
      if(0 === event.button) document.body.classList.add("viewport-pointer-down");
    });

    titlebar.addEventListener("dblclick", event => {
      if(event.target.closest("button")) return;
      setViewportMaximized(viewport, !viewport.classList.contains("is-maximized"));
    });

    titlebar.addEventListener("pointerdown", event => {
      if(0 !== event.button || event.target.closest("button") || viewport.classList.contains("is-maximized")) return;
      activateViewport(viewport);
      const desktopBounds = desktop.getBoundingClientRect();
      const viewportBounds = viewport.getBoundingClientRect();
      const start = {
        pointerX: event.clientX,
        pointerY: event.clientY,
        left: viewportBounds.left - desktopBounds.left,
        top: viewportBounds.top - desktopBounds.top
      };

      viewport.style.width = Math.round(viewportBounds.width) + "px";
      viewport.style.height = Math.round(viewportBounds.height) + "px";
      viewport.style.right = "auto";
      viewport.style.bottom = "auto";
      titlebar.setPointerCapture(event.pointerId);
      const move = moveEvent => {
        const minimumVisible = Math.min(140, viewportBounds.width);
        const left = Math.max(-viewportBounds.width + minimumVisible, Math.min(desktop.clientWidth - minimumVisible, start.left + moveEvent.clientX - start.pointerX));
        const top = Math.max(0, Math.min(desktop.clientHeight - titlebar.offsetHeight, start.top + moveEvent.clientY - start.pointerY));
        viewport.style.left = Math.round(left) + "px";
        viewport.style.top = Math.round(top) + "px";
      };
      const finish = finishEvent => {
        titlebar.removeEventListener("pointermove", move);
        titlebar.removeEventListener("pointerup", finish);
        titlebar.removeEventListener("pointercancel", finish);
        if(titlebar.hasPointerCapture(finishEvent.pointerId)) titlebar.releasePointerCapture(finishEvent.pointerId);
      };
      titlebar.addEventListener("pointermove", move);
      titlebar.addEventListener("pointerup", finish);
      titlebar.addEventListener("pointercancel", finish);
      event.preventDefault();
    });

    viewport.querySelectorAll("[data-window-command]").forEach(button => {
      button.addEventListener("click", () => {
        const command = button.dataset.windowCommand;
        if("maximize" === command) {
          setViewportMaximized(viewport, !viewport.classList.contains("is-maximized"));
          return;
        }
        if("minimize" === command) {
          viewport.classList.remove("is-maximized");
          viewport.classList.toggle("is-minimized");
          activateViewport(viewport);
          updateViewportBar();
          return;
        }
        viewport.classList.add("is-closed");
        viewport.classList.remove("is-active", "is-minimized", "is-maximized");
        updateViewportBar();
      });
    });
  };

  attachTaskbar = button => {
    button.addEventListener("click", () => {
      const viewport = viewportNodes.get(button.dataset.taskbarWindow);
      if(viewport.classList.contains("is-closed") || viewport.classList.contains("is-minimized")) {
        viewport.classList.remove("is-closed", "is-minimized");
        activateViewport(viewport);
        return;
      }
      if(viewport.classList.contains("is-active")) {
        viewport.classList.add("is-minimized");
        viewport.classList.remove("is-maximized", "is-active");
        updateViewportBar();
        return;
      }
      activateViewport(viewport);
    });
  };

  const addViewport = (id, title, content, initiallyClosed = false) => {
    const viewport = element("section", "sgui-window");
    const titlebar = element("header", "window-titlebar");
    const tools = element("span", "window-tools");
    const client = element("div", "window-client");
    viewport.dataset.windowId = id;
    viewport.dataset.windowTitle = title;
    viewport.setAttribute("aria-label", title + " viewport");
    viewport.classList.toggle("is-closed", initiallyClosed);
    titlebar.append(element("span", "window-title", title), tools);
    [["minimize", "—", "Minimize"], ["maximize", "□", "Maximize"], ["close", "×", "Close"]].forEach(([command, glyph, label]) => {
      const button = element("button", "window-control" + ("close" === command ? " window-close" : ""), glyph);
      button.type = "button";
      button.dataset.windowCommand = command;
      button.title = label + " " + title;
      button.setAttribute("aria-label", button.title);
      tools.append(button);
    });
    client.append(content);
    viewport.append(titlebar, client);
    main.append(viewport);

    const button = element("button", "taskbar-window", title);
    button.type = "button";
    button.title = title;
    button.dataset.taskbarWindow = id;
    viewportButtons.append(button);

    viewportNodes.set(id, viewport);
    attachViewport(viewport);
    attachTaskbar(button);
    return viewport;
  };

  addViewport("overview", "Work item", makeOverview());
  addViewport("relationships", "Relationships (" + relationships.length + ")", makeRelationships(), innerWidth <= 760);
  const comparisonViewport = addViewport("fields", "Project comparison", makeFields());
  renderComparison();
  if(innerWidth > 760)
    setViewportMaximized(comparisonViewport, true);
  addViewport("types", "Type options (" + typeOptions.length + ")", makeTypeOptions(), true);
  addViewport("json", "Raw JSON", makeJSON(), true);
  addViewport("generator", "JSON generator", makeGenerator(), true);
  detailContent.append(element("p", "model-empty", "Select any populated comparison cell to inspect it here."));
  detailViewport = addViewport("detail", "Cell details", detailContent, true);

  document.body.append(taskbar);
  ["pointerup", "pointercancel", "blur"].forEach(type => window.addEventListener(type, () => document.body.classList.remove("viewport-pointer-down"), true));
  window.addEventListener("pointermove", event => {
    if(!event.buttons) document.body.classList.remove("viewport-pointer-down");
  });

  activateViewport(viewportNodes.get("fields"));
  updateViewportBar();
})();
