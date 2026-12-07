
// ==========================================
// SIDEWALK / NYC
// Q4 2025 — Interactive Choropleth Explorer
// ==========================================

let nycMap;
let boroughBoundaryData = null;
let boundaryBounds = null;
let selectedBorough = null;

// ------------------------------------------
// 1. YOUR DATA
// Replace these zeros with your real numbers.
// ------------------------------------------

const boroughData = {
  "Manhattan": [
    { name: "Chelsea-Hudson Yards", violations: 5 },
    { name: "East Harlem (North)", violations: 1 },
    { name: "Upper East Side", violations: 0 },
    { name: "Chelsea", violations: 0 },
    {name: "Greenwich Village", violations: 6},
    {name: "Harlem (North)", violations: 36},
    {name: "Harlem (South)", violations: 9},
    {name: "Hell's Kitchen", violations: 2},
    {name: "Midtown South-Flatiron-Union Square", violations: 1},
    {name: "SoHo-Little Italy-Hudson Square", violations: 1},
    {name: "Tribeca-Civic Center", violations: 1},
    {name: "Upper East Side-Carnegie Hill", violations: 1},
    {name: "Upper West Side-Central", violations: 15},
    {name: "Upper West Side-Manhattan Valley", violations: 2},
    {name: "West Village", violations: 7},
  ],

  "Brooklyn": [
    { name: "Bedford-Stuyvesant (East)", violations: 4 },
    { name: "Bensonhurst", violations: 7 },
    { name: "Borough Park", violations: 2 },
    { name: "Brighton Beach", violations: 6 },
    { name: "Brooklyn Heights", violations: 15},
    { name: "Brownsville", violations: 1},
    { name: "Bushwick (East)", violations: 4},
    { name: "Bushwick (West)", violations: 2},
    { name: "Canarsie", violations: 10},
    { name: "Carroll Gardens-Cobble Hill-Gowanus-Red Hook", violations: 11},
    { name: "Crown Heights (North)", violations: 2},
    {name: "Cypress Hills", violations: 7},
    {name: "Downtown Brooklyn-DUMBO-Boerum Hill", violations: 37},
    {name: "Dyker Heights", violations: 1},
    {name: "East Flatbush-Farragut", violations: 16},
    {name: "East New York (North)", violations: 14},
    {name: "East New York-City Line", violations: 14},
    {name: "East New York-New Lots", violations: 22},
    {name: "East Williamsburg", violations: 4},
    {name: "Flatlands", violations: 35},
    {name: "Gravesend (East)-Homecrest", violations: 16},
    {name: "Greenpoint", violations: 1},
    {name: "Madison", violations: 8},
    {name: "Mapleton-Midwood (West)", violations: 1},
    {name: "Marine Park-Mill Basin-Bergen Beach", violations: 33},
    {name: "Midwood", violations: 29},
    {name: "Park Slope", violations: 1},
    {name: "Sheepshead Bay-Manhattan Beach-Gerritsen Beach", violations: 21},
    {name: "South Wiliamsburg", violations: 15},
    {name: "Sunset Park (Central)", violations: 18},
    {name: "Williamsburg", violations: 1},
    {name: "Windsor Terrace-South Slope", violations: 5},
  ],

  "Queens": [
    { name: "Astoria (Central)", violations: 20 },
    { name: "Astoria (East)-Woodside (North)", violations: 3 },
    { name: "Astoria (North)-Ditmars-Steinway", violations: 30 },
    { name: "Auburndale", violations: 31 },
    { name: "Bay Terrace-Clearview", violations: 18 },
    { name: "Bayside", violations: 28 },
    { name: "College Point", violations: 3},
    { name: "Corona", violations: 9},
    {name: "Douglaston-Little Neck", violations: 8},
    {name: "East Elmhurst", violations: 10},
    {name: "East Flushing", violations: 5},
    {name: "Elmhurst", violations: 16},
    {name: "Flushing Meadows-Corona Park", violations: 2},
    {name: "Flushing-Willets Point", violations: 4},
    {name: "Forest Hills", violations: 3},
    {name: "Fresh Meadows-Utopia", violations: 13},
    {name: "Glendale", violations: 10},
    {name: "Hollis", violations: 11},
    {name: "Howard Beach-Lindenwood", violations: 4},
    {name: "Jackson Heights", violations: 12},
    {name: "Jamaica Estates-Holliswood", violations: 7},
    {name: "Jamaica Hills-Briarwood", violations: 1},
    {name: "Kew Gardens", violations: 5},
    {name: "Kew Gardens Hills", violations: 4},
    {name: "Laurelton", violations: 15},
    {name: "Long Island City-Hunters Point", violations: 3},
    {name: "Maspeth", violations: 13},
    {name: "Middle Village", violations: 30},
    {name: "Murray Hill-Broadway Flushing", violations: 17},
    {name: "North Corona", violations: 21},
    {name: "Oakland Gardens-Hollis Hills", violations: 23},
    {name: "Old Astoria-Hallets Point", violations: 1},
    {name: "Ozone Park", violations: 1},
    {name: "Ozone Park (North)", violations: 13},
    {name: "Pomonok-Electchester-Hillcrest", violations: 28},
    {name: "Queens Village", violations: 7},
    {name: "Queensbridge-Ravenswood-Dutch Kills", violations: 13},
    {name: "Richmond Hill", violations: 16},
    {name: "Ridgewood", violations: 23},
    {name: "South Jamaica", violations: 3},
    {name: "South Ozone Park", violations: 25},
    {name: "Springfield Gardens (North)-Rochdale Village", violations: 1},
    {name: "St. Albans", violations: 51},
    {name: "Sunnyside", violations: 13},
    {name: "Whitestone-Beechhurst", violations: 10},
    {name: "Woodside", violations: 19},
  ],

  "Bronx": [
    { name: "Allerton", violations: 2 },
    { name: "Bedford Park", violations: 1 },
    { name: "Belmont", violations: 12 },
    { name: "Bronx Park", violations: 1},
    { name: "Castle Hill-Unionport", violations: 3},
    { name: "Concourse-Concourse Village", violations: 2},
    { name: "Crotona Park East", violations: 8},
    { name: "Eastchester-Edenwald-Baychester", violations: 2},
    {name: "Highbridge", violations: 3},
    {name: "Kingsbridge-Marble Hill", violations: 4},
    {name: "Longwood", violations: 3},
    {name: "Morris Park", violations: 22},
    {name: "Mott Haven-Port Morris", violations: 4},
    {name: "Mount Eden-Claremont (West)", violations: 8},
    {name: "Pelham Bay-Country Club-City Island", violations: 22},
    {name: "Pelham Parkway-Van Nest", violations: 3},
    {name: "Soundview-Bruckner-Bronx River", violations: 13},
    {name: "Soundview-Clason Point", violations: 5},
    {name: "Throgs Neck-Schuylerville", violations: 5},
    {name: "Tremont", violations: 1},
    {name: "University Heights (South)-Morris Heights", violations: 10},
    {name: "Wakefield-Woodlawn", violations: 3},
    {name: "West Farms", violations: 26},
    {name: "Westchester Square", violations: 2},
  ],

  "Staten Island": [
    { name: "Annadale-Huguenot-Prince's Bay-Woodrow", violations: 2 },
    { name: "Arden Heights-Rossville", violations: 2 },
    {name: "Great Kills-Eltingville", violations: 12},
    {name: "New Dorp-Midland Beach", violations: 3},
    {name: "Oakwood-Richmondtown", violations: 1},
    {name: "Port Richmond", violations: 17},
    {name: "West New Brighton-Silver Lake-Grymes Hill", violations: 55},
    {name: "Westerleigh-Castleton Corners", violations: 2},
  ]
};

