"use strict";

globalThis.palonoirItemGenerator = (() => {
  const shiftDate = (value, days) => new Date(new Date(value).getTime() + days * 86400000).toISOString();
  const richText = (type, value) => ({ type, value });
  const text = value => richText("text/plain", value);
  const html = value => richText("text/html", "<p>" + value + "</p>");
  const table = (columns, rows) => richText("text/html",
    "<table><tr>" + columns.map(column => "<th>" + column + "</th>").join("") + "</tr>"
    + rows.map(row => "<tr>" + row.map(value => "<td>" + value + "</td>").join("") + "</tr>").join("")
    + "</table>");

  const graph = subject => [
    {
      key: "api", type: "wi_API", title: subject,
      description: "Exposes the " + subject.toLocaleLowerCase() + " capability to its consumers.",
      fields: {
        fld_prototype: text("Sample " + subject + "(Channel channel);"),
        fld_interfaceContract: table(["Input", "Output"], [["channel", "sample"], ["mode", "status"]])
      },
      links: [["contains", "hlr_availability"], ["contains", "hlr_integrity"]]
    },
    {
      key: "hlr_availability", type: "wi_highLevelReq", title: subject + "_HLR_1",
      description: "The capability shall provide a sample whenever the service is available.",
      fields: {
        fld_requirement: text("Provide a sample for every accepted request."),
        fld_acceptanceCriteria: text("A request completes within the configured response interval.")
      },
      links: [["derived_from", "api"]]
    },
    {
      key: "hlr_integrity", type: "wi_highLevelReq", title: subject + "_HLR_2",
      description: "The capability shall identify samples that cannot be trusted.",
      fields: {
        fld_requirement: text("Report the validity state with every sample."),
        fld_acceptanceCriteria: text("Invalid input cannot be reported as valid output.")
      },
      links: [["derived_from", "api"]]
    },
    {
      key: "llr_acquisition", type: "wi_lowLevelReq", title: subject + "_LLR_1",
      description: "The implementation shall acquire one sample from the selected channel.",
      fields: {
        fld_requirement: text("Read exactly one channel value per invocation."),
        fld_rationale: text("A bounded read keeps the interface deterministic.")
      },
      links: [["refines", "hlr_availability"]]
    },
    {
      key: "llr_validation", type: "wi_lowLevelReq", title: subject + "_LLR_2",
      description: "The implementation shall validate the acquired sample before returning it.",
      fields: {
        fld_requirement: text("Validate range and freshness before publishing the sample."),
        fld_rationale: text("Consumers require an explicit validity decision.")
      },
      links: [["refines", "hlr_integrity"]]
    },
    {
      key: "source_acquisition", type: "wi_sourceCode", title: subject + ".c",
      description: "Implements sample acquisition for the public interface.",
      fields: {
        fld_sourcePath: "source/sample_acquisition.cpp",
        fld_implementationUnit: text(subject)
      },
      links: [["implements", "hlr_availability"], ["implements", "llr_acquisition"]]
    },
    {
      key: "source_validation", type: "wi_sourceCode", title: subject + "Validate.c",
      description: "Implements validity checks for acquired samples.",
      fields: {
        fld_sourcePath: "source/sample_validation.cpp",
        fld_implementationUnit: text(subject + "Validate")
      },
      links: [["implements", "hlr_integrity"], ["implements", "llr_validation"]]
    },
    {
      key: "tc_acquisition", type: "wi_testCase", title: subject + "_LLTC_1",
      titles: [subject + "_HLTC_3", subject + "_LLTC_1", subject + "_LLTC_4"],
      descriptions: [
        "Verifies through the public interface that the selected channel produces one sample.",
        "Verifies at implementation level that a calibrated channel produces one sample and diagnostic status.",
        "Verifies that a buffered channel produces one sample with its validity state."
      ],
      description: "Verifies that a selected channel produces exactly one sample.",
      fields: {
        fld_inputs: table(["Input", "Value"], [["channel", "primary"], ["mode", "single"]]),
        fld_outputs: table(["Output", "Value"], [["sample", "raw"], ["valid", "true"]]),
        fld_expectedResults: text("One sample is returned for the selected channel.")
      },
      links: [["verifies", "llr_acquisition"]]
    },
    {
      key: "tc_validation", type: "wi_testCase", title: subject + "_LLTC_2",
      description: "Verifies that invalid input is reported with an invalid sample state.",
      fields: {
        fld_inputs: table(["Input", "Value"], [["sample", "out of range"], ["age", "expired"]]),
        fld_outputs: table(["Output", "Value"], [["sample", "unchanged"], ["valid", "false"]]),
        fld_expectedResults: text("The returned sample is marked invalid.")
      },
      links: [["verifies", "llr_validation"]]
    },
    {
      key: "tp_high", type: "wi_testProcedure", title: subject + "_HLTP_1",
      description: "Executes the acquisition test through the public interface.",
      fields: {
        fld_procedureLevel: "HLTP",
        fld_steps: table(["Step", "Action"], [["1", "Configure the channel"], ["2", "Request one sample"], ["3", "Record the response"]])
      },
      links: [["implements", "tc_acquisition"]]
    },
    {
      key: "tp_low", type: "wi_testProcedure", title: subject + "_LLTP_1",
      description: "Executes validation checks directly against the implementation unit.",
      fields: {
        fld_procedureLevel: "LLTP",
        fld_steps: table(["Step", "Action"], [["1", "Inject an invalid sample"], ["2", "Run validation"], ["3", "Inspect validity"]])
      },
      links: [["implements", "tc_validation"]]
    },
    {
      key: "result", type: "wi_testResult", title: subject + "_TR_1",
      description: "Records the latest execution of both test procedures.",
      fields: {
        fld_resultStatus: "passed",
        fld_resultSummary: text("Both procedures completed and produced the expected observations.")
      },
      links: [["derived_from", "tp_high"], ["derived_from", "tp_low"]]
    },
    {
      key: "checklist", type: "wi_testcase_checklist", title: subject + "_Checklist",
      description: "Collects the test cases required for capability verification.",
      fields: {
        fld_checklist: table(["Check", "Required"], [["Acquisition", "yes"], ["Validation", "yes"]])
      },
      links: [["contains", "tc_acquisition"], ["contains", "tc_validation"]]
    },
    {
      key: "problem", type: "wi_problemReport", title: subject + "Report",
      description: "Tracks a representative divergence found during validation.",
      fields: {
        fld_observedBehavior: text("A stale sample was accepted during one execution."),
        fld_expectedBehavior: text("A stale sample is rejected.")
      },
      links: [["corrects", "source_validation"]]
    },
    {
      key: "hazard", type: "wi_hazard", title: subject + "Hazard",
      description: "Captures the effect of unavailable or invalid sample data.",
      fields: {
        fld_hazardEffect: text("A consumer may act on unavailable or invalid data."),
        fld_mitigation: text("Expose availability and validity with every sample.")
      },
      links: [["derived_from", "hlr_availability"], ["derived_from", "hlr_integrity"]]
    }
  ];

  const projectFields = (node, projectIndex, variation) => {
    const fields = { ...node.fields };
    if(variation >= 20 && "tc_acquisition" === node.key) {
      fields.fld_inputs = [
        table(["Input", "Value"], [["channel", "primary"], ["mode", "single"]]),
        table(["Input", "Value"], [["channel", "calibrated"], ["mode", "single"], ["timeout", "20 ms"]]),
        table(["Input", "Value"], [["channel", "backup"], ["mode", "buffered"]])
      ][projectIndex % 3];
      fields.fld_outputs = [
        table(["Output", "Value"], [["sample", "raw"], ["valid", "true"]]),
        table(["Output", "Value"], [["sample", "calibrated"], ["diag", "healthy"]]),
        table(["Output", "Value"], [["sample", "buffered"], ["status", "fresh"]])
      ][projectIndex % 3];
      fields.fld_expectedResults = text([
        "One sample is returned for the selected channel.",
        "The calibrated sample and channel diagnostic are returned before timeout.",
        "The latest buffered sample is returned with an explicit freshness state."
      ][projectIndex % 3]);
    }
    if(projectIndex > 0 && variation >= 20 && "llr_validation" === node.key)
      fields.fld_rationale = text(projectIndex % 2 ? "Consumers require a range and freshness decision." : "Validity is carried with the sample.");
    if(1 === projectIndex && variation >= 35 && "source_validation" === node.key)
      fields.fld_sourcePath = "source/validated_sample.cpp";
    if(2 === projectIndex && variation >= 45 && "problem" === node.key)
      delete fields.fld_observedBehavior;
    if(projectIndex > 0 && variation >= 55 && "result" === node.key)
      fields.fld_resultStatus = 1 === projectIndex ? "failed" : "passed_with_note";
    return fields;
  };

  const apiVerbs = [
    "read", "acquire", "collect", "capture", "fetch", "filter", "validate", "convert", "normalize", "calibrate",
    "estimate", "monitor", "select", "resolve", "update", "publish", "synchronize", "decode", "derive", "check"
  ];
  const apiObjects = [
    "SignalSample", "ChannelValue", "SensorReading", "PressureSample", "TemperatureSample",
    "VelocitySample", "PositionSample", "AirspeedSample", "AltitudeSample", "VoltageSample",
    "CurrentSample", "TimingSample", "DiagnosticSample", "NavigationSample", "ControlSample",
    "HealthSample", "TorqueSample", "FlowSample", "FrequencySample", "StatusSample"
  ];

  const generatedSubject = (seedText, chainIndex) => {
    const subject = String(seedText || "readSignalSample").trim().replace(/[.!?]+$/, "") || "readSignalSample";
    if(!chainIndex) return subject;
    const composition = chainIndex * 73 % (apiVerbs.length * apiObjects.length);
    return apiVerbs[composition % apiVerbs.length] + apiObjects[Math.floor(composition / apiVerbs.length)];
  };

  const makeProjectChain = (project, projectIndex, chainIndex, types, variation, seedText) => {
    const nodes = graph(generatedSubject(seedText, chainIndex)).filter(node => types.includes(node.type));
    const ids = new Map(nodes.map((node, nodeIndex) => [node.key, project.prefix + "-" + (101 + projectIndex * 3709 + chainIndex * (100 + projectIndex * 17) + nodeIndex)]));
    const selectedKeys = new Set(nodes.map(node => node.key));
    return nodes.map((node, nodeIndex) => {
      const id = ids.get(node.key);
      const title = variation >= 20 && node.titles ? node.titles[projectIndex % node.titles.length] : node.title;
      const created = shiftDate(project.baseDate, -120 + chainIndex * 3 + nodeIndex * 2 + projectIndex);
      const updated = shiftDate(project.baseDate, chainIndex * 3 + nodeIndex + (1 === projectIndex ? 4 : 2 === projectIndex ? 2 : 0));
      const statuses = ["reviewed", "in_review", "approved", "active", "draft"];
      const links = node.links.filter(([, target]) => selectedKeys.has(target)).map(([role, target]) => ({
        role,
        target,
        id: project.name + "/" + id + "/" + role + "/" + project.name + "/" + ids.get(target)
      }));
      const linkedTargets = [...new Set(links.map(link => link.target))];
      const relationships = {
        project: { data: { type: "projects", id: project.name } },
        linkedWorkItems: {
          data: links.map(link => ({ type: "linkedworkitems", id: link.id })),
          links: { related: "https://palonoir.example/" + project.name + "/" + id + "/linkedworkitems" }
        },
        author: { data: { type: "users", id: "demo_author" } },
        assignee: { data: [{ type: "users", id: project.prefix.toLocaleLowerCase() + "_owner" }] }
      };
      const description = variation >= 20 && node.descriptions
        ? node.descriptions[projectIndex % node.descriptions.length]
        : projectIndex && variation >= 25
          ? node.description.replace(/\.$/, " for the " + project.name + " variant.")
          : node.description;
      const attributes = {
        id,
        type: node.type,
        title,
        description: html(description),
        severity: "wi_hazard" === node.type ? (1 === projectIndex ? "major" : "normal") : "normal",
        priority: String(1 === projectIndex && variation >= 30 ? 70 : 50),
        status: statuses[(chainIndex + projectIndex) % statuses.length],
        created,
        updated,
        ...projectFields(node, projectIndex, variation)
      };
      const included = [
        ...links.map(link => ({
          type: "linkedworkitems",
          id: link.id,
          attributes: { suspect: false },
          links: { self: "https://palonoir.example/" + link.id }
        })),
        ...linkedTargets.map(target => {
          const targetNode = nodes.find(nodeEntry => nodeEntry.key === target);
          const targetId = ids.get(target);
          return {
            type: "workitems",
            id: project.name + "/" + targetId,
            attributes: {
              id: targetId,
              type: targetNode.type,
              title: variation >= 20 && targetNode.titles ? targetNode.titles[projectIndex % targetNode.titles.length] : targetNode.title,
              status: statuses[(chainIndex + projectIndex) % statuses.length]
            }
          };
        })
      ];
      return {
        projectIndex,
        chainIndex,
        nodeKey: node.key,
        document: {
          item: {
            links: { self: "https://palonoir.example/" + project.name + "/" + id },
            data: {
              type: "workitems",
              id: project.name + "/" + id,
              attributes,
              relationships,
              links: {
                self: "https://palonoir.example/" + project.name + "/" + id,
                portal: "https://palonoir.example/" + project.name + "/" + id + "/view"
              }
            },
            included
          }
        }
      };
    });
  };

  const generate = ({ projects, types, chainsPerProject = 1, itemsPerProject, variation = 45, seedText }) => {
    const chainCount = Number(chainsPerProject || itemsPerProject || 1);
    return projects.flatMap((project, projectIndex) =>
      Array.from({ length: chainCount }, (_, chainIndex) =>
        makeProjectChain(project, projectIndex, chainIndex, types, variation, seedText)
      ).flat()
    );
  };

  return { generate };
})();
