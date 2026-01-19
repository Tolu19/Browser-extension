const extensions = [
  {
    name: "DevLens",
    description:
      "Quickly inspect page layouts and visualize element boundaries.",
    active: false,
    icon: "./assets/images/logo-devlens.svg",
  },
  {
    name: "StyleSpy",
    description: "Instantly analyze and copy CSS from any webpage element.",
    active: false,
    icon: "./assets/images/logo-style-spy.svg",
  },
  {
    name: "SpeedBoost",
    description: "Optimizes browser resource usage to accelerate page loading.",
    active: false,
    icon: "./assets/images/logo-speed-boost.svg",
  },
  {
    name: "JSONWizard",
    description:
      "Formats, validates, and prettifies JSON responses in-browser.",
    active: false,
    icon: "./assets/images/logo-json-wizard.svg",
  },
  {
    name: "TabMaster Pro",
    description: "Organizes browser tabs into groups and sessions.",
    active: false,
    icon: "./assets/images/logo-tab-master-pro.svg",
  },
  {
    name: "ViewportBuddy",
    description:
      "Simulates various screen resolutions directly within the browser.",
    active: false,
    icon: "./assets/images/logo-viewport-buddy.svg",
  },
  {
    name: "Markup Notes",
    description:
      "Enables annotation and notes directly onto webpages for collaborative debugging.",
    active: false,
    icon: "./assets/images/logo-markup-notes.svg",
  },
  {
    name: "GridGuides",
    description:
      "Overlay vustomizable grids and alignment guides on any webpage.",
    active: false,
    icon: "./assets/images/logo-grid-guides.svg",
  },
  {
    name: "Palette Picker",
    description: "Instantly extracts color palettes from any webpage.",
    active: false,
    icon: "./assets/images/logo-palette-picker.svg",
  },
  {
    name: " LinkChecker",
    description: "Scans and highlights broken links on any page.",
    active: false,
    icon: "./assets/images/logo-link-checker.svg",
  },
  {
    name: "DOM Snapshot",
    description: "Capture and export DOM structures quickly.",
    active: false,
    icon: "./assets/images/logo-dom-snapshot.svg",
  },
  {
    name: "ConsolePlus",
    description:
      "Enhanced developer console with advanced filtering and logging.",
    active: false,
    icon: "./assets/images/logo-console-plus.svg",
  },
];


 
   const darkBtn = document.getElementById("dark-mode");
   const lightBtn = document.getElementById("light-mode");

   
   darkBtn.style.display = "none";

   
   function toggleTheme() {
     const isLight = document.body.classList.toggle("light-theme"); 
     if (isLight) {
       darkBtn.style.display = "inline-block";
       lightBtn.style.display = "none"; 
     } else {
       darkBtn.style.display = "none"; 
       lightBtn.style.display = "inline-block"; 
     }
   }

   
   darkBtn.addEventListener("click", toggleTheme);
   lightBtn.addEventListener("click", toggleTheme);
 

  
  


  let currentFilter = "all";
  // DOM
  const extContainer = document.getElementById("ext-container");
  const allBtn = document.getElementById("all-btn");
  const activeBtn = document.getElementById("active-btn");
  const inactiveBtn = document.getElementById("inactive-btn");


  function renderExtensions() {
    extContainer.innerHTML = "";

    const visibleExtensions = extensions.filter((ext) => {
      if (currentFilter === "active") return ext.active;
      if (currentFilter === "inactive") return !ext.active;
      return true;
    });

    visibleExtensions.forEach((ext) => {
      const extensionsDiv = document.createElement("div");
      extensionsDiv.classList.add("extension-card");

      extensionsDiv.innerHTML = `
    <div class= "card-top">  <img src= "${ext.icon}" alt="${ext.name} icon" class="ext-icon">
      <div>
      <h3>${ext.name}</h3>
      <p>${ext.description}</p>
</div>
</div>

      <div class="actions">
        <button class="remove-btn">Remove</button>

        <label class="switch">
          <input type="checkbox" ${ext.active ? "checked" : ""}>
          <span class="slider"></span>
        </label>

        
      </div>
    `;

      const toggle = extensionsDiv.querySelector("input");
      toggle.addEventListener("change", () => {
        ext.active = toggle.checked;
        renderExtensions();
      });

      extContainer.appendChild(extensionsDiv);
    });
  }

  function updateActiveButton() {
    allBtn.classList.remove("active-filter");
    activeBtn.classList.remove("active-filter");
    inactiveBtn.classList.remove("active-filter");

    if (currentFilter === "all") allBtn.classList.add("active-filter");
    if (currentFilter === "active") activeBtn.classList.add("active-filter");
    if (currentFilter === "inactive")
      inactiveBtn.classList.add("active-filter");
  }

  allBtn.addEventListener("click", () => {
  currentFilter = "all";
  updateActiveButton();
  renderExtensions();
});

activeBtn.addEventListener("click", () => {
  currentFilter = "active";
  updateActiveButton();
  renderExtensions();
});

inactiveBtn.addEventListener("click", () => {
  currentFilter = "inactive";
  updateActiveButton();
  renderExtensions();
});

  updateActiveButton();

  renderExtensions();




  // extensionsDiv
  // .querySelectorAll(".remove-btn")
  // addEventListener(("click"), () => {
  //   extensionsDiv.remove();
  // });
 