const boroughs = [
  "Manhattan",
  "Brooklyn",
  "Queens",
  "Bronx",
  "Staten Island"
];

// ------------------------------------------
// 2. OFFICIAL BOROUGH BOUNDARIES
// NYC Department of City Planning
// ------------------------------------------

const BOROUGH_GEOJSON_URL =
  "https://services5.arcgis.com/GfwWNkhOj9bNBqoJ/ArcGIS/rest/services/NYC_Borough_Boundary/FeatureServer/0/query?where=1%3D1&outFields=BoroName&returnGeometry=true&outSR=4326&f=geojson";

// Convert longitude/latitude to Web Mercator.
function projectCoordinate(lon, lat) {
  const radius = 6378137;
  const safeLat = constrain(lat, -85, 85);

  const x = radius * radians(lon);
  const y = radius * Math.log(
    Math.tan(Math.PI / 4 + radians(safeLat) / 2)
  );

  return [x, y];
}

function calculateBoundaryBounds(data) {
  if (!data || !Array.isArray(data.features)) {
    return null;
  }

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  function visit(value) {
    if (!Array.isArray(value)) return;

    if (
      value.length >= 2 &&
      typeof value[0] === "number" &&
      typeof value[1] === "number"
    ) {
      const [x, y] = projectCoordinate(
        value[0],
        value[1]
      );

      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);

      return;
    }

    for (const child of value) {
      visit(child);
    }
  }

  for (const feature of data.features) {
    if (feature.geometry) {
      visit(feature.geometry.coordinates);
    }
  }

  if (!Number.isFinite(minX)) {
    return null;
  }

  return { minX, maxX, minY, maxY };
}

