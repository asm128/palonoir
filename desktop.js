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
  const generatedProjects = Array.isArray(globalThis.palonoirGeneratedProjects)
    ? globalThis.palonoirGeneratedProjects.filter(project => project?.items?.length)
    : [];
  let projectCatalog = generatedProjects.length ? generatedProjects : bundledProjects;
  const entryDocument = entry => entry?.document || entry;
  const projectColors = ["#78edac", "#4aa3ff", "#c58cff", "#ffd447", "#ff6961", "#29d4c7"];
  const projectColor = index => projectColors[index % projectColors.length];
  let renderComparison;

  main.classList.add("sgui-workspace");
  const updateSubtitle = () => {
    subtitle.textContent = projectCatalog.length + " projects · "
      + projectCatalog.reduce((total, project) => total + project.items.length, 0) + " work items";
  };
  updateSubtitle();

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

  const makeStructuredValue = value => {
    if(Array.isArray(value)) {
      const list = element("div", "structured-list");
      value.forEach(item => list.append(makeStructuredValue(item)));
      return list;
    }
    if(value && "object" === typeof value) return makeStructuredItem(value);
    return makeScalarValue(value);
  };

  const makeStructuredItem = (value, className = "") => {
    const item = element("div", "structured-item" + (className ? " " + className : ""));
    Object.entries(value).forEach(([key, itemValue]) => {
      const row = element("div", "structured-row");
      row.append(element("span", "structured-key", key), makeStructuredValue(itemValue));
      item.append(row);
    });
    return item;
  };

  const makeDocumentTables = value => {
    const source = new DOMParser().parseFromString(String(value), "text/html");
    const sourceTables = Array.from(source.querySelectorAll("table"));
    if(!sourceTables.length) return null;

    const documentTables = element("div", "document-tables");
    sourceTables.forEach(sourceTable => {
      const scroller = element("div", "document-table-scroll");
      const table = element("table", "document-table");
      const captionText = sourceTable.caption?.textContent.replace(/\s+/g, " ").trim();
      if(captionText) table.append(element("caption", "", captionText));

      const body = element("tbody");
      Array.from(sourceTable.rows).forEach(sourceRow => {
        const row = element("tr");
        Array.from(sourceRow.cells).forEach(sourceCell => {
          const tagName = "TH" === sourceCell.tagName ? "th" : "td";
          const text = sourceCell.textContent.replace(/\s+/g, " ").trim();
          const cell = element(tagName, "", text);
          if(sourceCell.colSpan > 1) cell.colSpan = sourceCell.colSpan;
          if(sourceCell.rowSpan > 1) cell.rowSpan = sourceCell.rowSpan;
          if("th" === tagName && sourceCell.scope) cell.scope = sourceCell.scope;
          row.append(cell);
        });
        if(row.children.length) body.append(row);
      });
      if(!body.children.length) return;
      table.append(body);
      scroller.append(table);
      documentTables.append(scroller);
    });
    return documentTables.children.length ? documentTables : null;
  };

  const makeHTMLValue = value => {
    const documentTables = makeDocumentTables(value);
    if(documentTables) return documentTables;
    const source = new DOMParser().parseFromString(String(value), "text/html");
    return element("p", "field-value html-text-value", source.body.textContent.replace(/\s+/g, " ").trim());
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
    const content = element("section", "field-explorer catalog-filter-explorer");
    const toolbar = element("div", "field-toolbar catalog-filter-toolbar");
    const fieldSearch = element("input");
    const count = element("output", "field-count");
    const folderAction = element("label", "project-folder-action", "Open project folder");
    const folderInput = element("input", "project-folder-input");
    const boardScroll = element("div", "comparison-board-scroll");
    const board = element("div", "comparison-board match-board");
    const relationshipRoles = ["refines", "verifies", "implements", "derived_from", "contains", "corrects"];
    let catalogItems = [];
    let indexPages = new Map();
    let catalogByPath = new Map();
    let indexLoadGeneration = 0;
    let indexReady = false;
    let matches = [];
    let matchGroups = [];
    let activeField = "";
    let currentIndex = -1;
    let currentPinned = false;
    let matchStage = null;

    fieldSearch.type = "search";
    fieldSearch.placeholder = "Search all work-item content";
    fieldSearch.autocomplete = "off";
    fieldSearch.setAttribute("aria-label", fieldSearch.placeholder);
    fieldSearch.autofocus = true;
    folderInput.type = "file";
    folderInput.multiple = true;
    folderInput.id = "project-folder-input";
    folderInput.setAttribute("webkitdirectory", "");
    folderInput.setAttribute("directory", "");
    folderInput.setAttribute("aria-label", "Open folder containing Palo Noir project folders");
    folderAction.htmlFor = folderInput.id;
    toolbar.append(fieldSearch, count, folderAction, folderInput);
    boardScroll.append(board);
    content.append(toolbar, boardScroll);

    const fieldLabel = name => name
      .replace(/^relationshipRole\./, "")
      .replace(/^fld_/, "")
      .replace(/_/g, " ")
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .replace(/\burl\b/ig, "URL")
      .replace(/^./, letter => letter.toUpperCase());

    const ignored = new Set(["the", "and", "it", "to", "an", "by", "was", "is", "in", "as", "for", "of", "up", "a", "un", "con", "del", "por", "que", "es", "en", "de", "la", "el", "para", "los", "las"]);
    const clean = value => String(value ?? "")
      .toLocaleLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replaceAll("º", "o")
      .replaceAll("ª", "a");
    const resolve = (names, postings, words) => {
      const hits = new Set();
      (names || []).forEach((name, wordIndex) => {
        if(words.some(word => name.includes(word)))
          (postings[wordIndex] || []).forEach(fieldIndex => hits.add(fieldIndex));
      });
      return hits;
    };

    const joinedPath = (left, right) => [left, right].filter(Boolean).join("/");
    const normalizedPath = value => String(value || "").replace(/\\/g, "/").replace(/^\/+|\/+$/g, "").toLocaleLowerCase();
    const indexPageFolders = page => new Set([page?.name, page?.content]
      .flatMap(index => Array.isArray(index?.folders) ? index.folders : [])
      .filter(Boolean));

    const readIndexFrame = source => new Promise((resolvePage, rejectPage) => {
      const frame = document.createElement("iframe");
      frame.hidden = true;
      document.body.append(frame);
      const finish = (error, page) => {
        clearTimeout(timeout);
        removeEventListener("message", receive);
        frame.remove();
        if(error) rejectPage(error);
        else resolvePage(page);
      };
      const receive = event => {
        const page = event.data;
        if(event.source !== frame.contentWindow
          || "llc-drive-index-page" !== page?.type
          || 6 !== page?.schema_version
          || "llc_index" !== page?.index_engine) return;
        finish(null, page);
      };
      const timeout = setTimeout(() => finish(new Error("LLC index page did not answer.")), 30000);
      addEventListener("message", receive);
      frame.addEventListener("error", () => finish(new Error("LLC index page could not be loaded.")), { once: true });
      if(source.html !== undefined) frame.srcdoc = source.html;
      else frame.src = source.url;
    });

    const loadIndexTree = async readPage => {
      const generation = ++indexLoadGeneration;
      const pages = new Map();
      const visit = async path => {
        const source = await readPage(path);
        if(!source) throw new Error("Missing " + joinedPath(path, "llc_index.html"));
        const page = await readIndexFrame(source);
        pages.set(path, page);
        await [...indexPageFolders(page)].reduce(
          (previous, folder) => previous.then(() => visit(joinedPath(path, folder))),
          Promise.resolve()
        );
      };
      indexReady = false;
      await visit("");
      if(generation !== indexLoadGeneration) return false;
      indexPages = pages;
      indexReady = true;
      return true;
    };

    const defaultIndexPage = path => Promise.resolve({
      url: new URL("./examples/" + joinedPath(path, "llc_index.html"), location.href).href
    });

    const indexedItemPaths = words => {
      const paths = new Set();
      indexPages.forEach((page, pagePath) => {
        const contentIndex = page?.content;
        if(!contentIndex) return;
        resolve(contentIndex.names, contentIndex.indices, words).forEach(itemIndex => {
          if(itemIndex >= contentIndex.files.length) return;
          const file = contentIndex.files[itemIndex];
          if(/\.json$/i.test(file)) paths.add(normalizedPath(joinedPath(pagePath, file)));
        });
      });
      return paths;
    };

    const linkedWorkItemFields = record => {
      const jsonDocument = record.document?.item || record.document || {};
      const included = Array.isArray(jsonDocument.included) ? jsonDocument.included : [];
      const relationship = record.item.relationships?.linkedWorkItems;
      const identifiers = Array.isArray(relationship?.data) ? relationship.data : relationship?.data ? [relationship.data] : [];
      const includedLinks = new Map(included
        .filter(resource => "linkedworkitems" === resource?.type)
        .map(resource => [resource.id, resource]));
      const targetWorkItems = new Map(included
        .filter(resource => "workitems" === resource?.type)
        .map(resource => [resource.id, resource]));
      const fields = new Map();
      identifiers.filter(identifier => "linkedworkitems" === identifier?.type).forEach(identifier => {
        const parts = String(identifier.id || "").split("/");
        if(5 !== parts.length || !relationshipRoles.includes(parts[2])) return;
        const role = parts[2];
        const targetId = parts.slice(3).join("/");
        const linkResource = includedLinks.get(identifier.id);
        const target = targetWorkItems.get(targetId);
        const linkedItem = { id: targetId };
        if(target?.attributes?.title) linkedItem.title = target.attributes.title;
        if(target?.attributes?.status) linkedItem.status = target.attributes.status;
        if(Object.hasOwn(linkResource?.attributes || {}, "suspect")) linkedItem.suspect = linkResource.attributes.suspect;
        const selfLink = linkResource?.links?.self || identifier.links?.self;
        if(selfLink) linkedItem.link = selfLink;
        const name = "relationshipRole." + role;
        const values = fields.get(name) || [];
        if(!values.some(value => comparisonSignature(value) === comparisonSignature(linkedItem))) values.push(linkedItem);
        fields.set(name, values);
      });
      return fields;
    };

    const comparisonFields = record => {
      const fields = new Map(Object.entries(record.item.attributes));
      linkedWorkItemFields(record).forEach((value, name) => fields.set(name, value));
      return fields;
    };

    const setComparisonTitle = title => {
      const comparisonViewport = document.querySelector('[data-window-id="fields"]');
      if(!comparisonViewport) return;
      comparisonViewport.dataset.windowTitle = title;
      comparisonViewport.querySelector(".window-title").textContent = title;
      const comparisonButton = viewportButtons.querySelector('[data-taskbar-window="fields"]');
      comparisonButton.textContent = title;
      comparisonButton.title = title;
    };

    const clearResults = (message, state = catalogItems.length + " work items ready") => {
      matches = [];
      matchGroups = [];
      activeField = "";
      currentIndex = -1;
      currentPinned = false;
      matchStage = null;
      board.replaceChildren();
      boardScroll.scrollTop = 0;
      if(message) board.append(element("p", "match-message", message));
      count.textContent = state;
      setComparisonTitle("Work-item search");
    };

    const refreshCatalog = () => {
      catalogItems = projectCatalog.flatMap((project, projectIndex) =>
        project.items.map((entry, itemIndex) => {
          const document = entryDocument(entry);
          const loadedItem = document?.item?.data;
          if(!loadedItem?.attributes || "object" !== typeof loadedItem.attributes) return null;
          return { project, projectIndex, entry, itemIndex, document, item: loadedItem };
        }).filter(Boolean)
      );
      catalogByPath = new Map(catalogItems.map(record => [
        normalizedPath(joinedPath(record.project.name, record.entry.file)),
        record
      ]));
      fieldSearch.value = "";
      runFilter();
      updateSubtitle();
    };

    const renderedFieldValue = (name, value) => {
      const rendered = makeValueElement(name, value);
      rendered.querySelector(":scope > .value-badge.is-rich")?.remove();
      return rendered;
    };

    const logicalSignature = (name, value) => {
      if(name.startsWith("relationshipRole.") && Array.isArray(value)) {
        const targets = value.map(target => ({
          title: target?.title || target?.id || "",
          suspect: Boolean(target?.suspect)
        })).sort((left, right) => left.title.localeCompare(right.title));
        return "relationship:" + JSON.stringify(targets);
      }
      return comparisonSignature(value);
    };

    const topologyText = record => [...record.fields.entries()]
      .filter(([name]) => name.startsWith("relationshipRole."))
      .flatMap(([name, values]) => values.map(value => fieldLabel(name) + " → " + (value.title || value.id)))
      .join(" · ");

    const differingFields = records => {
      const ignoredFields = new Set(["id", "type", "created", "updated"]);
      const names = [...new Set(records.flatMap(record => [...record.fields.keys()]))];
      return names.filter(name => {
        if(ignoredFields.has(name)) return false;
        const signatures = new Set(records.map(record => record.fields.has(name) ? logicalSignature(name, record.fields.get(name)) : "missing"));
        return signatures.size > 1;
      });
    };

    const distinctValues = (records, name) => {
      const values = new Map();
      records.forEach(record => {
        const present = record.fields.has(name);
        const value = present ? record.fields.get(name) : undefined;
        const signature = present ? logicalSignature(name, value) : "missing";
        const group = values.get(signature) || { present, value, records: [] };
        group.records.push(record);
        values.set(signature, group);
      });
      return [...values.values()];
    };

    const makeDifferenceField = (records, name) => {
      const details = element("details", "difference-field");
      const summary = element("summary", "difference-field-summary");
      const values = distinctValues(records, name);
      summary.append(
        element("strong", "", fieldLabel(name)),
        element("span", "", values.length + " distinct value" + (1 === values.length ? "" : "s"))
      );
      const valueGrid = element("div", "difference-values");
      values.forEach(group => {
        const card = element("article", "difference-value" + (group.present ? "" : " is-missing"));
        const owners = element("div", "difference-owners");
        group.records.forEach(record => {
          const owner = element("span", "difference-owner", record.project.name);
          owner.style.setProperty("--project-color", projectColor(record.projectIndex));
          owners.append(owner);
        });
        const value = element("div", "difference-value-content");
        value.append(group.present ? renderedFieldValue(name, group.value) : element("em", "", "Absent"));
        card.append(owners, value);
        valueGrid.append(card);
      });
      details.append(summary, valueGrid);
      return details;
    };

    const makeMatchGroup = group => {
      const records = group.records;
      const differences = differingFields(records);
      const details = element("details", "match-group");
      const summary = element("summary", "match-group-summary");
      const identity = element("span", "match-group-identity");
      const projects = element("span", "match-group-projects");
      identity.append(
        element("strong", "", group.title),
        element("span", "", group.type + " · " + differences.length + " content difference" + (1 === differences.length ? "" : "s"))
      );
      records.forEach(record => {
        const id = String(record.item.attributes.id || record.item.id || record.entry.file);
        const project = element("span", "match-group-project", record.project.name + " · " + id);
        project.style.setProperty("--project-color", projectColor(record.projectIndex));
        projects.append(project);
      });
      summary.append(identity, projects);

      const body = element("div", "match-group-body");
      const topology = topologyText(records[0]);
      if(topology) body.append(element("p", "match-group-topology", topology));
      if(differences.length) differences.forEach(name => body.append(makeDifferenceField(records, name)));
      else body.append(element("p", "match-message", "No content differences between these corresponding items."));
      details.append(summary, body);
      return details;
    };

    const renderGroups = () => {
      if(!matchStage) return;
      matchStage.replaceChildren(...matchGroups.map(makeMatchGroup));
    };

    const renderCurrent = () => {
      if(!matchStage || currentIndex < 0 || currentIndex >= matchGroups.length) return;
      const groups = [...matchStage.querySelectorAll(".match-group")];
      if(!groups.length) renderGroups();
      const target = matchStage.querySelectorAll(".match-group")[currentIndex];
      if(!target) return;
      target.open = true;
      currentPinned = true;
    };

    const runFilter = () => {
      const query = fieldSearch.value.trim();
      board.replaceChildren();
      boardScroll.scrollTop = 0;
      matchStage = null;
      currentIndex = -1;
      currentPinned = false;
      if(query && !indexReady) {
        clearResults("The generated LLC index is not ready.", catalogItems.length + " work items · index unavailable");
        return;
      }

      const rawWords = clean(query).split(/\s+/).filter(Boolean);
      const words = rawWords.filter(word => !ignored.has(word));
      if(!words.length) words.push(...rawWords);
      const sourceRecords = query
        ? [...indexedItemPaths(words)].map(path => catalogByPath.get(path)).filter(Boolean)
        : catalogItems;
      activeField = query;
      matches = sourceRecords.flatMap(record => {
        const fields = comparisonFields(record);
        const matchedFields = query
          ? [...fields.entries()]
            .filter(([name, value]) => {
              const text = clean(name + " " + fieldLabel(name) + " " + valueText(value));
              return words.every(word => text.includes(word));
            })
            .map(([name]) => name)
          : [];
        if(query && !matchedFields.length) return [];
        const primaryField = matchedFields[0]
          || (fields.has("title") ? "title" : fields.keys().next().value);
        return [{
          ...record,
          fields,
          matchedFields,
          primaryField
        }];
      }).sort((left, right) => left.project.name.localeCompare(right.project.name)
        || String(left.item.attributes.id || left.item.id || "").localeCompare(String(right.item.attributes.id || right.item.id || "")));

      if(!matches.length) {
        clearResults("No indexed work item contains that text.", "0 matches");
        return;
      }

      const structuralMatches = new Map();
      matches.filter(match => topologyText(match)).forEach(match => {
        const type = String(match.item.attributes.type || "work item");
        const key = clean(type + "\n" + topologyText(match));
        const records = structuralMatches.get(key) || [];
        records.push(match);
        structuralMatches.set(key, records);
      });
      const groupedMatches = new Map();
      matches.forEach(match => {
        const title = String(match.item.attributes.title || match.entry.file || match.item.attributes.id || "Unnamed item");
        const type = String(match.item.attributes.type || "work item");
        const structure = clean(type + "\n" + topologyText(match));
        const structuralPeers = structuralMatches.get(structure) || [];
        const hasOnePerProject = structuralPeers.length > 1
          && structuralPeers.length === new Set(structuralPeers.map(record => record.projectIndex)).size;
        const key = hasOnePerProject ? "graph\n" + structure : "title\n" + clean(type + "\n" + title);
        const group = groupedMatches.get(key) || { title, type, records: [] };
        group.records.push(match);
        groupedMatches.set(key, group);
      });
      matchGroups = [...groupedMatches.values()].sort((left, right) => left.title.localeCompare(right.title));

      const projectCount = new Set(matches.map(match => match.projectIndex)).size;
      const inspector = element("details", "match-inspector");
      const inspectorSummary = element("summary", "match-inspector-summary");
      const summaryIdentity = element("span", "match-summary-identity");
      const summaryHint = element("span", "match-summary-hint", "Open a corresponding title to compare");
      summaryIdentity.append(
        element("strong", "", matchGroups.length + " corresponding title" + (1 === matchGroups.length ? "" : "s")),
        element("span", "", matches.length + " work items" + (query ? " · \u201c" + query + "\u201d" : "") + " · " + projectCount + " projects")
      );
      inspectorSummary.append(summaryIdentity, summaryHint);
      matchStage = element("div", "match-stage");
      inspector.append(inspectorSummary, matchStage);
      inspector.addEventListener("toggle", () => {
        if(inspector.open) {
          if(currentIndex < 0) currentIndex = 0;
          if(!matchStage.children.length) renderGroups();
          if(currentPinned) renderCurrent();
        }
        else {
          currentIndex = -1;
          currentPinned = false;
          matchStage.replaceChildren();
        }
      });
      inspector.open = true;
      renderGroups();
      board.append(inspector);
      count.textContent = matchGroups.length + " titles · " + matches.length + " items";
      setComparisonTitle((query || "All work items") + " · " + matchGroups.length + " corresponding titles");
    };

    fieldSearch.addEventListener("input", runFilter);

    folderInput.addEventListener("change", event => {
      folderAction.classList.remove("is-error");
      folderAction.textContent = "Reading folder…";
      const selectedFiles = [...event.target.files];
      const files = selectedFiles.filter(file => /\.json$/i.test(file.name));
      const indexFiles = new Map(selectedFiles
        .filter(file => /^llc_index\.html$/i.test(file.name))
        .map(file => {
          const parts = (file.webkitRelativePath || file.name).split(/[\\/]/).filter(Boolean);
          return [normalizedPath(parts.slice(1).join("/")), file];
        }));
      const indexPromise = loadIndexTree(async path => {
        const file = indexFiles.get(normalizedPath(joinedPath(path, "llc_index.html")));
        return file ? { html: await file.text() } : null;
      });
      const documentsPromise = files.reduce((previous, file) => previous.then(async entries => {
        const relativePath = file.webkitRelativePath || file.name;
        const pathParts = relativePath.split(/[\\/]/).filter(Boolean);
        if(pathParts.length < 3) return entries;
        entries.push({
          projectName: pathParts[pathParts.length - 2],
          file: pathParts[pathParts.length - 1],
          document: JSON.parse(await file.text())
        });
        return entries;
      }), Promise.resolve([]));
      globalThis.palonoirFolderLoadPromise = Promise.all([documentsPromise, indexPromise]).then(([entries]) => {
        const documents = entries.filter(Boolean);
        const grouped = documents.reduce((projects, entry) => {
          const items = projects.get(entry.projectName) || [];
          items.push({ file: entry.file, document: entry.document });
          projects.set(entry.projectName, items);
          return projects;
        }, new Map());
        projectCatalog = [...grouped.entries()].map(([name, items]) => {
          items.sort((left, right) => left.file.localeCompare(right.file));
          const firstItem = entryDocument(items[0])?.item?.data;
          const itemId = String(firstItem?.attributes?.id || firstItem?.id || "");
          return { name, prefix: itemId.replace(/-\d+$/, "") || name, items };
        }).sort((left, right) => left.name.localeCompare(right.name));
        refreshCatalog();
        folderAction.textContent = projectCatalog.length + " projects · " + catalogItems.length + " work items";
        folderAction.title = "Open another project root";
        return { projects: projectCatalog.length, items: catalogItems.length };
      }).catch(error => {
        folderAction.textContent = "Folder load failed";
        folderAction.title = error.message;
        folderAction.classList.add("is-error");
        throw error;
      });
    });

    refreshCatalog();
    globalThis.palonoirIndexLoadPromise = loadIndexTree(defaultIndexPage).then(loaded => {
      if(loaded) runFilter();
      globalThis.palonoirIndexError = "";
      return { pages: indexPages.size, items: catalogItems.length };
    }).catch(error => {
      indexReady = false;
      globalThis.palonoirIndexError = error.message;
      clearResults("Generate the recursive LLC content index for this project folder.", catalogItems.length + " work items · index unavailable");
      return { pages: 0, items: catalogItems.length, error: error.message };
    });
    renderComparison = runFilter;
    globalThis.palonoirComparison = {
      get projectCatalog() { return projectCatalog; },
      get catalogItems() { return catalogItems; },
      get matches() { return matches; },
      get matchGroups() { return matchGroups; },
      get activeField() { return activeField; },
      get currentIndex() { return currentIndex; },
      get indexReady() { return indexReady; },
      get indexPages() { return indexPages; },
      folderInput,
      refreshCatalog,
      setFilter(field) {
        fieldSearch.value = field;
        runFilter();
      },
      openMatches() {
        const inspector = board.querySelector(".match-inspector");
        if(!inspector) return false;
        inspector.open = true;
        if(currentIndex < 0) currentIndex = 0;
        renderCurrent();
        return true;
      },
      next() {
        if(currentIndex >= 0 && currentIndex < matchGroups.length - 1) {
          ++currentIndex;
          renderCurrent();
          return true;
        }
        return false;
      },
      previous() {
        if(currentIndex > 0) {
          --currentIndex;
          renderCurrent();
          return true;
        }
        return false;
      }
    };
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
    const introduction = element("p", "generator-intro", "Generate corresponding project graphs. Every project receives the same function-based API, requirement, implementation and verification titles with project-specific IDs and controlled content divergence.");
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
      choice.selected = true;
      typeSelect.append(choice);
    });
    typeLabel.append(element("strong", "", "Item types"), typeSelect);

    const countLabel = element("label", "generator-control");
    const countInput = element("input");
    countInput.type = "number";
    countInput.min = "1";
    countInput.max = "4";
    countInput.value = "1";
    countLabel.append(element("strong", "", "Function chains per project"), countInput);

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
    seedInput.value = "readSignalSample";
    seedLabel.append(element("strong", "", "Function name"), seedInput);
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
        chainsPerProject: Number(countInput.value),
        variation: Number(variationInput.value),
        seedText: seedInput.value.trim() || "readSignalSample"
      });
      results.replaceChildren();
      generated.forEach(entry => {
        const generatedItem = entry.document.item.data;
        const card = element("article", "generator-result");
        card.dataset.projectIndex = String(entry.projectIndex);
        const heading = element("h3", "", generatedItem.attributes.title);
        const metadata = element("p", "", generatedItem.attributes.id + " · " + generatedItem.attributes.type + " · " + generatedItem.relationships.project.data.id);
        const buttons = element("div", "generator-result-actions");
        const download = element("button", "", "Download JSON");
        download.type = "button";
        download.addEventListener("click", () => downloadDocument(entry.document));
        buttons.append(download);
        card.append(heading, metadata, buttons);
        results.append(card);
      });
      globalThis.palonoirGeneratedItems = generated;
      status.textContent = generated.length + " linked items generated across " + projects.length + " corresponding project graphs";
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

  addViewport("overview", "Work item", makeOverview(), true);
  addViewport("relationships", "Relationships (" + relationships.length + ")", makeRelationships(), true);
  addViewport("fields", "Work-item field filter", makeFields());
  renderComparison();
  addViewport("types", "Type options (" + typeOptions.length + ")", makeTypeOptions(), true);
  addViewport("json", "Raw JSON", makeJSON(), true);
  addViewport("generator", "JSON generator", makeGenerator(), true);
  document.body.append(taskbar);
  ["pointerup", "pointercancel", "blur"].forEach(type => window.addEventListener(type, () => document.body.classList.remove("viewport-pointer-down"), true));
  window.addEventListener("pointermove", event => {
    if(!event.buttons) document.body.classList.remove("viewport-pointer-down");
  });

  activateViewport(viewportNodes.get("fields"));
  updateViewportBar();
})();
