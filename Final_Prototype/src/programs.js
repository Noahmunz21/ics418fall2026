/* Build the Programs section from the administrator's content file. */
(function () {
  "use strict";

  /* Load the locally maintained program cards before kiosk search starts. */
  var departments = window.KioskProgramContent || [];

  /* Copy the card blueprint and fill it with one program's text. */
  function buildCard(template, program) {
    var card = template.content.cloneNode(true);
    card.querySelector(".program-card").id = program.id;
    /* textContent displays data as plain text, so it can never run as code. */
    card.querySelector(".program-name").textContent = program.name;
    card.querySelector(".program-credentials").textContent = program.credentials;
    var image = card.querySelector(".program-image");
    if (program.image) {
      image.src = program.image;
      image.alt = program.imageAlt || "";
    } else {
      image.parentNode.removeChild(image);
    }
    card.querySelector(".program-description").textContent = program.description;
    /* Each catalog button points to the local QR asset for this stable card ID. */
    var catalog = card.querySelector(".program-catalog");
    catalog.dataset.programCatalog = program.id;
    catalog.setAttribute("aria-label", "Official catalog for " + program.name);
    if (program.highlight) {
      card.querySelector(".highlight-label").textContent = program.highlightLabel;
      card.querySelector(".highlight-text").textContent = program.highlight;
    } else {
      /* Drop the highlight line when a program does not have one. */
      var highlightLine = card.querySelector(".program-highlight");
      highlightLine.parentNode.removeChild(highlightLine);
    }
    return card;
  }

  /* Create one heading and card list per department after the page's HTML exists. */
  document.addEventListener("DOMContentLoaded", function () {
    var container = document.getElementById("program-groups");
    var template = document.getElementById("program-card-template");
    if (!container || !template) {
      return;
    }

    var credentialList = document.getElementById("business-credential-list");
    var business = departments.find(function (department) { return department.name === "Business Department"; });
    if (credentialList && business) {
      business.programs.forEach(function (program) {
        var name = document.createElement("dt");
        name.textContent = program.name;
        var credentials = document.createElement("dd");
        credentials.textContent = program.credentials;
        credentialList.append(name, credentials);
      });
    }

    departments.forEach(function (department) {
      var group = document.createElement("section");
      group.className = "program-group";

      var heading = document.createElement("h3");
      heading.textContent = department.name;
      group.appendChild(heading);

      if (department.programs.length === 0) {
        var notice = document.createElement("p");
        notice.className = "program-group-empty";
        notice.textContent = department.emptyMessage || "Information coming soon.";
        group.appendChild(notice);
      } else {
        var list = document.createElement("div");
        list.className = "program-list";
        department.programs.forEach(function (program) {
          list.appendChild(buildCard(template, program));
        });
        group.appendChild(list);
      }

      container.appendChild(group);
    });

  });

  /* Share program names and card ids with kiosk search; content comes from the local content file. */
  window.KioskPrograms = [];
  departments.forEach(function (department) {
    department.programs.forEach(function (program) {
      window.KioskPrograms.push({
        id: program.id,
        name: program.name,
        department: department.name,
        credentials: program.credentials,
        catalogUrl: program.catalogUrl,
        keywords: [program.name, program.credentials, program.description, program.highlight || "", department.name].join(" ")
      });
    });
  });
}());