function getOuterRings(feature) {
  if (!feature || !feature.geometry) {
    return [];
  }

  const geometry = feature.geometry;

  if (geometry.type === "Polygon") {
    return geometry.coordinates.length
      ? [geometry.coordinates[0]]
      : [];
  }

  if (geometry.type === "MultiPolygon") {
    return geometry.coordinates
      .filter(polygon => polygon.length)
      .map(polygon => polygon[0]);
  }

  return [];
}

function getFeatureBoroughName(feature) {
  const properties = feature.properties || {};

  return (
    properties.BoroName ||
    properties.boroname ||
    properties.BORONAME ||
    null
  );
}

// ------------------------------------------
// 3. SETUP
// ------------------------------------------

function preload() {
  // Keep the original map image.
  nycMap = loadImage("nyc-choropleth.png");
}

function getPageHeight() {
  if (windowWidth < 760) {
    const mapH = Math.min(windowWidth * 1.02, 470);
    return Math.max(windowHeight, 205 + mapH + 18 + 720 + 40);
  }

  return Math.max(windowHeight, 965);
}
function setup() {
  createCanvas(windowWidth, getPageHeight());
  createGameButton();

  textFont("Arial");
  textAlign(LEFT, CENTER);
  noStroke();

  loadJSON(
    BOROUGH_GEOJSON_URL,

    function(data) {
      boroughBoundaryData = data;
      boundaryBounds = calculateBoundaryBounds(data);

      if (!boundaryBounds) {
        console.error("The boundary data did not contain usable geometry.");
      } else {
        console.log("Official NYC borough boundaries loaded.");
      }
    },

    function(error) {
      console.error("Could not load official borough boundaries:", error);
    }
  );
}

function createGameButton() {
  const section = createDiv();

  section.style("background", "#090a0d");
  section.style("text-align", "center");
  section.style("padding", "40px 20px");
  section.style("font-family", "Arial");
  section.style("border-top", "1px solid #292a2e");

  const label = createP("FROM DATA TO EXPERIENCE");
  label.parent(section);
  label.style("color", "#999999");
  label.style("font-size", "10px");
  label.style("letter-spacing", "2px");

  const heading = createElement(
    "h2",
    "Think you can navigate NYC's sidewalks?"
  );
  heading.parent(section);
  heading.style("color", "#fff5d0");

  const description = createP(
    "Put yourself in a pedestrian's shoes."
  );
  description.parent(section);
  description.style("color", "#999999");
  description.style("font-size", "14px");

  const gameButton = createA(
    "https://ksim11102.github.io/watch-your-step-game/",
    "PLAY WATCH YOUR STEP! ↗",
    "_blank"
  );

  gameButton.parent(section);
  gameButton.style("display", "inline-block");
  gameButton.style("background", "#f17b70");
  gameButton.style("color", "#090a0d");
  gameButton.style("padding", "16px 28px");
  gameButton.style("border-radius", "10px");
  gameButton.style("font-weight", "bold");
  gameButton.style("font-size", "14px");
  gameButton.style("text-decoration", "none");
  gameButton.style("margin-top", "15px");
  gameButton.style("transition", "0.2s");

  gameButton.mouseOver(() => {
    gameButton.style("background", "#fff5d0");
    gameButton.style("transform", "scale(1.04)");
  });

  gameButton.mouseOut(() => {
    gameButton.style("background", "#f17b70");
    gameButton.style("transform", "scale(1)");
  });
}

// ------------------------------------------
// 4. RESPONSIVE LAYOUT
// ------------------------------------------

