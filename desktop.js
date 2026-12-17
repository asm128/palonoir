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
  const themePicker = document.getElementById("theme-base-picker");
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
  const projectColors = ["var(--project-1)", "var(--project-2)", "var(--project-3)", "var(--project-4)", "var(--project-5)", "var(--project-6)"];
  const projectColor = index => projectColors[index % projectColors.length];
  let renderComparison;

  main.classList.add("sgui-workspace");
  themePicker.value = getComputedStyle(document.documentElement).getPropertyValue("--theme-base").trim();
  themePicker.addEventListener("input", () => document.documentElement.style.setProperty("--theme-base", themePicker.value));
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
      const date = new Date(text);
      const readable = Number.isNaN(date.getTime()) ? text
        : new Intl.DateTimeFormat(undefined, { year: "numeric", month: "short", day: "2-digit" }).format(date)
          + " · " + new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", hour12: false }).format(date);
      const time = element("time", "field-value is-date", readable);
      time.dateTime = text;
      time.title = text;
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
    let contentIndex = { names: [], indices: [] };
    let matches = [];
    let matchGroups = [];
    let activeField = "";
    let currentIndex = -1;
    let currentPinned = false;
    let matchStage = null;
    let renderedMatchSignature = "";
    let comparisonSerial = 0;
    let itemSerial = 0;
    const comparisonViewports = new Map();
    const itemViewports = new Map();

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
    const titleCountText = value => value + " title" + (1 === value ? "" : "s");
    const projectCountText = value => value + " project" + (1 === value ? "" : "s");

    const ignored = new Set(["the", "and", "it", "to", "an", "by", "was", "is", "in", "as", "for", "of", "up", "a", "un", "con", "del", "por", "que", "es", "en", "de", "la", "el", "para", "los", "las"]);
    const clean = value => String(value ?? "")
      .toLocaleLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replaceAll("º", "o")
      .replaceAll("ª", "a");
    const resolve = (names, postings, words) => {
      const wordHits = words.map(() => new Set());
      (names || []).forEach((name, wordIndex) => {
        words.forEach((word, inputIndex) => {
          if(name.includes(word))
            (postings[wordIndex] || []).forEach(itemIndex => wordHits[inputIndex].add(itemIndex));
        });
      });
      return wordHits.reduce((hits, matches) => new Set([...hits].filter(itemIndex => matches.has(itemIndex))));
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
        const linkedItem = { id: parts[4] };
        if(target?.attributes?.title) linkedItem.title = target.attributes.title;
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

    const setViewportTitle = (id, title) => {
      const viewport = document.querySelector('[data-window-id="' + id + '"]');
      if(!viewport) return;
      viewport.dataset.windowTitle = title;
      viewport.querySelector(".window-title").textContent = title;
      const button = viewportButtons.querySelector('[data-taskbar-window="' + id + '"]');
      if(button) {
        button.textContent = title;
        button.title = title;
      }
    };

    const setSearchTitle = title => setViewportTitle("fields", title);

    const clearResults = (message, state = catalogItems.length + " work items ready") => {
      matches = [];
      matchGroups = [];
      activeField = "";
      currentIndex = -1;
      currentPinned = false;
      matchStage = null;
      renderedMatchSignature = "";
      board.replaceChildren();
      boardScroll.scrollTop = 0;
      if(message) board.append(element("p", "match-message", message));
      count.textContent = state;
      setSearchTitle("Work-item search");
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
      const postings = new Map();
      const structuralMatches = new Map();
      catalogItems.forEach((record, recordIndex) => {
        record.catalogIndex = recordIndex;
        record.title = String(record.item.attributes.title || record.entry.file || record.item.attributes.id || "Unnamed item");
        record.type = String(record.item.attributes.type || "work item");
        record.topology = topologyText(linkedWorkItemFields(record));
        record.structure = record.topology ? clean(record.type + "\n" + record.topology) : "";
        if(record.structure) {
          const records = structuralMatches.get(record.structure) || [];
          records.push(record);
          structuralMatches.set(record.structure, records);
        }
        const fieldNames = Object.keys(record.item.attributes).map(fieldLabel).join(" ");
        const searchable = clean(fieldNames + " " + JSON.stringify(record.document));
        const words = new Set((searchable.match(/[\p{L}\p{N}_]+/gu) || []).filter(word => !ignored.has(word)));
        words.forEach(word => {
          const indices = postings.get(word) || [];
          indices.push(recordIndex);
          postings.set(word, indices);
        });
      });
      catalogItems.forEach(record => {
        const structuralPeers = structuralMatches.get(record.structure) || [];
        const hasOnePerProject = structuralPeers.length > 1
          && structuralPeers.length === new Set(structuralPeers.map(peer => peer.projectIndex)).size;
        record.groupKey = hasOnePerProject
          ? "graph\n" + record.structure
          : "title\n" + clean(record.type + "\n" + record.title);
      });
      contentIndex = { names: [...postings.keys()], indices: [...postings.values()] };
      renderedMatchSignature = "";
      fieldSearch.value = "";
      runFilter();
      updateSubtitle();
    };

    const renderedFieldValue = (name, value) => {
      if(name.startsWith("relationshipRole.") && Array.isArray(value)) {
        const rendered = element("div", "structured-list");
        value.forEach(target => {
          const label = [target?.id, target?.title].filter(Boolean).join(" - ");
          const item = element("div", "structured-item");
          if(target?.link) {
            const anchor = link(label, target.link, "value-link relationship-target");
            anchor.target = "_blank";
            anchor.rel = "noopener";
            item.append(anchor);
          }
          else item.append(makeScalarValue(label));
          rendered.append(item);
        });
        return rendered;
      }
      const rendered = makeValueElement(name, value);
      rendered.querySelector(":scope > .value-badge.is-rich")?.remove();
      return rendered;
    };

    const logicalSignature = (name, value) => {
      if(name.startsWith("relationshipRole.") && Array.isArray(value)) {
        const targets = value.map(target => target?.title || "").sort();
        return "relationship:" + JSON.stringify(targets);
      }
      return comparisonSignature(value);
    };

    const topologyText = fields => [...fields.entries()]
      .filter(([name]) => name.startsWith("relationshipRole."))
      .flatMap(([name, values]) => values.map(value => fieldLabel(name) + " → " + (value.title || value.id)))
      .join(" · ");

    const ignoredComparisonFields = new Set(["id", "type", "created", "updated"]);

    const comparisonFieldNames = records => [...new Set(records.flatMap(record => [...record.fields.keys()]))]
      .filter(name => !ignoredComparisonFields.has(name));

    const differingFields = records => comparisonFieldNames(records)
      .filter(name => {
        const signatures = new Set(records.map(record => record.fields.has(name) ? logicalSignature(name, record.fields.get(name)) : "missing"));
        return signatures.size > 1;
      });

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

    const highlightDifference = (rendered, start, end, color) => {
      if(start >= end) return;
      let offset = 0;
      [rendered, ...rendered.querySelectorAll("*")]
        .flatMap(node => [...node.childNodes])
        .filter(node => Node.TEXT_NODE === node.nodeType)
        .forEach(node => {
          const nodeStart = offset;
          const nodeEnd = nodeStart + node.data.length;
          offset = nodeEnd;
          const highlightStart = Math.max(start, nodeStart);
          const highlightEnd = Math.min(end, nodeEnd);
          if(highlightStart >= highlightEnd) return;
          const difference = node.splitText(highlightStart - nodeStart);
          difference.splitText(highlightEnd - highlightStart);
          const mark = element("mark", "text-difference", difference.data);
          mark.style.setProperty("--difference-color", color);
          difference.replaceWith(mark);
        });
    };

    const makeDifferenceField = (records, name) => {
      const details = element("details", "difference-field");
      if(name.startsWith("relationshipRole.")) details.classList.add("is-relationship");
      const summary = element("summary", "difference-field-summary");
      const values = distinctValues(records, name);
      details.style.setProperty("--difference-value-count", values.length);
      summary.append(
        element("strong", "", fieldLabel(name)),
        element("span", "", values.length + " value" + (1 === values.length ? "" : "s"))
      );
      const valueGrid = element("div", "difference-values");
      let valuesRendered = false;
      const renderValues = () => {
        if(valuesRendered) return;
        valuesRendered = true;
        const renderedValues = values.map(group => ({
          group,
          rendered: group.present ? renderedFieldValue(name, group.value) : element("em", "", "Absent")
        }));
        if(renderedValues.every(value => value.rendered.textContent.trim().length <= 24
          && !value.rendered.querySelector("table,.document-tables,.structured-list,.html-value-frame")))
          details.classList.add("is-compact-value");
        const textValues = renderedValues.filter(value => value.group.present).map(value => value.rendered.textContent);
        const shortestText = textValues.length ? Math.min(...textValues.map(value => value.length)) : 0;
        const firstDifference = textValues.length > 1
          ? Array.from({ length: shortestText }, (_, index) => index).find(index => textValues.some(value => value[index] !== textValues[0][index]))
          : undefined;
        const commonPrefix = undefined === firstDifference ? shortestText : firstDifference;
        const suffixLimit = textValues.length ? Math.min(...textValues.map(value => value.length - commonPrefix)) : 0;
        const firstReverseDifference = textValues.length > 1
          ? Array.from({ length: suffixLimit }, (_, index) => index + 1).find(distance => textValues.some(value => value[value.length - distance] !== textValues[0][textValues[0].length - distance]))
          : undefined;
        const commonSuffix = undefined === firstReverseDifference ? suffixLimit : firstReverseDifference - 1;
        renderedValues.forEach(({ group, rendered }) => {
          const card = element("article", "difference-value" + (group.present ? "" : " is-missing"));
          const value = element("div", "difference-value-content");
          const ownerColors = group.records.map(record => projectColor(record.projectIndex));
          card.style.setProperty("--value-owner-stripe", 1 === ownerColors.length ? ownerColors[0] : "linear-gradient(to bottom," + ownerColors.join(",") + ")");
          if(group.present && textValues.length > 1)
            highlightDifference(rendered, commonPrefix, rendered.textContent.length - commonSuffix, projectColor(group.records[0].projectIndex));
          if(rendered.querySelector(".document-table")) {
            card.classList.add("has-document-table");
            details.classList.add("has-document-table");
          }
          value.append(rendered);
          card.append(value);
          valueGrid.append(card);
        });
      };
      details.addEventListener("toggle", () => {
        if(details.open) renderValues();
      });
      details.append(summary, valueGrid);
      return details;
    };

    const makeItemDetail = (record, group) => {
      const content = element("section", "single-item-detail");
      const header = element("header", "single-item-header");
      const equivalence = element("nav", "single-item-equivalence");
      const fields = element("div", "single-item-fields");
      projectCatalog.forEach((projectEntry, projectIndex) => {
        if(projectIndex === record.projectIndex) return;
        const peer = group.records.find(candidate => candidate.projectIndex === projectIndex);
        if(!peer) {
          const absent = element("span", "single-item-peer is-absent", "Absent in " + projectEntry.name);
          absent.style.setProperty("--project-color", projectColor(projectIndex));
          equivalence.append(absent);
          return;
        }
        const pair = [record, peer].map(candidate => ({ ...candidate, fields: comparisonFields(candidate) }));
        const count = differingFields(pair).length;
        const peerId = String(peer.item.attributes.id || peer.item.id || peer.entry.file);
        const shortcut = element("button", "single-item-peer " + (count ? "is-different" : "is-equal"), peerId + " · " + (count ? count + " field" + (1 === count ? "" : "s") + " differ" : "equal"));
        shortcut.type = "button";
        shortcut.title = count ? "Differs from " + peerId + " in " + count + " field" + (1 === count ? "" : "s") : "Equal to " + peerId;
        shortcut.style.setProperty("--project-color", projectColor(projectIndex));
        shortcut.addEventListener("click", () => openItem(peer, group));
        equivalence.append(shortcut);
      });
      header.append(equivalence);
      Object.entries(record.item.attributes).forEach(([name, value]) => {
        if("id" === name || "title" === name) return;
        const field = element("section", "single-item-field");
        const rendered = renderedFieldValue(name, value);
        const textLength = valueText(value).trim().length;
        const type = valueType(value);
        if(rendered.querySelector(".document-table,.document-tables,.structured-list,.html-value-frame")) {
          field.classList.add("is-wide");
          if(rendered.querySelector(".document-table")) field.classList.add("has-document-table");
        }
        else if(["number", "boolean", "null"].includes(type) || textLength <= 24) field.classList.add("is-compact");
        else if("datetime" === type || textLength <= 72) field.classList.add("is-medium");
        else field.classList.add("is-wide");
        field.append(element("h2", "", fieldLabel(name)), rendered);
        fields.append(field);
      });
      content.append(header, fields);
      return content;
    };

    const openItem = (record, group) => {
      const itemId = String(record.item.attributes.id || record.item.id || record.entry.file);
      const key = record.projectIndex + "\n" + itemId;
      const existingViewport = itemViewports.get(key);
      if(existingViewport) {
        existingViewport.classList.remove("is-closed", "is-minimized");
        activateViewport(existingViewport);
        return;
      }
      const id = "item-" + ++itemSerial;
      const viewport = addViewport(id, itemId, makeItemDetail(record, group));
      viewport.classList.add("item-viewport");
      viewport.style.setProperty("--project-color", projectColor(record.projectIndex));
      const titlebar = viewport.querySelector(".window-titlebar");
      const title = viewport.querySelector(".window-title");
      const tools = viewport.querySelector(".window-tools");
      const equivalence = viewport.querySelector(".single-item-equivalence");
      title.classList.add("single-item-title");
      title.replaceChildren(
        element("span", "single-item-title-id", itemId),
        element("span", "single-item-title-name", record.title)
      );
      titlebar.insertBefore(equivalence, tools);
      viewport.querySelector(".single-item-header").remove();
      const offset = itemViewports.size % 8;
      viewport.style.top = 24 + offset * 26 + "px";
      viewport.style.right = 24 + offset * 22 + "px";
      itemViewports.set(key, viewport);
      viewport.querySelector('[data-window-command="close"]').addEventListener("click", () => {
        itemViewports.delete(key);
        viewportButtons.querySelector('[data-taskbar-window="' + id + '"]')?.remove();
        viewportNodes.delete(id);
        viewport.remove();
        updateViewportBar();
      }, { once: true });
      activateViewport(viewport);
    };

    const openComparisonGroup = group => {
      const existingViewport = comparisonViewports.get(group.key);
      if(existingViewport) {
        existingViewport.classList.remove("is-closed", "is-minimized");
        activateViewport(existingViewport);
        return;
      }
      const records = group.records.map(record => ({ ...record, fields: comparisonFields(record) }));
      const allFieldNames = 1 === records.length ? [...records[0].fields.keys()] : comparisonFieldNames(records);
      const differenceNames = 1 === records.length ? allFieldNames : differingFields(records);
      const differenceSet = new Set(differenceNames);
      const sharedNames = 1 === records.length ? [] : allFieldNames.filter(name => !differenceSet.has(name));
      const presentProjects = new Set(group.records.map(record => record.projectIndex));
      const absentCount = projectCatalog.length - presentProjects.size;
      const footer = element("footer", "comparison-detail-footer");
      const heading = element("div", "comparison-detail-heading");
      const presence = element("div", "comparison-project-presence");
      const body = element("div", "comparison-detail-body");
      const content = element("section", "comparison-detail");
      heading.append(
        element("span", "comparison-detail-fact", presentProjects.size + "/" + projectCatalog.length + " projects")
      );
      if(absentCount) heading.append(element("span", "comparison-detail-fact is-missing", absentCount + " missing"));
      heading.append(element("span", "comparison-detail-fact", 1 === records.length
        ? allFieldNames.length + " fields"
        : differenceNames.length + " differing · " + sharedNames.length + " shared"));
      projectCatalog.forEach((_, projectIndex) => {
        const record = group.records.find(candidate => candidate.projectIndex === projectIndex);
        const state = element("span", "comparison-project-state " + (record ? "is-present" : "is-absent"));
        state.style.setProperty("--project-color", projectColor(projectIndex));
        state.append(element("span", "", record ? String(record.item.attributes.id || record.item.id || record.entry.file) : "Absent"));
        presence.append(state);
      });
      const topology = group.records[0].topology;
      if(topology) body.append(element("p", "match-group-topology", topology));
      if(differenceNames.length) {
        const differences = element("div", "comparison-field-group is-different");
        const differenceItems = element("div", "comparison-field-items");
        differenceNames.forEach(name => differenceItems.append(makeDifferenceField(records, name)));
        differences.append(differenceItems);
        body.append(differences);
      }
      if(sharedNames.length) {
        const shared = element("details", "comparison-field-group is-shared");
        const sharedItems = element("div", "comparison-field-items");
        sharedNames.forEach(name => sharedItems.append(makeDifferenceField(records, name)));
        shared.append(element("summary", "comparison-field-group-title", "Shared (" + sharedNames.length + ")"), sharedItems);
        body.append(shared);
      }
      if(!differenceNames.length && !sharedNames.length) body.append(element("p", "match-message", absentCount
        ? "The present items have identical content. Project absence is the difference."
        : "No content differences between these corresponding items."));
      footer.append(heading, presence);
      content.append(body, footer);

      const title = group.title;
      const id = "comparison-" + ++comparisonSerial;
      const viewport = addViewport(id, title, content);
      viewport.classList.add("comparison-viewport");
      const offset = comparisonViewports.size % 8;
      viewport.style.top = 12 + offset * 26 + "px";
      viewport.style.right = 12 + offset * 22 + "px";
      comparisonViewports.set(group.key, viewport);
      viewport.querySelector('[data-window-command="close"]').addEventListener("click", () => {
        comparisonViewports.delete(group.key);
        viewportButtons.querySelector('[data-taskbar-window="' + id + '"]')?.remove();
        viewportNodes.delete(id);
        viewport.remove();
        updateViewportBar();
      }, { once: true });
      activateViewport(viewport);
    };

    const makeMatchGroup = (group, index) => {
      const summary = element("button", "match-group match-group-summary");
      const identity = element("span", "match-group-identity");
      const metadata = element("span", "match-group-meta");
      const projects = element("span", "match-group-projects");
      summary.type = "button";
      projectCatalog.forEach((projectEntry, projectIndex) => {
        const record = group.records.find(candidate => candidate.projectIndex === projectIndex);
        const id = record ? String(record.item.attributes.id || record.item.id || record.entry.file) : "Absent";
        const project = element("span", "match-group-project" + (record ? "" : " is-missing"), record ? id : projectEntry.name + " · " + id);
        project.style.setProperty("--project-color", projectColor(projectIndex));
        if(record) {
          project.title = "Open " + id;
          project.addEventListener("click", event => {
            event.stopPropagation();
            openItem(record, group);
          });
        }
        projects.append(project);
      });
      metadata.append(projects);
      identity.append(element("strong", "", group.title), metadata);
      summary.append(identity);
      summary.setAttribute("aria-label", "Compare " + group.title);
      summary.addEventListener("click", () => {
        currentIndex = index;
        renderCurrent();
      });
      return summary;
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
      matchStage.querySelectorAll(".match-group.is-selected").forEach(node => node.classList.remove("is-selected"));
      target.classList.add("is-selected");
      target.scrollIntoView({ block: "nearest" });
      openComparisonGroup(matchGroups[currentIndex]);
      currentPinned = true;
    };

    const runFilter = () => {
      const query = fieldSearch.value.trim();
      const rawWords = clean(query).split(/\s+/).filter(Boolean);
      const words = rawWords.filter(word => !ignored.has(word));
      if(!words.length) words.push(...rawWords);
      const sourceRecords = query
        ? [...resolve(contentIndex.names, contentIndex.indices, words)].map(recordIndex => catalogItems[recordIndex])
        : [...catalogItems];
      activeField = query;
      matches = sourceRecords.sort((left, right) => left.project.name.localeCompare(right.project.name)
        || String(left.item.attributes.id || left.item.id || "").localeCompare(String(right.item.attributes.id || right.item.id || "")));

      if(!matches.length) {
        clearResults("No work item contains that text.", "0 matches");
        return;
      }

      const groupedMatches = new Map();
      matches.forEach(match => {
        const group = groupedMatches.get(match.groupKey) || { key: match.groupKey, title: match.title, type: match.type, records: [] };
        group.records.push(match);
        groupedMatches.set(match.groupKey, group);
      });
      const nextMatchGroups = [...groupedMatches.values()].sort((left, right) => left.title.localeCompare(right.title));
      const projectCount = new Set(matches.map(match => match.projectIndex)).size;
      const matchSignature = matches.map(match => match.catalogIndex).join(",");
      if(matchStage && matchSignature === renderedMatchSignature) {
        const summaryState = board.querySelector(".match-summary-identity span");
        if(summaryState) summaryState.textContent = matches.length + " work items" + (query ? " · “" + query + "”" : "") + " · " + projectCountText(projectCount);
        count.textContent = titleCountText(matchGroups.length) + " · " + matches.length + " items";
        setSearchTitle((query || "All work items") + " · " + titleCountText(matchGroups.length));
        return;
      }
      matchGroups = nextMatchGroups;
      renderedMatchSignature = matchSignature;
      board.replaceChildren();
      boardScroll.scrollTop = 0;
      matchStage = null;
      currentIndex = -1;
      currentPinned = false;
      const inspector = element("details", "match-inspector");
      const inspectorSummary = element("summary", "match-inspector-summary");
      const summaryIdentity = element("span", "match-summary-identity");
      const summaryHint = element("span", "match-summary-hint", "Select a title to compare");
      summaryIdentity.append(
        element("strong", "", matchGroups.length + " work-item title" + (1 === matchGroups.length ? "" : "s")),
        element("span", "", matches.length + " work items" + (query ? " · \u201c" + query + "\u201d" : "") + " · " + projectCountText(projectCount))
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
      count.textContent = titleCountText(matchGroups.length) + " · " + matches.length + " items";
      setSearchTitle((query || "All work items") + " · " + titleCountText(matchGroups.length));
    };

    fieldSearch.addEventListener("input", runFilter);

    folderInput.addEventListener("change", event => {
      folderAction.classList.remove("is-error");
      folderAction.textContent = "Reading folder…";
      const selectedFiles = [...event.target.files];
      const files = selectedFiles.filter(file => /\.json$/i.test(file.name));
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
      globalThis.palonoirFolderLoadPromise = documentsPromise.then(entries => {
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
    renderComparison = runFilter;
    globalThis.palonoirComparison = {
      get projectCatalog() { return projectCatalog; },
      get catalogItems() { return catalogItems; },
      get matches() { return matches; },
      get matchGroups() { return matchGroups; },
      get activeField() { return activeField; },
      get currentIndex() { return currentIndex; },
      get comparisonViewports() { return comparisonViewports; },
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
    const introduction = element("p", "generator-intro", "Generate corresponding project graphs with composed function names. Every project receives the same API, requirement, implementation and verification titles with project-specific IDs and controlled content divergence.");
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
    seedLabel.append(element("strong", "", "First API name"), seedInput);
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
