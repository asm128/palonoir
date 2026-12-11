"use strict";

globalThis.palonoirItemGenerator = (() => {
  const randomUint = () => crypto.getRandomValues(new Uint32Array(1))[0];
  const randomInt = (minimum, maximum) => minimum + randomUint() % (maximum - minimum + 1);
  const choose = values => values[randomInt(0, values.length - 1)];
  const chance = percentage => randomInt(0, 99) < percentage;
  const shiftDate = (value, days) => new Date(new Date(value).getTime() + days * 86400000).toISOString();
  const fieldLabel = name => name.replace(/^fld_/, "").replace(/([a-z])([A-Z])/g, "$1 $2").replaceAll("_", " ");

  const substitutions = {
    example: ["sample", "demonstration", "illustration"],
    value: ["entry", "content", "datum"],
    record: ["item", "object", "document"],
    generic: ["neutral", "portable", "schema-free"],
    describes: ["summarizes", "shows", "contains"]
  };

  const deformText = (source, variation) => {
    const changed = String(source).trim().split(/\s+/).map(word => {
      const key = word.toLocaleLowerCase().replace(/[^a-z]/g, "");
      const replacement = substitutions[key];
      if(!replacement || !chance(variation)) return word;
      const punctuation = word.match(/[^a-z]+$/i)?.[0] || "";
      return choose(replacement) + punctuation;
    }).join(" ");
    const suffixes = [
      "This variation is intentionally generic.",
      "The content exists only to exercise comparison behavior.",
      "No project-specific schema is assumed.",
      "Runtime values determine how the field is displayed."
    ];
    return changed + (chance(Math.round(variation / 2)) ? " " + choose(suffixes) : "");
  };

  const tableValue = (name, context) => ({
    type: "text/html",
    value: `<table><tr><th>Property</th><th>Value</th></tr><tr><td>${fieldLabel(name)}</td><td>${context.id}</td></tr><tr><td>Variant</td><td>${context.variant}</td></tr></table>`
  });

  const valueFor = (name, source, context) => {
    if("boolean" === typeof source) return chance(50);
    if("number" === typeof source) return randomInt(1, 99);
    if(Array.isArray(source)) return ["entry-" + randomInt(1, 9), "entry-" + randomInt(10, 99)];
    if(source && "object" === typeof source && "type" in source && "value" in source) {
      if("text/html" === source.type)
        return /table/i.test(name)
          ? tableValue(name, context)
          : { type: "text/html", value: `<p>${deformText(context.seedText, context.variation)}</p>` };
      return { type: source.type, value: deformText(context.seedText, context.variation) };
    }
    if("string" === typeof source && /^https?:\/\//i.test(source))
      return `https://palonoir.example/${context.project.name}/${context.id}/${name}`;
    if("string" === typeof source && /^-?(?:\d+\.?\d*|\.\d+)$/.test(source.trim()))
      return String(randomInt(1, 99));
    return deformText(fieldLabel(name) + ": " + context.seedText, context.variation);
  };

  const makeItem = (template, project, type, itemIndex, variation, seedText) => {
    const jitter = Math.max(1, Math.round(variation / 8));
    const overlapOffsets = [-jitter, 0, jitter];
    const updated = shiftDate(project.baseDate, overlapOffsets[itemIndex % overlapOffsets.length] + randomInt(-1, 1));
    const created = shiftDate(updated, -randomInt(15, 180));
    const id = project.prefix + "-" + (100 + itemIndex * 10 + randomInt(1, 9));
    const context = { project, id, variant: randomInt(1, 9999), variation, seedText };
    const templateAttributes = template.item.data.attributes;
    const customFields = Object.keys(templateAttributes)
      .filter(name => name.startsWith("fld_"))
      .filter((name, index) => index < 3 || chance(Math.max(20, Math.round(variation / 2))));
    const attributes = {
      id,
      type,
      title: choose(["Generic example", "Comparison sample", "Neutral record", "Generated item"]) + " " + id,
      description: { type: "text/html", value: `<p>${deformText(seedText, variation)}</p>` },
      severity: choose(["low", "normal", "high"]),
      priority: String(choose([10, 25, 50, 75, 90])),
      status: choose(["draft", "active", "reviewed", "complete"]),
      created,
      updated
    };
    customFields.forEach(name => attributes[name] = valueFor(name, templateAttributes[name], context));
    return {
      item: {
        links: { self: `https://palonoir.example/${project.name}/${id}` },
        data: {
          type: "workitems",
          id: project.name + "/" + id,
          attributes,
          relationships: {
            project: { data: { type: "projects", id: project.name } },
            author: { data: { type: "users", id: "example_author" } },
            assignee: { data: [{ type: "users", id: project.prefix.toLocaleLowerCase() + "_owner" }] }
          },
          links: {
            self: `https://palonoir.example/${project.name}/${id}`,
            portal: `https://palonoir.example/${project.name}/${id}/view`
          }
        }
      }
    };
  };

  const generate = ({ template, projects, types, itemsPerProject, variation, seedText }) =>
    projects.flatMap((project, projectIndex) => Array.from({ length: itemsPerProject }, (_, itemIndex) => ({
      projectIndex,
      document: makeItem(template, project, types[itemIndex % types.length], itemIndex, variation, seedText)
    })));

  return { generate };
})();