function getLayout() {
  const mobile = width < 760;

  if (mobile) {
    const mapY = 205;
    const mapH = min(width * 1.02, 470);

    return {
      mobile,

      map: {
        x: 14,
        y: mapY,
        w: width - 28,
        h: mapH
      },

      panel: {
        x: 14,
        y: mapY + mapH + 18,
        w: width - 28,
        h: 720
      }
    };
  }

  return {
    mobile,

    map: {
      x: 25,
      y: 205,
      w: width * 0.59,
      h: height - 245
    },

    panel: {
      x: width * 0.62,
      y: 205,
      w: width * 0.35 - 15,
      h: height - 245
    }
  };
}

// ------------------------------------------
// 5. DRAW
// ------------------------------------------

function draw() {
  background(9, 10, 13);

  const layout = getLayout();

  drawHeader();
  drawMap(layout.map);

  if (selectedBorough) {
    drawBoroughPanel(layout.panel);
  } else {
    drawWelcomePanel(layout.panel);
  }

  drawFooter();
}

// ------------------------------------------
// 6. HEADER
// ------------------------------------------

function drawHeader() {
  fill("#fff5d0");
  textSize(19);
  textStyle(BOLD);
  text("SIDEWALK", 24, 35);

  fill("#f17b70");
  text(" / NYC", 119, 35);

  textStyle(NORMAL);
  fill("#999999");
  textSize(9);
  text("PUBLIC DATA EXPLORER", 24, 61);

  fill("#d7e9a1");
  circle(width - 115, 35, 6);

  fill("#b8b8b8");
  textSize(10);
  text("Q4 · 2025", width - 100, 35);

  stroke("#292a2e");
  line(24, 82, width - 24, 82);
  noStroke();

  fill("#fff5d0");
textSize(width < 760 ? 28 : 42);
textStyle(BOLD);
text("What's happening", 24, 118);

fill("#f17b70");
text("underfoot?", 24, width < 760 ? 153 : 166);

textStyle(NORMAL);
}

// ------------------------------------------
// 7. MAP
// ------------------------------------------

function drawMap(box) {
  fill("#121419");
  roundedRect(box.x, box.y, box.w, box.h, 16);

  fill("#999999");
  textSize(9);
  text(
    "NEW YORK CITY / NEIGHBORHOOD MAP",
    box.x + 17,
    box.y + 18
  );

  const mapBounds = getMapImageBounds(box);

  if (nycMap) {
    image(
      nycMap,
      mapBounds.x,
      mapBounds.y,
      mapBounds.w,
      mapBounds.h
    );
  }

  // Draw official borough boundaries.
  if (
    boroughBoundaryData &&
    boroughBoundaryData.features &&
    boundaryBounds
  ) {
    for (const feature of boroughBoundaryData.features) {
      const borough = getFeatureBoroughName(feature);

      if (!borough) continue;

      const isSelected = selectedBorough === borough;
      const isHovered = isMouseOverFeature(
        feature,
        mapBounds
      );

      if (isSelected) {
        fill(255, 240, 190, 35);
        stroke("#fff1b8");
        strokeWeight(2);
      } else if (isHovered) {
        fill(255, 240, 190, 25);
        stroke("#fff5d0");
        strokeWeight(1.5);
      } else {
        noFill();
        stroke("#77716b");
        strokeWeight(0.8);
      }

      for (const ring of getOuterRings(feature)) {
        beginShape();

        for (const coordinate of ring) {
          const point = geoToScreen(
            coordinate[0],
            coordinate[1],
            mapBounds
          );

          vertex(point.x, point.y);
        }

        endShape(CLOSE);
      }
    }
  }

  noStroke();

  // Legend.
  const legendY = box.y + box.h - 20;

  fill("#aaaaaa");
  textSize(8);
  text("FEWER", box.x + 15, legendY);

  const colors = [
    color("#fff9c4"),
    color("#ffd28f"),
    color("#ff9876"),
    color("#d64c79"),
    color("#54208a")
  ];

  for (let i = 0; i < 100; i++) {
    fill(
      lerpColor(
        colors[floor(i / 20)],
        colors[min(floor(i / 20) + 1, 4)],
        (i % 20) / 20
      )
    );

    rect(
      box.x + 60 + i * 1.2,
      legendY - 3,
      1.5,
      7
    );
  }

  fill("#aaaaaa");
  text("MORE", box.x + 190, legendY);

  if (
    mouseX > box.x &&
    mouseX < box.x + box.w &&
    mouseY > box.y &&
    mouseY < box.y + box.h
  ) {
    cursor(HAND);
  }
}

