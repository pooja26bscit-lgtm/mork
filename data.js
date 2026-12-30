/* Markiva — Curated Student World Heritage Curriculum Dataset */

window.MARKIVA_DATA = {
  regions: [
    "All",
    "South Asia",
    "Middle East",
    "Africa",
    "Mediterranean",
    "East Asia",
    "Southeast Asia",
    "Americas"
  ],

  eras: [
    { id: "All", label: "All Eras", range: "2600 BCE – 1900 CE" },
    { id: "Ancient", label: "Ancient World", range: "Before 500 BCE" },
    { id: "Classical", label: "Classical Era", range: "500 BCE – 500 CE" },
    { id: "Medieval", label: "Medieval Golden Age", range: "500 – 1500 CE" },
    { id: "Early Modern", label: "Early Modern", range: "1500 – 1950 CE" }
  ],

  sites: [
    {
      id: "taj-mahal",
      name: "Taj Mahal",
      location: "Agra, India",
      country: "India",
      region: "South Asia",
      era: "Early Modern",
      yearLabel: "1653 CE",
      yearSort: 1653,
      civilization: "Mughal Empire",
      style: "Indo-Islamic & Mughal Architecture",
      unescoYear: 1983,
      gradeBand: "Grades 5–12",
      readTime: "4 min",
      image: "assets/images/taj-mahal.jpg",
      accent: "#c47451",
      mapCoords: { x: 696, y: 215 },
      summary: "A famous white marble building in Agra built to remember Mumtaz Mahal, known for its mirror-like balance and garden pools.",
      easyExplain: "In simple words: A king built this white marble monument out of love. Everything on the left matches the right, and the four corner towers lean slightly outward so they won't fall on the main building during an earthquake.",
      story: [
        "In 1632, Emperor Shah Jahan started building the Taj Mahal to honor his wife, Mumtaz Mahal. About 20,000 skilled workers, artists, and builders worked together for over 20 years.",
        "The white marble building sits inside a big four-part garden with long water pools. The water reflects the dome like a giant mirror, turning pink in the morning, bright white at noon, and golden at sunset.",
        "Smart builders tilted the four tall corner towers (minarets) slightly outward. If an earthquake ever hits, the towers will fall away from the main tomb instead of crashing onto it."
      ],
      whyItMatters: "It shows how art, math, gardens, and smart safety design can come together in one peaceful monument.",
      secretFact: "The black letters carved high up on the doorway are actually bigger than the ones at the bottom — so from the ground, every letter looks the exact same size!",
      architecture: [
        { title: "Double Onion Dome", detail: "An outer marble shell rises 35 meters high while a lower inner ceiling keeps the interior acoustic chamber balanced." },
        { title: "Pietra Dura Inlay", detail: "Semi-precious stones like jade, jasper, lapis lazuli, and carnelian are fitted flush into carved marble grooves to form delicate florals." },
        { title: "Outward-Leaning Minarets", detail: "Four 40-meter towers tilt gently outward as an earthquake-safe structural precaution." },
        { title: "Charbagh Reflecting Axis", detail: "A Persian-inspired four-quadrant garden channels water symmetrically toward the Yamuna Riverfront." }
      ],
      glossary: [
        { term: "Charbagh", def: "A four-part quadrilateral garden layout divided by walkways or flowing water channels, symbolizing harmony." },
        { term: "Pietra Dura", def: "A stone-inlay craft where polished colored gemstones are fitted seamlessly into white marble." },
        { term: "Mausoleum", def: "A monumental building constructed as a burial chamber or memorial to honor a person." }
      ],
      timeline: [
        { year: "1632", event: "Construction begins under Emperor Shah Jahan along the southern bank of the Yamuna River." },
        { year: "1648", event: "Main white marble mausoleum and central dome are completed." },
        { year: "1653", event: "Surrounding gateway, gardens, mosque, and guest pavilion finish after 21 years." }
      ],
      quiz: {
        question: "Why do the four corner minarets of the Taj Mahal tilt slightly outward?",
        options: [
          "To catch stronger river breezes for cooling",
          "So they would fall away from the tomb during an earthquake",
          "To align precisely with the winter solstice sunrise",
          "Because the riverbank foundation sank unevenly"
        ],
        correct: 1,
        explanation: "Mughal engineers angled the minarets slightly outward so that in a collapse, they would fall away from the central marble mausoleum."
      }
    },
    {
      id: "brihadeeswarar-temple",
      name: "Brihadeeswarar Temple",
      location: "Thanjavur, India",
      country: "India",
      region: "South Asia",
      era: "Medieval",
      yearLabel: "1010 CE",
      yearSort: 1010,
      civilization: "Chola Dynasty",
      style: "Dravidian Granite Architecture",
      unescoYear: 1987,
      gradeBand: "Grades 5–12",
      readTime: "4 min",
      image: "assets/images/brihadeeswarar-temple.svg",
      accent: "#b07d32",
      mapCoords: { x: 702, y: 263 },
      summary: "A tall Chola stone temple built from heavy granite blocks that lock together like puzzle pieces without any cement.",
      easyExplain: "In simple words: Over 1,000 years ago, builders stacked huge granite stones without any glue or cement. They fit so tightly that the tall tower still stands strong today.",
      story: [
        "King Rajaraja Chola I built the Brihadeeswarar Temple in just seven years. Its main tower rises 66 meters high above the flat fields of Thanjavur in South India.",
        "What makes it amazing is that builders used zero cement or glue. They cut hard granite stones so neatly that the blocks lock together by their own weight — even though they had to carry over 130,000 tons of stone from faraway hills.",
        "The stone walls are also covered in neat Tamil writing that tells us about dancers, musicians, artists, and daily life in old South India."
      ],
      whyItMatters: "It proves that ancient builders in South India could raise giant, long-lasting buildings using clever stone shapes instead of cement.",
      secretFact: "At the very top sits one giant carved stone weighing about 80 tons — workers likely rolled it up a gentle 6-kilometer dirt ramp to place it there!",
      architecture: [
        { title: "Interlocking Granite Masonry", detail: "Precisely chiseled stone blocks lock together without mortar, resisting tropical monsoons and centuries of tremors." },
        { title: "66-Meter Hollow Vimana", detail: "The stepped spire tapers in 13 graceful tiers, keeping its colossal center of gravity stable." },
        { title: "Chola Wall Inscriptions", detail: "Hundreds of crisp Tamil engravings act as historical ledgers of art, trade, and village governance." },
        { title: "Monolithic Nandi Pavilion", detail: "A massive bull sculpture carved from a single stone faces the main sanctum across the sunlit courtyard." }
      ],
      glossary: [
        { term: "Vimana", def: "The towering stepped pyramidal superstructure rising directly above the inner sanctum of a South Indian temple." },
        { term: "Monolith", def: "A large single block or sculpture carved from one continuous piece of stone." },
        { term: "Dravidian Style", def: "Classical South Indian temple architecture known for soaring tiered towers, pillared halls, and granite carving." }
      ],
      timeline: [
        { year: "1003", event: "King Rajaraja Chola I commissions the temple complex in his capital, Thanjavur." },
        { year: "1010", event: "Main vimana is completed and consecrated, crowned by its carved granite capstone." },
        { year: "1987", event: "Inscribed by UNESCO as part of the Great Living Chola Temples." }
      ],
      quiz: {
        question: "What engineering technique holds the granite blocks of Brihadeeswarar Temple together?",
        options: [
          "Volcanic concrete mixed with sea shells",
          "Interlocking stone joints without mortar",
          "Hidden iron rods anchored underground",
          "Thick layers of lime plaster and straw"
        ],
        correct: 1,
        explanation: "Chola masons fitted precision-cut granite blocks together using interlocking joints rather than mortar."
      }
    },
    {
      id: "great-pyramid",
      name: "Great Pyramid of Giza",
      location: "Giza, Egypt",
      country: "Egypt",
      region: "Africa",
      era: "Ancient",
      yearLabel: "c. 2560 BCE",
      yearSort: -2560,
      civilization: "Old Kingdom Egypt",
      style: "Monumental Limestone Masonry",
      unescoYear: 1979,
      gradeBand: "Grades 4–10",
      readTime: "4 min",
      image: "assets/images/great-pyramid.svg",
      accent: "#c0933b",
      mapCoords: { x: 562, y: 204 },
      summary: "The oldest Wonder of the Ancient World, made from 2.3 million giant stone blocks.",
      easyExplain: "In simple words: Ancient Egyptians built this giant triangle-shaped tomb for their king using millions of heavy stones, lined up almost perfectly with North, South, East, and West.",
      story: [
        "Built for King (Pharaoh) Khufu around 2560 BCE, the Great Pyramid was 146.6 meters tall. It stayed the tallest building on Earth for nearly 3,800 years!",
        "Historians found out that it was built by thousands of skilled workers, stone cutters, boat crews, and cooks who lived in a nearby town with bakeries and doctors.",
        "Long ago, smooth white limestone covered the outside so it shone brightly in the desert sun."
      ],
      whyItMatters: "It shows how people 4,500 years ago planned huge projects, moved heavy rocks on river boats, and measured angles with great care.",
      secretFact: "The four sides of the pyramid point almost straight to true North, South, East, and West — even more accurately than many modern buildings!",
      architecture: [
        { title: "2.3 Million Stone Blocks", detail: "Core limestone blocks average 2.5 tons each, while interior granite beams weigh up to 80 tons." },
        { title: "Relieving Chambers", detail: "Five stacked granite cavities above the King's Chamber redirect crushing weight safely outward." },
        { title: "Cardinal Alignment", detail: "Surveyors used star observations and water-leveled trenches to square the 230-meter base." },
        { title: "Lost White Casing", detail: "Smooth polished limestone once covered the stepped exterior, shining brightly across the Nile Valley." }
      ],
      glossary: [
        { term: "Old Kingdom", def: "The era of ancient Egyptian history (c. 2686–2181 BCE) famed for pyramid construction and centralized engineering." },
        { term: "Cardinal Directions", def: "The four principal compass points: north, south, east, and west." },
        { term: "Relieving Chamber", def: "A hidden empty space built above a room to absorb and redirect structural weight." }
      ],
      timeline: [
        { year: "c. 2580 BCE", event: "Site leveling and Nile quarry canals begin under vizier Hemiunu." },
        { year: "c. 2560 BCE", event: "Great Pyramid of Khufu reaches its full height of 146.6 meters." },
        { year: "c. 2520 BCE", event: "Neighboring pyramid of Khafre and the Great Sphinx are completed." }
      ],
      quiz: {
        question: "For roughly how long did the Great Pyramid remain the tallest human-made structure?",
        options: [
          "About 800 years",
          "About 1,500 years",
          "Nearly 3,800 years",
          "Nearly 6,000 years"
        ],
        correct: 2,
        explanation: "It held the record from around 2560 BCE until Lincoln Cathedral surpassed it in the 1300s CE — nearly 3,800 years!"
      }
    },
    {
      id: "petra",
      name: "Petra",
      location: "Ma'an Governorate, Jordan",
      country: "Jordan",
      region: "Middle East",
      era: "Classical",
      yearLabel: "c. 312 BCE",
      yearSort: -312,
      civilization: "Nabataean Kingdom",
      style: "Rock-Cut Sandstone Architecture",
      unescoYear: 1985,
      gradeBand: "Grades 5–12",
      readTime: "4 min",
      image: "assets/images/petra.jpg",
      accent: "#b5563c",
      mapCoords: { x: 583, y: 202 },
      summary: "A desert city carved straight into pink rock cliffs, kept alive by smart water pipes.",
      easyExplain: "In simple words: Instead of stacking bricks up, people carved buildings right into giant pink canyon rocks. They also built clay pipes and dams to catch every drop of desert rain.",
      story: [
        "Hidden behind a narrow rocky path called the Siq, Petra was the busy home of the Nabataeans — smart desert traders who sold spices, silk, and perfumes.",
        "Instead of building with bricks from the ground up, artists carved whole buildings from the top down straight into the pink sandstone cliffs.",
        "Because Petra is in a dry desert with very little rain, its builders made stone dams, clay water pipes, and underground tanks to save rainwater for gardens and drinking."
      ],
      whyItMatters: "Petra teaches us how smart water saving can turn a dry desert into a lively city.",
      secretFact: "Even though people call the famous building 'The Treasury,' experts think it was actually a royal tomb, not a bank!",
      architecture: [
        { title: "Top-Down Cliff Carving", detail: "Artisans chiseled facades starting from the roofline downward so scaffolding stayed minimal and safe." },
        { title: "Ceramic Water Pipes", detail: "Pressurized terracotta pipelines snaked along canyon walls to carry drinking water year-round." },
        { title: "Flash-Flood Dams", detail: "Stone diversion dams safely guided sudden desert storms away from the Siq entrance." },
        { title: "Rose-Red Sandstone", detail: "Iron oxides and minerals paint natural bands of pink, ochre, amber, and violet across the cliffs." }
      ],
      glossary: [
        { term: "The Siq", def: "The dramatic 1.2-kilometer narrow sandstone gorge serving as the main natural entrance into Petra." },
        { term: "Cistern", def: "A waterproof reservoir carved into rock or built underground to store rainwater." },
        { term: "Nabataeans", def: "Ancient Arab traders and engineers who flourished in southern Jordan between the 4th century BCE and 106 CE." }
      ],
      timeline: [
        { year: "c. 312 BCE", event: "Nabataeans establish Petra as a defended trade capital." },
        { year: "c. 1st c. CE", event: "Al-Khazneh (The Treasury) is carved during the height of Nabataean prosperity." },
        { year: "1812 CE", event: "Explorer Johann Ludwig Burckhardt documents Petra for the wider world." }
      ],
      quiz: {
        question: "How did the Nabataeans sustain a large city inside Petra's dry desert canyon?",
        options: [
          "By importing barrels of water on ships from Greece",
          "By building dams, ceramic pipes, and hidden rainwater cisterns",
          "By digging a canal directly from the Mediterranean Sea",
          "By relocating the city every summer during drought"
        ],
        correct: 1,
        explanation: "The Nabataeans were master hydraulic engineers who captured and channeled rare desert rains using dams, pipes, and cisterns."
      }
    },
    {
      id: "colosseum",
      name: "The Colosseum",
      location: "Rome, Italy",
      country: "Italy",
      region: "Mediterranean",
      era: "Classical",
      yearLabel: "80 CE",
      yearSort: 80,
      civilization: "Roman Empire",
      style: "Roman Vaulted Amphitheater",
      unescoYear: 1980,
      gradeBand: "Grades 5–12",
      readTime: "4 min",
      image: "assets/images/colosseum.svg",
      accent: "#a86d48",
      mapCoords: { x: 515, y: 162 },
      summary: "The biggest ancient Roman stadium, which invented numbered gates still used in sports stadiums today.",
      easyExplain: "In simple words: The Romans built a huge round stone stadium for 50,000 people. Its 76 numbered doors let everyone walk out in minutes — just like today's cricket or football stadiums.",
      story: [
        "Opened in 80 CE in Rome, the Colosseum was built from strong limestone and early Roman concrete. It could hold about 50,000 people!",
        "If you have ever walked through a numbered stadium gate, you used a Roman idea: 76 numbered doorways let huge crowds enter or leave in under 15 minutes.",
        "Under the sandy floor was a hidden two-floor basement with tunnels, trapdoors, and wooden lifts that popped scenery up into the arena."
      ],
      whyItMatters: "Today's sports stadiums, concrete arches, and quick exit doors all borrow ideas from Roman builders.",
      secretFact: "Trained sailors pulled a giant cloth roof over the top of the Colosseum to give the crowd shade from the hot summer sun!",
      architecture: [
        { title: "Arched Concrete Vaults", detail: "Three tiers of rounded arches distributed immense weight efficiently while letting light and air flow inside." },
        { title: "76 Vomitoria Gates", detail: "Numbered radial staircases emptied 50,000 spectators rapidly — inspiring modern stadium exits." },
        { title: "The Hypogeum", detail: "A hidden underground backstage system used lifts, counterweights, and corridors beneath the sand floor." },
        { title: "Velarium Sunshade", detail: "Wooden masts around the top rim supported ropes and fabric sails for crowd shade." }
      ],
      glossary: [
        { term: "Travertine", def: "A pale, durable limestone widely quarried near Rome for monumental facades." },
        { term: "Hypogeum", def: "The subterranean tunnel network and staging chambers beneath the Colosseum's arena floor." },
        { term: "Vomitoria", def: "Wide arched passageways beneath tiered seating designed to let crowds enter and exit rapidly." }
      ],
      timeline: [
        { year: "70–72 CE", event: "Emperor Vespasian launches construction on the site of a drained imperial lake." },
        { year: "80 CE", event: "Emperor Titus inaugurates the amphitheater with 100 days of public spectacles." },
        { year: "1980", event: "Historic Centre of Rome and the Colosseum join the UNESCO World Heritage List." }
      ],
      quiz: {
        question: "What modern stadium feature was directly inspired by the Colosseum's 'vomitoria'?",
        options: [
          "Floodlight towers around the rim",
          "Numbered radial exits for fast crowd movement",
          "Retractable grass playing fields",
          "Electronic scoreboards"
        ],
        correct: 1,
        explanation: "The Colosseum's 76 numbered radial archways let 50,000 people fill or empty the building quickly — the exact logic used in modern arenas."
      }
    },
    {
      id: "parthenon",
      name: "Parthenon & Acropolis",
      location: "Athens, Greece",
      country: "Greece",
      region: "Mediterranean",
      era: "Classical",
      yearLabel: "432 BCE",
      yearSort: -432,
      civilization: "Classical Greece",
      style: "Doric Marble Temple",
      unescoYear: 1987,
      gradeBand: "Grades 6–12",
      readTime: "4 min",
      image: "assets/images/parthenon.svg",
      accent: "#3d6a87",
      mapCoords: { x: 542, y: 171 },
      summary: "A famous marble temple on a hill in Athens that uses gentle curves to look perfectly straight.",
      easyExplain: "In simple words: Ancient Greek builders knew our eyes can play tricks on us, so they gave the floor and columns tiny curves to make the whole temple look crisp and straight.",
      story: [
        "Standing high on the Acropolis hill, the Parthenon was finished in 432 BCE to honor Athena, the patron goddess of Athens, and celebrate Greek learning and democracy.",
        "Greek builders noticed that long, dead-flat stone lines can look slightly bent from far away. So they curved the marble floor slightly upward and made the columns gently wider in the middle.",
        "Long ago, it wasn't plain white — parts of it were painted in bright blue, red, and gold!"
      ],
      whyItMatters: "It connects ancient Greek ideas about democracy, art, and math to buildings like museums and schools today.",
      secretFact: "Every column leans slightly inward — if you stretched the corner columns high into the sky, they would meet about 1.5 miles up!",
      architecture: [
        { title: "Entasis Optical Curve", detail: "Columns swell by just a few centimeters at mid-height so they look crisp and straight instead of pinched." },
        { title: "Subtly Domed Floor", detail: "The marble platform rises slightly in the center to counteract optical sagging and drain rainwater." },
        { title: "Doric Frieze Reliefs", detail: "Sculpted marble panels wrapped the building to tell civic myths and celebrations." },
        { title: "Original Polychrome Paint", detail: "Trace pigments show the temple once shimmered in vivid blue, red, and gold accents." }
      ],
      glossary: [
        { term: "Acropolis", def: "Literally 'high city' — a fortified rocky hilltop overlooking an ancient Greek city." },
        { term: "Entasis", def: "A slight outward curve carved into a stone column to compensate for human optical illusion." },
        { term: "Doric Order", def: "The earliest classical Greek column style, recognizable by sturdy fluted shafts and simple capitals." }
      ],
      timeline: [
        { year: "447 BCE", event: "Construction begins under Pericles with architects Iktinos and Kallikrates." },
        { year: "432 BCE", event: "Exterior marble structure and sculptural reliefs are finished." },
        { year: "1987", event: "The Acropolis of Athens is inscribed on the UNESCO World Heritage List." }
      ],
      quiz: {
        question: "Why did Parthenon builders curve the floor and bulge the columns slightly?",
        options: [
          "To save money on quarried marble",
          "Because the ground kept shifting during building",
          "To counteract optical illusions so lines appear perfectly straight",
          "To make the roof heavier during winter storms"
        ],
        correct: 2,
        explanation: "Greek architects used subtle curves like entasis so that human eyes would perceive the temple as crisp, balanced, and perfectly straight."
      }
    },
    {
      id: "machu-picchu",
      name: "Machu Picchu",
      location: "Cusco Region, Peru",
      country: "Peru",
      region: "Americas",
      era: "Medieval",
      yearLabel: "c. 1450 CE",
      yearSort: 1450,
      civilization: "Inca Empire",
      style: "Dry-Stone Terrace Citadel",
      unescoYear: 1983,
      gradeBand: "Grades 5–12",
      readTime: "4 min",
      image: "assets/images/machu-picchu.jpg",
      accent: "#3f6f5b",
      mapCoords: { x: 263, y: 318 },
      summary: "An Inca mountain city in Peru built with puzzle-fit stones that stay safe during earthquakes.",
      easyExplain: "In simple words: High in the misty Andes mountains, Inca builders stacked granite stones without glue so they can shake gently in an earthquake and settle right back in place.",
      story: [
        "High in the Andes mountains at 2,430 meters up, Machu Picchu was built around 1450 CE as a royal home and sky-watching center for Inca Emperor Pachacuti.",
        "Even without iron tools or wheeled carts, Inca workers shaped stones so tightly that not even a knife blade fits between them. With no cement, the stones can wiggle safely during earthquakes and settle back down.",
        "Stepped farm terraces along the steep mountainside stopped mudslides and grew corn and potatoes."
      ],
      whyItMatters: "Machu Picchu shows how people can build safely on steep, rainy, earthquake-prone mountains by working with nature.",
      secretFact: "About 60% of the building work is actually hidden underground — deep layers of gravel and rocks that drain rainwater away so the city doesn't slide down the mountain!",
      architecture: [
        { title: "Ashlar Dry-Stone Walls", detail: "Rounded beveled blocks interlock without mortar, absorbing seismic energy safely." },
        { title: "Subsurface Terrace Drainage", detail: "Layered topsoil, sand, and stone chips filter heavy Andean rain straight off the ridge." },
        { title: "Intihuatana Sun Stone", detail: "A sculpted granite pillar acted as an astronomical sundial tracking solstices and planting seasons." },
        { title: "Trapezoidal Doorways", detail: "Sloping window and door frames resist sideways shear forces during tremors." }
      ],
      glossary: [
        { term: "Terrace Farming", def: "Stepped flat platforms carved along steep slopes to create farmland and stop soil erosion." },
        { term: "Intihuatana", def: "A carved ceremonial stone translated as 'hitching post of the sun,' used to mark solstices." },
        { term: "Dry-Stone Masonry", def: "Building walls from carefully fitted stones stacked together without any mortar or cement." }
      ],
      timeline: [
        { year: "c. 1450", event: "Inca Emperor Pachacuti commissions Machu Picchu high above the Urubamba River." },
        { year: "c. 1572", event: "Following the Spanish conquest of the region, the estate falls silent and hidden by cloud forest." },
        { year: "1911", event: "Local guide Melchor Arteaga leads Hiram Bingham up the ridge to document the site." }
      ],
      quiz: {
        question: "Roughly how much of Machu Picchu's engineering work is hidden underground?",
        options: [
          "Less than 10%",
          "Around 25%",
          "Nearly 60%",
          "Over 95%"
        ],
        correct: 2,
        explanation: "About 60% of Inca construction effort went into deep subsurface foundations and gravel drainage systems to prevent mountain landslides."
      }
    },
    {
      id: "chichen-itza",
      name: "Chichen Itza",
      location: "Yucatan, Mexico",
      country: "Mexico",
      region: "Americas",
      era: "Medieval",
      yearLabel: "c. 600–900 CE",
      yearSort: 800,
      civilization: "Maya Civilization",
      style: "Puuc & Maya Step Pyramid",
      unescoYear: 1988,
      gradeBand: "Grades 4–11",
      readTime: "4 min",
      image: "assets/images/chichen-itza.svg",
      accent: "#607d44",
      mapCoords: { x: 204, y: 229 },
      summary: "An ancient Maya city whose main pyramid has 365 steps — one for every day of the year.",
      easyExplain: "In simple words: The Maya people built a giant step pyramid that works like a stone calendar and makes a bird-like echo when you clap your hands in front of it.",
      story: [
        "Surrounded by green jungle in Mexico, Chichen Itza was a lively Maya city famous for science, sports, and watching the stars.",
        "Its main pyramid (El Castillo) hides a calendar in stone: each of its four staircases has 91 steps. Multiply 91 by 4 and add the top platform — you get 365, the days in a year!",
        "Twice a year in March and September, sunlight casts triangle shadows down the steps that look like a giant snake sliding down."
      ],
      whyItMatters: "It shows how carefully Maya scientists studied the sun, stars, and sound hundreds of years ago.",
      secretFact: "If you stand in front of the pyramid's stairs and clap, the echo sounds just like the chirp of a sacred quetzal bird!",
      architecture: [
        { title: "365-Day Stone Calendar", detail: "Four stairways of 91 steps plus the summit platform total 365 — matching the solar year." },
        { title: "Equinox Serpent Shadow", detail: "Calculated solar angles project a rippling triangular shadow down the northern staircase twice a year." },
        { title: "Quetzal Acoustic Echo", detail: "Stepped stone risers transform sharp handclaps into musical bird-like frequency chirps." },
        { title: "El Caracol Observatory", detail: "A spiral-stair tower aligned narrow viewing windows with Venus rising and setting points." }
      ],
      glossary: [
        { term: "Equinox", def: "The two days each year (March and September) when day and night are nearly equal in length worldwide." },
        { term: "Cenote", def: "A natural limestone sinkhole filled with fresh groundwater — vital water sources across the Yucatan." },
        { term: "Observatory", def: "A structure designed for tracking stars, planets, solstices, and seasonal sky cycles." }
      ],
      timeline: [
        { year: "c. 600 CE", event: "Chichen Itza expands as a major Maya ceremonial and trade hub." },
        { year: "c. 850–1000 CE", event: "Temple of Kukulcan and the Great Ball Court are built." },
        { year: "1988", event: "Designated a UNESCO World Heritage Site for Maya architecture and astronomy." }
      ],
      quiz: {
        question: "What do the four staircases (91 steps each) plus the top platform of El Castillo add up to?",
        options: [
          "180 lunar cycles",
          "260 ritual weeks",
          "365 days in a solar year",
          "400 years in a Maya baktun"
        ],
        correct: 2,
        explanation: "4 × 91 = 364 steps, plus 1 top platform equals 365 — representing the days of the solar year."
      }
    },
    {
      id: "great-wall",
      name: "Great Wall of China",
      location: "Northern China",
      country: "China",
      region: "East Asia",
      era: "Ancient",
      yearLabel: "220 BCE – 1644 CE",
      yearSort: -220,
      civilization: "Qin to Ming Dynasties",
      style: "Mountain Ridge Fortification",
      unescoYear: 1987,
      gradeBand: "Grades 4–12",
      readTime: "4 min",
      image: "assets/images/great-wall.jpg",
      accent: "#a8523d",
      mapCoords: { x: 800, y: 170 },
      summary: "Over 21,000 kilometers of stone walls and watchtowers built across mountains to guard borders and send smoke signals.",
      easyExplain: "In simple words: Different Chinese rulers built and joined thousands of kilometers of walls and towers over 2,000 years to guard trade routes and send fast smoke alerts.",
      story: [
        "The Great Wall is not just one wall — it is a huge system of walls, forts, and watchtowers built by several Chinese dynasties over nearly 2,000 years.",
        "Besides guarding northern borders and Silk Road traders, soldiers used the towers like a fast messaging system — sending smoke signals by day and fire beacons by night.",
        "Later builders even mixed cooked sticky rice soup into their lime mortar, making a super-strong natural glue!"
      ],
      whyItMatters: "It helps us understand how geography, trade routes like the Silk Road, and early science shaped East Asia.",
      secretFact: "Contrary to popular myth, you CANNOT easily see the Great Wall from the Moon with your eyes — it is very long, but only as wide as a two-lane road!",
      architecture: [
        { title: "Sticky-Rice Mortar", detail: "Amylopectin from cooked glutinous rice bonded calcium carbonate into an ultra-durable flexible mortar." },
        { title: "Beacon Smoke Relays", detail: "Elevated watchtowers signaled alerts swiftly along mountain crests using fire and smoke codes." },
        { title: "Local Material Adaptation", detail: "Builders used packed earth in deserts, granite on cliffs, and kiln-fired bricks near capitals." },
        { title: "Stepped Ridge Drainage", detail: "Stone spouts channeled mountain rainwater cleanly off the paved wall walkways." }
      ],
      glossary: [
        { term: "Silk Road", def: "An ancient network of trade routes linking East Asia, South Asia, the Middle East, and the Mediterranean." },
        { term: "Beacon Tower", def: "A raised fortification built to spot movement and transmit visual signals across long distances." },
        { term: "Rammed Earth", def: "An ancient building method compressing damp soil and gravel inside wooden frames until rock-hard." }
      ],
      timeline: [
        { year: "c. 220 BCE", event: "Emperor Qin Shi Huang links earlier regional walls into a unified northern frontier." },
        { year: "c. 130 BCE", event: "Han Dynasty extends earthen watchtowers west to guard Silk Road caravans." },
        { year: "1368–1644 CE", event: "Ming Dynasty builds the iconic brick-and-stone mountain sections visited today." }
      ],
      quiz: {
        question: "What surprising kitchen ingredient made Ming Dynasty Great Wall mortar exceptionally strong?",
        options: [
          "Olive oil and sea salt",
          "Sticky rice soup mixed with lime",
          "Crushed seashells and honey",
          "Fermented tea leaves"
        ],
        correct: 1,
        explanation: "Ming builders blended cooked sticky rice soup into lime mortar, producing a strong, water-resistant adhesive."
      }
    },
    {
      id: "himeji-castle",
      name: "Himeji Castle",
      location: "Hyogo Prefecture, Japan",
      country: "Japan",
      region: "East Asia",
      era: "Early Modern",
      yearLabel: "1609 CE",
      yearSort: 1609,
      civilization: "Edo-Period Japan",
      style: "Wooden Castle Keep & Plaster",
      unescoYear: 1993,
      gradeBand: "Grades 5–12",
      readTime: "3 min",
      image: "assets/images/himeji-castle.jpg",
      accent: "#5e748a",
      mapCoords: { x: 866, y: 184 },
      summary: "Japan's 'White Heron Castle,' coated in fireproof white plaster with clever maze paths.",
      easyExplain: "In simple words: This graceful white wooden castle looks like a flying bird, uses thick white plaster to stop fires, and hides secret extra floors inside.",
      story: [
        "Finished in 1609, Himeji Castle is Japan's best-preserved wooden castle, famous for its bright white walls and curving roofs.",
        "The white color is actually thick lime plaster (shikkui) that protects the wooden building from rain and fire.",
        "Its winding uphill paths and narrow gates work like a puzzle to slow down anyone trying to attack."
      ],
      whyItMatters: "It shows how wooden buildings can stay strong against earthquakes, weather, and fire while looking peaceful and graceful.",
      secretFact: "From outside, Himeji looks like it has 5 stories — but inside there are 6 floors plus a hidden basement!",
      architecture: [
        { title: "Shikkui Fireproof Plaster", detail: "White lime plaster made with seaweed paste and hemp fibers shielded wooden timbers from fire." },
        { title: "Giant Timber Pillars", detail: "Two massive cypress tree trunks anchor the entire keep vertically to absorb earthquake sway." },
        { title: "Labyrinthine Approach", detail: "Spiraling moats, hairpin turns, and fake gates turned the hillside into a strategic maze." },
        { title: "Curved Stone Fans", detail: "Broad swooping dry-stone bases widen smoothly near the bottom to spread weight evenly." }
      ],
      glossary: [
        { term: "Shikkui", def: "Traditional Japanese white lime plaster blended with fibers and seaweed extract for weather and fire protection." },
        { term: "Keep (Tenshu)", def: "The tallest fortified central tower inside a Japanese castle complex." },
        { term: "Edo Period", def: "An era of Japanese history (1603–1868) marked by stability, urban crafts, and castle towns." }
      ],
      timeline: [
        { year: "1346", event: "An early hilltop fort is first raised at Himeji." },
        { year: "1609", event: "Ikeda Terumasa completes the soaring white castle keep seen today." },
        { year: "1993", event: "Himeji Castle becomes one of Japan's first UNESCO World Heritage Sites." }
      ],
      quiz: {
        question: "Why is Himeji Castle covered in thick white shikkui plaster?",
        options: [
          "To reflect sunlight as a lighthouse for ships",
          "To protect its wooden structure from fire and weather",
          "To hide gold leaf painted underneath",
          "Because stone quarries had run empty"
        ],
        correct: 1,
        explanation: "The white lime plaster acts as a fire-resistant and weatherproof coat protecting Himeji's intricate wooden frame."
      }
    },
    {
      id: "angkor-wat",
      name: "Angkor Wat",
      location: "Siem Reap, Cambodia",
      country: "Cambodia",
      region: "Southeast Asia",
      era: "Medieval",
      yearLabel: "c. 1150 CE",
      yearSort: 1150,
      civilization: "Khmer Empire",
      style: "Khmer Lotus-Tower Temple",
      unescoYear: 1992,
      gradeBand: "Grades 6–12",
      readTime: "4 min",
      image: "assets/images/angkor-wat.svg",
      accent: "#9e6b4f",
      mapCoords: { x: 778, y: 263 },
      summary: "The world's largest religious monument, kept steady by a giant water moat around it.",
      easyExplain: "In simple words: Angkor Wat has five lotus-shaped stone towers and long carved picture walls. Its huge water moat isn't just pretty — it keeps the soft ground damp so the heavy towers never sink.",
      story: [
        "Built in the 1100s under King Suryavarman II, Angkor Wat covers more than 160 hectares, making it the largest religious monument in the world.",
        "Its five stone towers are shaped like lotus buds and surrounded by a huge rectangular water moat. That water keeps the sandy soil steady underneath so the heavy towers don't crack or tilt.",
        "Long carved stone walls tell stories of daily life, festivals, and ancient legends."
      ],
      whyItMatters: "Angkor Wat shows how ancient builders combined storytelling art with smart water control.",
      secretFact: "The moat holds about 5 billion liters of water — acting like a giant cushion that keeps the ground steady all year round!",
      architecture: [
        { title: "Stabilizing Hydraulic Moat", detail: "Keeps soil damp beneath heavy sandstone foundations so structures don't settle unevenly." },
        { title: "800-Meter Bas-Relief Gallery", detail: "Continuous carved panels unfold epics, royal processions, and daily Khmer life." },
        { title: "Five Lotus Towers", detail: "Arranged in a symmetrical quincunx pattern symbolizing cosmic balance." },
        { title: "Laterite Core Blocks", detail: "Iron-rich porous blocks form hidden strong foundations beneath carved outer sandstone." }
      ],
      glossary: [
        { term: "Bas-Relief", def: "Shallow carving raised slightly from a flat stone wall so scenes catch dramatic raking sunlight." },
        { term: "Groundwater Table", def: "The underground depth where soil and rock become naturally saturated with water." },
        { term: "Quincunx", def: "A five-point geometric arrangement with four corner elements around a central fifth peak." }
      ],
      timeline: [
        { year: "c. 1113 CE", event: "King Suryavarman II launches construction of Angkor Wat." },
        { year: "c. 1150 CE", event: "Main sandstone towers, moats, and long story galleries are finished." },
        { year: "1992", event: "Entire Angkor Archaeological Park becomes a UNESCO World Heritage Site." }
      ],
      quiz: {
        question: "What essential hidden engineering role does Angkor Wat's giant moat perform?",
        options: [
          "It powers water wheels for grinding grain",
          "It stabilizes underground moisture so the soil doesn't crack or sink",
          "It carries ocean trade ships directly to the temple steps",
          "It collects snowmelt from mountain glaciers"
        ],
        correct: 1,
        explanation: "The moat maintains steady groundwater levels beneath the sandy soil, preventing the heavy sandstone towers from shifting during dry seasons."
      }
    },
    {
      id: "djenne-mosque",
      name: "Great Mosque of Djenne",
      location: "Djenne, Mali",
      country: "Mali",
      region: "Africa",
      era: "Early Modern",
      yearLabel: "1907 CE (13th c. origin)",
      yearSort: 1907,
      civilization: "Sahelian / Mali Heritage",
      style: "Sudano-Sahelian Adobe",
      unescoYear: 1988,
      gradeBand: "Grades 5–12",
      readTime: "4 min",
      image: "assets/images/djenne-mosque.jpg",
      accent: "#b77a3f",
      mapCoords: { x: 472, y: 263 },
      summary: "The world's largest mudbrick building, cared for every year by the whole town during a joyful festival.",
      easyExplain: "In simple words: People built this giant mosque out of sun-dried mud bricks that keep the inside cool in the desert heat. Every spring, the whole town gathers with music to put fresh mud plaster on the walls.",
      story: [
        "Standing in the town square of Djenne in Mali, the Great Mosque is the biggest mudbrick (adobe) building on Earth. The first mosque here dates back to the 1200s.",
        "Thick mud walls act like natural air conditioning: they block the blazing daytime heat so the inside stays cool.",
        "Every spring, the town holds the Crépissage festival — neighbors play music, mix smooth river mud, and climb the wooden beams sticking out of the walls to coat the building fresh."
      ],
      whyItMatters: "It shows that eco-friendly earth buildings can cool homes naturally and bring a whole community together.",
      secretFact: "The wooden poles sticking out of the walls aren't just for looks — they act as built-in ladders for the yearly mud-plastering festival!",
      architecture: [
        { title: "Toron Built-in Scaffolding", detail: "Palm-wood beams protrude permanently through the mudbrick walls for safe annual maintenance." },
        { title: "Passive Thermal Walls", detail: "Massive adobe walls buffer harsh desert heat swings without electricity." },
        { title: "Ceramic Roof Vents", detail: "Removable clay caps allow rising warm air to escape while sealing out sudden rains." },
        { title: "Living Crépissage Care", detail: "An entire town renews the smooth earthen plaster together every single year." }
      ],
      glossary: [
        { term: "Adobe / Mudbrick", def: "Building bricks crafted from sun-dried clay, sand, water, and natural straw or rice husks." },
        { term: "Toron", def: "Wooden palm beams set into Sudano-Sahelian walls to strengthen structure and act as climbing scaffolding." },
        { term: "Crépissage", def: "The celebrated annual community festival of replastering Djenne's Great Mosque." }
      ],
      timeline: [
        { year: "c. 1200s", event: "First Great Mosque of Djenne is constructed in the prosperous trade city." },
        { year: "1907", event: "Present monumental mudbrick mosque is rebuilt by local master mason Ismaila Traoré." },
        { year: "1988", event: "Old Towns of Djenne inscribed on the UNESCO World Heritage List." }
      ],
      quiz: {
        question: "What practical purpose do the protruding wooden toron beams serve on the Great Mosque of Djenne?",
        options: [
          "Holding rainwater pipes high off the plaza",
          "Acting as built-in scaffolding for the annual replastering festival",
          "Supporting fabric sails during sandstorms",
          "Hanging bronze signal bells"
        ],
        correct: 1,
        explanation: "During the yearly Crépissage festival, community members climb the toron beams like built-in ladders to replaster the walls."
      }
    }
  ],

  matchPairs: [
    { id: "m1", a: "Taj Mahal", b: "Charbagh garden & outward minarets" },
    { id: "m2", a: "Brihadeeswarar Temple", b: "Mortar-free granite vimana tower" },
    { id: "m3", a: "Great Pyramid of Giza", b: "Aligned to compass within 0.05°" },
    { id: "m4", a: "Petra", b: "Carved top-down into canyon cliffs" },
    { id: "m5", a: "The Colosseum", b: "76 radial gates & hypogeum lifts" },
    { id: "m6", a: "Parthenon", b: "Entasis curves beat optical illusions" },
    { id: "m7", a: "Machu Picchu", b: "60% hidden gravel drainage" },
    { id: "m8", a: "Chichen Itza", b: "365 steps & equinox serpent shadow" },
    { id: "m9", a: "Great Wall of China", b: "Sticky-rice lime mortar & beacons" },
    { id: "m10", a: "Himeji Castle", b: "Fireproof white shikkui plaster" },
    { id: "m11", a: "Angkor Wat", b: "5-billion-liter stabilizing moat" },
    { id: "m12", a: "Great Mosque of Djenne", b: "Annual Crépissage mud festival" }
  ],

  extraQuiz: [
    {
      siteId: "taj-mahal",
      question: "What is the name of the marble gemstone inlay craft used across the Taj Mahal?",
      options: ["Entasis", "Pietra Dura", "Shikkui", "Crépissage"],
      correct: 1,
      explanation: "Pietra dura fits polished semi-precious stones seamlessly inside carved white marble."
    },
    {
      siteId: "chichen-itza",
      question: "Clapping in front of El Castillo at Chichen Itza produces an echo resembling which bird?",
      options: ["Bald eagle", "Quetzal bird", "Blue heron", "Peacock"],
      correct: 1,
      explanation: "Its stepped stone staircase echoes back a chirping frequency remarkably like a quetzal bird."
    },
    {
      siteId: "petra",
      question: "What is the dramatic narrow canyon that forms the main entrance into Petra called?",
      options: ["The Siq", "The Hypogeum", "The Vimana", "The Acropolis"],
      correct: 0,
      explanation: "Visitors walk through the winding 1.2 km sandstone gorge known as the Siq before reaching Al-Khazneh."
    },
    {
      siteId: "great-wall",
      question: "True or false: The Great Wall of China is easily visible from the Moon with the naked eye.",
      options: ["True — it shines white from space", "False — it is long but far too narrow to spot unaided", "True — only during winter snow", "True — astronauts track it at night"],
      correct: 1,
      explanation: "That's a common myth! Though over 21,000 km long, the wall is only a few meters wide — like spotting a hair from miles away."
    },
    {
      siteId: "machu-picchu",
      question: "What astronomical feature at Machu Picchu acted as a solstice sundial?",
      options: ["Toron", "Intihuatana", "Velarium", "Charbagh"],
      correct: 1,
      explanation: "The carved granite Intihuatana ('hitching post of the sun') tracked solstices and seasonal calendars."
    },
    {
      siteId: "himeji-castle",
      question: "How many interior floors are hidden inside Himeji Castle's 5-story exterior?",
      options: ["4 floors", "5 floors", "6 floors plus a basement", "9 floors"],
      correct: 2,
      explanation: "Himeji deceives observers: it looks five stories tall outside but contains six interior floors plus a basement."
    }
  ],

  gradeCurricula: {
    "Primary (Grades 1–4)": {
      shortLabel: "Grades 1–4",
      track: "Young Explorers Track",
      headline: "Stories, Wonders & Living Traditions",
      intro: "Simple, exciting culture and heritage essentials for young students — discover famous buildings, festivals, music, and why we take care of our past.",
      examTip: "Remember: heritage is like a treasure chest passed from grandparents to you — monuments, stories, songs, and food all count!",
      dailyQuote: "Every old building has a story to tell if we stop and listen closely.",
      recommendedSites: ["great-pyramid", "taj-mahal", "great-wall", "chichen-itza"],
      pillars: [
        { num: "01", title: "What Is Culture?", summary: "The way people live, celebrate festivals, cook traditional food, speak languages, and share art and music." },
        { num: "02", title: "Famous Wonders", summary: "Huge stone pyramids, white marble palaces, and winding mountain walls built by clever people long ago." },
        { num: "03", title: "Respect & Care", summary: "Why we never write on monument walls, keep historic parks clean, and listen politely to elders' stories." },
        { num: "04", title: "Fun Memory Game", summary: "Learn faster by matching each monument picture with its cool secret fact in the Match Game." }
      ],
      quickTopics: ["Festivals & Traditions", "Wonders of the World", "Keeping Monuments Clean", "Folk Music & Stories"],
      primaryAction: { label: "Play Match Game", tab: "match" }
    },
    "Middle School (Grades 5–8)": {
      shortLabel: "Grades 5–8",
      track: "Junior Historians Track",
      headline: "Civilizations, Engineering & Global Heritage",
      intro: "Core school heritage essentials connecting geography, timelines, ancient engineering breakthroughs, and UNESCO World Heritage conservation.",
      examTip: "Map tip: always link a monument to its river, mountain, or trade route — geography explains how and why it was built!",
      dailyQuote: "Heritage connects our geography classrooms with the brilliant builders who stood here centuries before us.",
      recommendedSites: ["brihadeeswarar-temple", "petra", "colosseum", "machu-picchu"],
      pillars: [
        { num: "01", title: "Ancient Civilizations", summary: "Compare how Egypt, Rome, Greece, China, the Chola Dynasty, and the Inca solved climate and building challenges." },
        { num: "02", title: "Smart Engineering", summary: "Mortar-free granite joints, sticky-rice lime mortar, underground drainage beds, and desert rainwater dams." },
        { num: "03", title: "UNESCO Protection", summary: "How nations cooperate to shield endangered historic sites from weathering, pollution, and mass tourism." },
        { num: "04", title: "Timeline Mastery", summary: "Order key eras cleanly: Ancient (pre-500 BCE), Classical, Medieval Golden Age, and Early Modern." }
      ],
      quickTopics: ["Water Engineering", "Trade & Silk Road", "UNESCO World Heritage", "Ancient Astronomy"],
      primaryAction: { label: "Open World Atlas", tab: "map" }
    },
    "High School (Grades 9–12)": {
      shortLabel: "Grades 9–12",
      track: "Heritage Scholars Track",
      headline: "Architecture, Culture & Saving Our Past",
      intro: "Clear, exam-ready lessons in simple English — understand building styles, how cultures shared ideas, and how we protect old monuments.",
      examTip: "Easy essay trick: 1) Name one building feature, 2) Explain how it works in simple words, 3) Tell why it helped people.",
      dailyQuote: "Every old building is like an open storybook showing how people lived, thought, and solved problems.",
      recommendedSites: ["parthenon", "angkor-wat", "taj-mahal", "himeji-castle"],
      pillars: [
        { num: "01", title: "Building Styles", summary: "Spot key styles easily: Greek columns, Mughal gardens, South Indian stone towers, Khmer lotus towers, and African mudbrick." },
        { num: "02", title: "Sharing Ideas", summary: "See how traders and travelers shared building ideas across countries — like Greek columns inspiring Petra in Jordan." },
        { num: "03", title: "Nature-Friendly Design", summary: "Learn how mud walls keep Djenne cool, water moats steady Angkor Wat, and loose-fit stones keep Machu Picchu safe." },
        { num: "04", title: "Easy Exam Notes", summary: "Save clear study points in Field Notes and copy ready-made citations for school projects." }
      ],
      quickTopics: ["Building Styles", "Shared Ideas", "Earthquake Safety", "Easy Exam Notes"],
      primaryAction: { label: "Start 10-Question Exam", tab: "quiz" }
    },
    "College / University": {
      shortLabel: "College",
      track: "Research Fellows Track",
      headline: "Smart Materials, Community Care & History",
      intro: "Easy-to-read comparisons of ancient building materials, local community care, sky-watching, and water planning.",
      examTip: "Great comparison: Contrast heavy stone temples (Brihadeeswarar, Giza) with living mudbrick care in Djenne.",
      dailyQuote: "Saving heritage does not mean locking the past away — it means keeping it alive and useful for people today.",
      recommendedSites: ["djenne-mosque", "angkor-wat", "parthenon", "petra"],
      pillars: [
        { num: "01", title: "Clever Materials", summary: "See how sticky-rice glue, interlocking granite, Roman concrete, and sun-dried mud bricks last for centuries." },
        { num: "02", title: "Town Teamwork", summary: "Look at how local townspeople still come together every year to care for and repair monuments like Djenne." },
        { num: "03", title: "Sun & Star Maps", summary: "See how builders lined up Chichen Itza, Angkor Wat, and Giza with the sun and stars." },
        { num: "04", title: "Simple Research Notes", summary: "Keep clean notes in your Journal and download a neat summary for class presentations." }
      ],
      quickTopics: ["Smart Materials", "Town Teamwork", "Sun & Stars", "Water Planning"],
      primaryAction: { label: "Open My Journal", tab: "journal" }
    },
    "Educator / Teacher": {
      shortLabel: "Educator",
      track: "Classroom Guide Track",
      headline: "Structured Heritage Lessons for Every Classroom",
      intro: "Quick-launch teaching prompts, discussion starters, vocabulary drills, and cross-grade heritage activities ready for interactive classes.",
      examTip: "Warm-up idea: project the World Atlas and ask students to guess which continent used mudbrick vs. granite before opening lessons.",
      dailyQuote: "Students remember heritage best when they move from reading dates to questioning how real people built the extraordinary.",
      recommendedSites: ["taj-mahal", "brihadeeswarar-temple", "colosseum", "djenne-mosque"],
      pillars: [
        { num: "01", title: "Discussion Starters", summary: "Ask: 'How did builders move 80-ton stones without cranes?' or 'Why does Angkor Wat need a giant moat?'" },
        { num: "02", title: "Multi-Modal Learning", summary: "Pair visual artwork, audio narration, tactile flashcards, and quiz streaks for diverse student learning speeds." },
        { num: "03", title: "Assessment Ready", summary: "Use Quick 5 warm-ups, Full 10 exams, and per-site quizzes to check comprehension in under 5 minutes." },
        { num: "04", title: "Grade Differentiation", summary: "Switch the Home Page grade filter live on screen to adapt vocabulary and depth for any class level." }
      ],
      quickTopics: ["Lesson Warm-Ups", "Group Debates", "Audio Read-Aloud", "Quick Assessments"],
      primaryAction: { label: "Launch Quiz Lab", tab: "quiz" }
    }
  },

  aiMoods: [
    {
      id: "curious",
      label: "Curious",
      tagline: "Surprise me with cool secrets",
      message: "Let's spark your curiosity with hidden engineering tricks and myth-busting stories from around the world.",
      actionLabel: "Explore a Secret Story",
      targetType: "lesson",
      siteId: "petra"
    },
    {
      id: "focused",
      label: "Focused",
      tagline: "Deep study & field notes",
      message: "Great headspace for deep learning. Read an architectural breakdown and jot down 3 key exam points in Field Notes.",
      actionLabel: "Open Brihadeeswarar Lesson",
      targetType: "lesson",
      siteId: "brihadeeswarar-temple"
    },
    {
      id: "exam",
      label: "Exam Prep",
      tagline: "Fast active recall & quizzes",
      message: "Let's sharpen memory quickly: test yourself with high-yield questions and review any missed explanations immediately.",
      actionLabel: "Start Quick Quiz",
      targetType: "quiz",
      mode: "quick"
    },
    {
      id: "playful",
      label: "Playful",
      tagline: "Learn through mini-games",
      message: "Keep studying light and engaging! Match iconic monuments to their signature engineering secrets and earn +60 XP.",
      actionLabel: "Launch Match Game",
      targetType: "tab",
      tab: "match"
    },
    {
      id: "calm",
      label: "Calm / Listen",
      tagline: "Audio narration & timelines",
      message: "Rest your eyes and listen. Open Angkor Wat and tap 'Listen to Lesson' for a calm guided narration.",
      actionLabel: "Listen to Angkor Wat",
      targetType: "lesson",
      siteId: "angkor-wat"
    },
    {
      id: "flash",
      label: "Quick Revision",
      tagline: "Flip through flashcards",
      message: "Short on time? Flip through your 3D flashcard deck using Space and Arrow keys to lock in core facts.",
      actionLabel: "Open Flashcards",
      targetType: "tab",
      tab: "flashcards"
    }
  ],

  stdHighlights: {
    "Std 1": "My Home, Family Festivals & Clean Surroundings",
    "Std 2": "Local Heritage, Traditional Clothes & Folk Songs",
    "Std 3": "National Monuments, Maps & Early Stories",
    "Std 4": "Wonders of India & the World, Rivers & Heritage Care",
    "Std 5": "Early Civilizations, Pyramids & Ancient Trade Routes",
    "Std 6": "Ancient Empires: Egypt, Greece, Rome & Chola Art",
    "Std 7": "Medieval Golden Age: Temples, Forts & Architecture",
    "Std 8": "Cultural Synthesis, Museums & Heritage Preservation",
    "Std 9": "World History Revolutions, Heritage & Civic Identity",
    "Std 10": "Board Exam Focus: Heritage, Culture & Conservation",
    "Std 11": "Architectural History, Archaeology & World Civilizations",
    "Std 12": "Comparative Historiography, UNESCO Policy & Research"
  },

  videoLessons: [
    {
      id: "vid-taj",
      siteId: "taj-mahal",
      title: "How Symmetry & Pietra Dura Shaped the Taj Mahal",
      duration: "03:20",
      level: "Std 4–12",
      thumb: "assets/images/taj-mahal.jpg",
      easySummary: "See how a four-part charbagh garden, tilted minarets, and gemstone inlays work together like a textbook diagram.",
      youtubeQuery: "https://www.youtube.com/results?search_query=Taj+Mahal+architecture+explained+for+students"
    },
    {
      id: "vid-giza",
      siteId: "great-pyramid",
      title: "Building the Great Pyramid Without Modern Cranes",
      duration: "04:05",
      level: "Std 4–10",
      thumb: "assets/images/great-pyramid.svg",
      easySummary: "Visual walkthrough of Nile stone barges, relieving chambers, and compass alignment in Ancient Egypt.",
      youtubeQuery: "https://www.youtube.com/results?search_query=Great+Pyramid+of+Giza+explained+for+students"
    },
    {
      id: "vid-chola",
      siteId: "brihadeeswarar-temple",
      title: "Brihadeeswarar Temple: Mortar-Free Granite Genius",
      duration: "03:45",
      level: "Std 5–12",
      thumb: "assets/images/brihadeeswarar-temple.svg",
      easySummary: "Easy textbook explanation of interlocking granite blocks and the famous 80-ton capstone.",
      youtubeQuery: "https://www.youtube.com/results?search_query=Brihadeeswarar+temple+architecture+explained+for+students"
    },
    {
      id: "vid-petra",
      siteId: "petra",
      title: "Petra: How a Desert City Carved Cliffs & Saved Rainwater",
      duration: "03:50",
      level: "Std 5–12",
      thumb: "assets/images/petra.jpg",
      easySummary: "Step inside the Siq canyon to understand top-down carving and Nabataean ceramic water pipes.",
      youtubeQuery: "https://www.youtube.com/results?search_query=Petra+Jordan+water+engineering+for+students"
    },
    {
      id: "vid-colosseum",
      siteId: "colosseum",
      title: "Inside the Colosseum: Rome's First Modern Stadium",
      duration: "03:15",
      level: "Std 5–12",
      thumb: "assets/images/colosseum.svg",
      easySummary: "Discover concrete arches, 76 numbered exits, and hidden underground stage lifts.",
      youtubeQuery: "https://www.youtube.com/results?search_query=Roman+Colosseum+engineering+for+students"
    },
    {
      id: "vid-machu",
      siteId: "machu-picchu",
      title: "Machu Picchu: Earthquake-Proof Inca Mountain Engineering",
      duration: "03:40",
      level: "Std 5–12",
      thumb: "assets/images/machu-picchu.jpg",
      easySummary: "Simple visual guide to terraced farming and the hidden gravel drainage layers beneath the ruins.",
      youtubeQuery: "https://www.youtube.com/results?search_query=Machu+Picchu+Inca+engineering+for+students"
    }
  ],

  mythFacts: [
    {
      statement: "The Great Wall of China is easily visible from the Moon with the naked eye.",
      answer: "Myth",
      explanation: "Although over 21,000 km long, the Wall is only as wide as a two-lane road — far too narrow to spot unaided from the Moon."
    },
    {
      statement: "The Taj Mahal's four corner minarets tilt slightly outward on purpose.",
      answer: "Fact",
      explanation: "Mughal engineers angled them outward so that in an earthquake, the towers would fall away from the central mausoleum."
    },
    {
      statement: "Al-Khazneh ('The Treasury') in Petra was built to store a secret king's gold bank.",
      answer: "Myth",
      explanation: "Despite its nickname, archaeologists believe Al-Khazneh was actually carved as a monumental royal tomb."
    },
    {
      statement: "Clapping in front of El Castillo at Chichen Itza produces an echo like a quetzal bird.",
      answer: "Fact",
      explanation: "The stepped risers reflect sound waves in a chirping pattern remarkably similar to the sacred quetzal bird."
    },
    {
      statement: "Nearly 60% of the engineering work at Machu Picchu is hidden underground.",
      answer: "Fact",
      explanation: "Giant gravel and stone drainage layers lie beneath the citadel to stop mountain rain from triggering landslides."
    },
    {
      statement: "The Parthenon in Athens was originally plain white marble with zero paint.",
      answer: "Myth",
      explanation: "Scientific trace analysis proves classical Greek temples shone brightly in blues, reds, and gold accents!"
    }
  ],

  badges: [
    { id: "first-step", title: "First Footstep", icon: "compass", desc: "Mark your first heritage site as learned.", check: (s) => s.learned.length >= 1 },
    { id: "bookmark-keeper", title: "Archivist", icon: "bookmark", desc: "Bookmark 3 sites to your reading list.", check: (s) => s.bookmarks.length >= 3 },
    { id: "world-traveler", title: "World Traveler", icon: "globe", desc: "Learn sites across 3 different regions.", check: (s, data) => {
      const regions = new Set(s.learned.map(id => (data.sites.find(x => x.id === id) || {}).region).filter(Boolean));
      return regions.size >= 3;
    }},
    { id: "note-taker", title: "Field Notetaker", icon: "feather", desc: "Save personal reflection notes on 2 sites.", check: (s) => Object.values(s.notes).filter(v => v && v.trim().length > 0).length >= 2 },
    { id: "quiz-whiz", title: "Quiz Scholar", icon: "award", desc: "Score 80% or higher on a Quiz Lab round.", check: (s) => s.bestQuizPct >= 80 },
    { id: "card-master", title: "Memory Keeper", icon: "layers", desc: "Master at least 5 flashcards.", check: (s) => s.masteredCards.length >= 5 },
    { id: "match-pro", title: "Pattern Finder", icon: "spark", desc: "Complete a Heritage Match challenge.", check: (s) => s.matchWins >= 1 },
    { id: "curator", title: "Junior Curator", icon: "crown", desc: "Reach 600 XP or learn 6 heritage sites.", check: (s) => s.xp >= 600 || s.learned.length >= 6 }
  ]
};