// Borough hover glow effect
if (boroughBoundaryData && boroughBoundaryData.features) {
  boroughBoundaryData.features.forEach(feature => {
    if (isMouseOverFeature(feature)) {
      const rings = getOuterRings(feature);

      drawingContext.save();

      drawingContext.shadowBlur = 18;
      drawingContext.shadowColor = "rgba(255, 255, 255, 0.9)";

      noFill();
      stroke(255, 255, 255, 240);
      strokeWeight(3);

      rings.forEach(ring => {
        beginShape();

        ring.forEach(coord => {
          const pos = geoToScreen(coord[0], coord[1], boundaryBounds);
          vertex(pos.x, pos.y);
        });

        endShape(CLOSE);
      });

      drawingContext.restore();
    }
  });
}

// ------------------------------------------
// 8. BOROUGH STATISTICS
// ------------------------------------------

function getBoroughTotal(borough) {
  return boroughData[borough].reduce(
    (sum, n) => sum + Number(n.violations || 0),
    0
  );
}

function getCityTotal() {
  return boroughs.reduce(
    (sum, b) => sum + getBoroughTotal(b),
    0
  );
}

function drawWelcomePanel(box) {
  drawPanelBackground(box);

  fill("#aaa18d");
  textSize(9);
  text("BOROUGH EXPLORER", box.x + 20, box.y + 35);

  fill("#fff5d0");
  textSize(24);
  textStyle(BOLD);
  text("Explore NYC.", box.x + 20, box.y + 78);
  textStyle(NORMAL);

  fill("#999999");
  textSize(12);
  text(
    "Select a borough on the map to",
    box.x + 20,
    box.y + 115
  );

  text(
    "explore its neighborhood data.",
    box.x + 20,
    box.y + 135
  );

  let y = box.y + 195;

  for (const borough of boroughs) {
    fill("#eae4d5");
    textSize(12);
    text(borough, box.x + 20, y);

    fill("#f17b70");
    textSize(10);
    text("↗", box.x + box.w - 28, y);

    stroke("#303136");
    line(
      box.x + 20,
      y + 22,
      box.x + box.w - 20,
      y + 22
    );
    noStroke();

    y += 42;
  }
}

function drawBoroughPanel(box) {
  drawPanelBackground(box);

  const total = getBoroughTotal(selectedBorough);
  const cityTotal = getCityTotal();

  const percentage = cityTotal > 0
    ? (total / cityTotal * 100).toFixed(1)
    : "0.0";

  const ranked = boroughs
    .map(b => ({
      name: b,
      total: getBoroughTotal(b)
    }))
    .sort((a, b) => b.total - a.total);

  const rank = ranked.findIndex(
    b => b.name === selectedBorough
  ) + 1;

  fill("#aaa18d");
  textSize(9);
  text("BOROUGH BREAKDOWN", box.x + 20, box.y + 32);

  fill("#fff5d0");
  textSize(width < 760 ? 25 : 30);
  textStyle(BOLD);
  text(selectedBorough, box.x + 20, box.y + 75);
  textStyle(NORMAL);

  fill("#999999");
  textSize(9);
  text(
    "Q4 2025 · SIDEWALK VIOLATIONS",
    box.x + 20,
    box.y + 103
  );

  // Main statistics.
  fill("#1d1c25");
  roundedRect(
    box.x + 15,
    box.y + 130,
    box.w - 30,
    90,
    10
  );

  fill("#aaa18d");
  textSize(9);
  text("TOTAL VIOLATIONS", box.x + 30, box.y + 154);

  fill("#fff5d0");
  textSize(34);
  textStyle(BOLD);
  text(total.toLocaleString(), box.x + 30, box.y + 190);
  textStyle(NORMAL);

  // Secondary statistics.
  fill("#aaaaaa");
  textSize(9);
  text("SHARE OF NYC", box.x + 20, box.y + 250);

  fill("#fff5d0");
  textSize(20);
  text(percentage + "%", box.x + 20, box.y + 278);

  fill("#aaaaaa");
  textSize(9);
  text("CITY RANK", box.x + box.w / 2, box.y + 250);

  fill("#fff5d0");
  textSize(20);
  text(
    cityTotal > 0 ? "#" + rank + " / 5" : "—",
    box.x + box.w / 2,
    box.y + 278
  );

  // Neighborhood rankings.
  fill("#aaa18d");
  textSize(9);
  text(
    "TOP 10 NEIGHBORHOODS",
    box.x + 20,
    box.y + 325
  );

  const neighborhoods = [...boroughData[selectedBorough]]
    .filter(n => Number(n.violations) > 0)
    .sort((a, b) => b.violations - a.violations);

  let y = box.y + 365;
  const rowHeight = width < 760 ? 27 : 31;

  for (
    let i = 0;
    i < min(neighborhoods.length, 10);
    i++
  ) {
    const n = neighborhoods[i];

    fill("#e9e3d5");
    textSize(10);
    text(n.name, box.x + 20, y);

    fill("#f17b70");
    textAlign(RIGHT, CENTER);
    text(
      n.violations.toLocaleString(),
      box.x + box.w - 20,
      y
    );
    textAlign(LEFT, CENTER);

    y += rowHeight;
  }

  if (neighborhoods.length === 0) {
    fill("#999999");
    textSize(10);
    text(
      "Add your neighborhood numbers",
      box.x + 20,
      y
    );
    text(
      "in the boroughData section.",
      box.x + 20,
      y + 19
    );
  }
}

// ------------------------------------------
// 9. PANEL AND FOOTER
// ------------------------------------------

function drawPanelBackground(box) {
  fill("#121419");
  roundedRect(box.x, box.y, box.w, box.h, 16);
}

function roundedRect(x, y, w, h, r) {
  rect(x, y, w, h, r);
}

function drawFooter() {
  fill("#66676b");
  textSize(8);
  text("SIDEWALK / NYC", 24, height - 15);

  textAlign(RIGHT, CENTER);
  text(
    "DATA EXPLORATION · Q4 2025",
    width - 24,
    height - 15
  );

  textAlign(LEFT, CENTER);
}

// ------------------------------------------
// 10. CLICK DETECTION
// ------------------------------------------

function pointInPolygon(x, y, polygon) {
  let inside = false;

  for (
    let i = 0, j = polygon.length - 1;
    i < polygon.length;
    j = i++
  ) {
    const xi = polygon[i][0];
    const yi = polygon[i][1];
    const xj = polygon[j][0];
    const yj = polygon[j][1];

    const intersect =
      ((yi > y) !== (yj > y)) &&
      (
        x <
        (xj - xi) * (y - yi) / (yj - yi) + xi
      );

    if (intersect) {
      inside = !inside;
    }
  }

  return inside;
}

function getMapImageBounds(box) {
  const padding = 25;

  const scale = min(
    (box.w - padding * 2) / 1240,
    (box.h - 65) / 1292
  );

  const w = 1240 * scale;
  const h = 1292 * scale;

  return {
    x: box.x + (box.w - w) / 2,
    y: box.y + 30 + (box.h - 55 - h) / 2,
    w,
    h
  };
}

// Fit geographic coordinates into the map area.
function geoToScreen(lon, lat, mapBounds) {
  const [x, y] = projectCoordinate(lon, lat);

  const geoW = boundaryBounds.maxX - boundaryBounds.minX;
  const geoH = boundaryBounds.maxY - boundaryBounds.minY;

  const scale = min(
    mapBounds.w / geoW,
    mapBounds.h / geoH
  );

  const drawW = geoW * scale;
  const drawH = geoH * scale;

  const offsetX =
    mapBounds.x + (mapBounds.w - drawW) / 2;

  const offsetY =
    mapBounds.y + (mapBounds.h - drawH) / 2;

  return {
    x: offsetX + (x - boundaryBounds.minX) * scale,
    y: offsetY + (boundaryBounds.maxY - y) * scale -12
  };
}

function isMouseOverFeature(feature, mapBounds) {
  for (const ring of getOuterRings(feature)) {
    const screenRing = ring.map(([lon, lat]) => {
      const point = geoToScreen(
        lon,
        lat,
        mapBounds
      );

      return [point.x, point.y];
    });

    if (
      pointInPolygon(
        mouseX,
        mouseY,
        screenRing
      )
    ) {
      return true;
    }
  }

  return false;
}

function mousePressed() {
  const layout = getLayout();
  const box = layout.map;
  const mapBounds = getMapImageBounds(box);

  if (
    !boroughBoundaryData ||
    !boroughBoundaryData.features ||
    !boundaryBounds
  ) {
    return;
  }

  for (const feature of boroughBoundaryData.features) {
    if (isMouseOverFeature(feature, mapBounds)) {
      selectedBorough = getFeatureBoroughName(feature);
      return false;
    }
  }
}

// ------------------------------------------
// 11. RESIZE
// ------------------------------------------

function windowResized() {
  resizeCanvas(windowWidth, getPageHeight());
}
