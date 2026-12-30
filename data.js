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
      clearSteps: [
        "What it is: A white marble monument in Agra built in 1653 CE.",
        "How it stays safe: The four tall corner towers tilt slightly outward away from the tomb.",
        "Remember for exams: Famous for mirror balance (symmetry), Charbagh 4-part garden, and Pietra Dura gemstone flowers."
      ],
      story: [
        "In 1632, Emperor Shah Jahan started building the Taj Mahal to honor his wife, Mumtaz Mahal. About 20,000 skilled workers, artists, and builders worked together for over 20 years.",
        "The white marble building sits inside a big four-part garden with long water pools. The water reflects the dome like a giant mirror, turning pink in the morning, bright white at noon, and golden at sunset.",
        "Smart builders tilted the four tall corner towers (minarets) slightly outward. If an earthquake ever hits, the towers will fall away from the main tomb instead of crashing onto it."
      ],
      whyItMatters: "It shows how art, math, gardens, and smart safety design can come together in one peaceful monument.",
      secretFact: "The black letters carved high up on the doorway are actually bigger than the ones at the bottom — so from the ground, every letter looks the exact same size!",
      architecture: [
        { title: "Double Onion Dome", detail: "There is a tall outer marble dome on top and a lower inner ceiling inside, making the room sound calm and balanced." },
        { title: "Pietra Dura (Stone Flowers)", detail: "Colorful shiny stones like jade and jasper are fitted neatly into carved marble to make flower designs." },
        { title: "Outward-Leaning Towers", detail: "The four tall corner towers tilt slightly outward so they fall away from the main building in an earthquake." },
        { title: "Four-Part Water Garden", detail: "Long pools divide the garden into four equal squares, reflecting the white building like a mirror." }
      ],
      glossary: [
        { term: "Charbagh", def: "A square garden split into four equal parts by walkways and water pools." },
        { term: "Pietra Dura", def: "The art of pressing colorful polished stones smoothly into white marble like a puzzle." },
        { term: "Mausoleum", def: "A grand building made to honor and remember someone who passed away." }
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
      clearSteps: [
        "What it is: A 66-meter granite temple in Thanjavur built by King Rajaraja Chola I in 1010 CE.",
        "How it stays strong: Stones lock together like puzzle pieces with zero cement.",
        "Remember for exams: Has an 80-ton top stone and Tamil wall carvings about Chola art and life."
      ],
      story: [
        "King Rajaraja Chola I built the Brihadeeswarar Temple in just seven years. Its main tower rises 66 meters high above the flat fields of Thanjavur in South India.",
        "What makes it amazing is that builders used zero cement or glue. They cut hard granite stones so neatly that the blocks lock together by their own weight — even though they had to carry over 130,000 tons of stone from faraway hills.",
        "The stone walls are also covered in neat Tamil writing that tells us about dancers, musicians, artists, and daily life in old South India."
      ],
      whyItMatters: "It proves that ancient builders in South India could raise giant, long-lasting buildings using clever stone shapes instead of cement.",
      secretFact: "At the very top sits one giant carved stone weighing about 80 tons — workers likely rolled it up a gentle 6-kilometer dirt ramp to place it there!",
      architecture: [
        { title: "Glue-Free Granite Blocks", detail: "Heavy granite stones are cut so neatly that they lock together by their own weight — no cement needed." },
        { title: "66-Meter Tall Tower", detail: "The stepped stone tower narrows gently in 13 layers so it stays steady and balanced." },
        { title: "Stone Wall Records", detail: "Old Tamil writing carved into the walls tells us about dancers, music, and village life 1,000 years ago." },
        { title: "Giant Nandi Statue", detail: "A huge bull statue carved out of one single stone sits facing the main temple door." }
      ],
      glossary: [
        { term: "Vimana", def: "The tall stepped stone tower built right above the main inner room of a South Indian temple." },
        { term: "Monolith", def: "A large statue or block carved out of one single piece of stone." },
        { term: "Dravidian Style", def: "Traditional South Indian temple building style with tall layered towers and pillared halls." }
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
      clearSteps: [
        "What it is: A 4,500-year-old stone pyramid in Egypt built for Pharaoh Khufu.",
        "How it works: Built from 2.3 million stone blocks with empty rooms inside to spread out heavy weight.",
        "Remember for exams: Tallest human building for nearly 3,800 years and aligned with true North, South, East, West."
      ],
      story: [
        "Built for King (Pharaoh) Khufu around 2560 BCE, the Great Pyramid was 146.6 meters tall. It stayed the tallest building on Earth for nearly 3,800 years!",
        "Historians found out that it was built by thousands of skilled workers, stone cutters, boat crews, and cooks who lived in a nearby town with bakeries and doctors.",
        "Long ago, smooth white limestone covered the outside so it shone brightly in the desert sun."
      ],
      whyItMatters: "It shows how people 4,500 years ago planned huge projects, moved heavy rocks on river boats, and measured angles with great care.",
      secretFact: "The four sides of the pyramid point almost straight to true North, South, East, and West — even more accurately than many modern buildings!",
      architecture: [
        { title: "2.3 Million Stone Blocks", detail: "Most limestone blocks weigh about as much as a small car (2.5 tons), and inside granite beams weigh up to 80 tons." },
        { title: "Weight-Saving Rooms", detail: "Five stacked empty spaces above the King's Room spread out the crushing weight of the stones above." },
        { title: "True Compass Sides", detail: "Builders used the stars and water channels to line up the base neatly with North, South, East, and West." },
        { title: "Missing White Cover", detail: "Smooth shiny white limestone once covered the whole outside, glowing in the desert sun." }
      ],
      glossary: [
        { term: "Old Kingdom", def: "An early time in ancient Egypt (around 2686–2181 BCE) famous for building the great pyramids." },
        { term: "Cardinal Directions", def: "The four main directions on a compass: North, South, East, and West." },
        { term: "Relieving Chamber", def: "A hidden empty space built above a room to take pressure off the ceiling." }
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
      clearSteps: [
        "What it is: A desert city in Jordan carved straight into rose-red rock cliffs.",
        "How it survived: Nabataean builders used stone dams, clay water pipes, and underground tanks to save rainwater.",
        "Remember for exams: Entered through the narrow Siq canyon; famous for top-down cliff carving."
      ],
      story: [
        "Hidden behind a narrow rocky path called the Siq, Petra was the busy home of the Nabataeans — smart desert traders who sold spices, silk, and perfumes.",
        "Instead of building with bricks from the ground up, artists carved whole buildings from the top down straight into the pink sandstone cliffs.",
        "Because Petra is in a dry desert with very little rain, its builders made stone dams, clay water pipes, and underground tanks to save rainwater for gardens and drinking."
      ],
      whyItMatters: "Petra teaches us how smart water saving can turn a dry desert into a lively city.",
      secretFact: "Even though people call the famous building 'The Treasury,' experts think it was actually a royal tomb, not a bank!",
      architecture: [
        { title: "Top-Down Cliff Carving", detail: "Workers carved buildings starting from the top of the cliff downward so they needed fewer wooden ladders." },
        { title: "Clay Water Pipes", detail: "Baked clay pipes ran along the canyon walls to bring fresh drinking water all year." },
        { title: "Rainwater Dams", detail: "Strong stone walls blocked sudden desert floods and guided water safely into storage tanks." },
        { title: "Pink & Red Rock", detail: "Natural minerals inside the sandstone create pretty stripes of pink, orange, and brown." }
      ],
      glossary: [
        { term: "The Siq", def: "The narrow, winding 1.2 km rock path that leads into Petra." },
        { term: "Cistern", def: "A rock tank dug underground to store clean rainwater." },
        { term: "Nabataeans", def: "Smart desert traders and builders who lived in Jordan more than 2,000 years ago." }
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
      clearSteps: [
        "What it is: Rome's biggest ancient stone and concrete stadium (opened 80 CE).",
        "How it worked: 76 numbered exit doors (vomitoria) emptied 50,000 people in under 15 minutes.",
        "Remember for exams: Inspired modern sports stadiums; had underground tunnels and wooden lifts (Hypogeum)."
      ],
      story: [
        "Opened in 80 CE in Rome, the Colosseum was built from strong limestone and early Roman concrete. It could hold about 50,000 people!",
        "If you have ever walked through a numbered stadium gate, you used a Roman idea: 76 numbered doorways let huge crowds enter or leave in under 15 minutes.",
        "Under the sandy floor was a hidden two-floor basement with tunnels, trapdoors, and wooden lifts that popped scenery up into the arena."
      ],
      whyItMatters: "Today's sports stadiums, concrete arches, and quick exit doors all borrow ideas from Roman builders.",
      secretFact: "Trained sailors pulled a giant cloth roof over the top of the Colosseum to give the crowd shade from the hot summer sun!",
      architecture: [
        { title: "Strong Rounded Arches", detail: "Three rows of stone arches hold up the huge stadium while letting fresh air and sunlight inside." },
        { title: "76 Numbered Doors", detail: "Numbered exits helped 50,000 people walk out in minutes — the exact idea used in modern stadiums." },
        { title: "Hidden Underground Floor", detail: "Tunnels and wooden lifts beneath the sand floor raised props and animals up into the show." },
        { title: "Giant Cloth Sunshade", detail: "Wooden poles at the top held ropes and cloth sails to block hot sunlight for the crowd." }
      ],
      glossary: [
        { term: "Travertine", def: "A strong pale limestone rock from near Rome used to build the Colosseum." },
        { term: "Hypogeum", def: "The hidden underground tunnels and rooms under the stadium floor." },
        { term: "Vomitoria", def: "Wide arched exits under the seats built so big crowds could leave fast." }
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
      clearSteps: [
        "What it is: A famous marble temple on the Acropolis hill in Athens, Greece (432 BCE).",
        "How it works: Gentle curves on columns (entasis) and floor fix eye illusions so lines look straight.",
        "Remember for exams: Symbol of Athenian democracy; originally painted in bright blue, red, and gold."
      ],
      story: [
        "Standing high on the Acropolis hill, the Parthenon was finished in 432 BCE to honor Athena, the patron goddess of Athens, and celebrate Greek learning and democracy.",
        "Greek builders noticed that long, dead-flat stone lines can look slightly bent from far away. So they curved the marble floor slightly upward and made the columns gently wider in the middle.",
        "Long ago, it wasn't plain white — parts of it were painted in bright blue, red, and gold!"
      ],
      whyItMatters: "It connects ancient Greek ideas about democracy, art, and math to buildings like museums and schools today.",
      secretFact: "Every column leans slightly inward — if you stretched the corner columns high into the sky, they would meet about 1.5 miles up!",
      architecture: [
        { title: "Gentle Column Curve", detail: "Columns swell slightly in the middle so our eyes see them as crisp and straight instead of thin." },
        { title: "Slightly Raised Floor", detail: "The marble floor rises a tiny bit in the center so it looks level and lets rainwater run off." },
        { title: "Carved Story Panels", detail: "Marble picture carvings wrapped around the top of the temple to show Athenian celebrations." },
        { title: "Bright Ancient Paint", detail: "Tiny paint specks prove the temple once had bright blue, red, and gold colors." }
      ],
      glossary: [
        { term: "Acropolis", def: "A high rocky hilltop in the middle of an ancient Greek city." },
        { term: "Entasis", def: "A tiny outward curve on a stone column so it looks straight to human eyes." },
        { term: "Doric Order", def: "The oldest Greek column style, with sturdy grooved pillars and simple tops." }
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
      clearSteps: [
        "What it is: An Inca mountain city high in Peru (built around 1450 CE).",
        "How it stays safe: Cement-free stones dance safely in earthquakes, and 60% hidden gravel drains stop landslides.",
        "Remember for exams: Famous for stepped farm terraces and the Intihuatana sun-watching stone."
      ],
      story: [
        "High in the Andes mountains at 2,430 meters up, Machu Picchu was built around 1450 CE as a royal home and sky-watching center for Inca Emperor Pachacuti.",
        "Even without iron tools or wheeled carts, Inca workers shaped stones so tightly that not even a knife blade fits between them. With no cement, the stones can wiggle safely during earthquakes and settle back down.",
        "Stepped farm terraces along the steep mountainside stopped mudslides and grew corn and potatoes."
      ],
      whyItMatters: "Machu Picchu shows how people can build safely on steep, rainy, earthquake-prone mountains by working with nature.",
      secretFact: "About 60% of the building work is actually hidden underground — deep layers of gravel and rocks that drain rainwater away so the city doesn't slide down the mountain!",
      architecture: [
        { title: "Earthquake-Safe Stones", detail: "Stones fit tightly with zero cement so they can shake safely during tremors and settle back down." },
        { title: "Hidden Gravel Drains", detail: "Layers of sand and small rocks under the ground drain heavy mountain rain so walls don't slide." },
        { title: "Intihuatana Sun Stone", detail: "A carved stone pillar worked like a sundial to track seasons and planting times." },
        { title: "Sloped Door Frames", detail: "Doors and windows are wider at the bottom than at the top so walls don't crack in earthquakes." }
      ],
      glossary: [
        { term: "Terrace Farming", def: "Flat steps cut into a steep mountain side to grow food and stop soil from washing away." },
        { term: "Intihuatana", def: "A carved Inca stone ('hitching post of the sun') used to track seasons." },
        { term: "Dry-Stone Masonry", def: "Stacking carefully shaped stones together without any cement or glue." }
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
      clearSteps: [
        "What it is: A Maya city in Mexico featuring the El Castillo step pyramid.",
        "How it works: 4 stairways × 91 steps + 1 top temple = 365 days in a solar year.",
        "Remember for exams: Equinox sunlight draws a snake shadow, and handclaps echo like a quetzal bird."
      ],
      story: [
        "Surrounded by green jungle in Mexico, Chichen Itza was a lively Maya city famous for science, sports, and watching the stars.",
        "Its main pyramid (El Castillo) hides a calendar in stone: each of its four staircases has 91 steps. Multiply 91 by 4 and add the top platform — you get 365, the days in a year!",
        "Twice a year in March and September, sunlight casts triangle shadows down the steps that look like a giant snake sliding down."
      ],
      whyItMatters: "It shows how carefully Maya scientists studied the sun, stars, and sound hundreds of years ago.",
      secretFact: "If you stand in front of the pyramid's stairs and clap, the echo sounds just like the chirp of a sacred quetzal bird!",
      architecture: [
        { title: "365-Day Stone Calendar", detail: "Four stairways of 91 steps each plus 1 top platform add up to 365 — one for every day of the year." },
        { title: "Snake Shadow Trick", detail: "Twice a year, sunlight draws triangle shadows down the stairs that look like a snake moving." },
        { title: "Bird-Sound Echo", detail: "Clapping in front of the steps bounces sound back like the chirp of a quetzal bird." },
        { title: "El Caracol Sky Tower", detail: "A round tower with narrow windows lined up with the planet Venus in the night sky." }
      ],
      glossary: [
        { term: "Equinox", def: "The two days each year (March and September) when day and night are the same length." },
        { term: "Cenote", def: "A natural deep rock pool filled with fresh underground water." },
        { term: "Observatory", def: "A building made for watching the sun, moon, stars, and planets." }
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
      clearSteps: [
        "What it is: Over 21,000 km of connected walls and watchtowers across northern China.",
        "How it worked: Guarded Silk Road trade, relayed smoke/fire signals, and used sticky-rice lime mortar.",
        "Remember for exams: Cannot be seen easily from the Moon with bare eyes — it is long, but narrow like a road."
      ],
      story: [
        "The Great Wall is not just one wall — it is a huge system of walls, forts, and watchtowers built by several Chinese dynasties over nearly 2,000 years.",
        "Besides guarding northern borders and Silk Road traders, soldiers used the towers like a fast messaging system — sending smoke signals by day and fire beacons by night.",
        "Later builders even mixed cooked sticky rice soup into their lime mortar, making a super-strong natural glue!"
      ],
      whyItMatters: "It helps us understand how geography, trade routes like the Silk Road, and early science shaped East Asia.",
      secretFact: "Contrary to popular myth, you CANNOT easily see the Great Wall from the Moon with your eyes — it is very long, but only as wide as a two-lane road!",
      architecture: [
        { title: "Sticky-Rice Glue", detail: "Builders mixed cooked sticky rice soup into lime paste to make an extra-strong natural cement." },
        { title: "Smoke Signal Towers", detail: "Guards sent quick alerts from tower to tower using smoke during the day and fire at night." },
        { title: "Local Materials", detail: "Workers used packed dirt in dry deserts, heavy stone on mountains, and baked bricks near cities." },
        { title: "Rainwater Spouts", detail: "Stone drains pushed heavy rainwater off the wall paths so the bricks stayed strong." }
      ],
      glossary: [
        { term: "Silk Road", def: "Famous ancient trade roads connecting China, India, the Middle East, and Europe." },
        { term: "Beacon Tower", def: "A tall watchtower used to spot danger and send smoke or fire messages." },
        { term: "Rammed Earth", def: "Packing damp dirt and small stones tightly inside wooden frames until it dries hard as rock." }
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
      clearSteps: [
        "What it is: Japan's 'White Heron Castle' completed in 1609 CE.",
        "How it stays safe: Thick white shikkui plaster stops fires, and giant tree trunks steady it in earthquakes.",
        "Remember for exams: Looks like 5 stories outside, but hides 6 floors and a basement inside."
      ],
      story: [
        "Finished in 1609, Himeji Castle is Japan's best-preserved wooden castle, famous for its bright white walls and curving roofs.",
        "The white color is actually thick lime plaster (shikkui) that protects the wooden building from rain and fire.",
        "Its winding uphill paths and narrow gates work like a puzzle to slow down anyone trying to attack."
      ],
      whyItMatters: "It shows how wooden buildings can stay strong against earthquakes, weather, and fire while looking peaceful and graceful.",
      secretFact: "From outside, Himeji looks like it has 5 stories — but inside there are 6 floors plus a hidden basement!",
      architecture: [
        { title: "Fireproof White Plaster", detail: "Thick white lime plaster mixed with seaweed paste protected the wooden castle from fire and rain." },
        { title: "Giant Tree Pillars", detail: "Two huge cypress tree trunks run straight up through the middle to keep the castle steady in earthquakes." },
        { title: "Puzzle Walkways", detail: "Winding paths, sharp turns, and narrow gates slowed down attackers like a maze." },
        { title: "Curved Stone Base", detail: "Wide curving stone walls at the bottom spread the castle's heavy weight evenly." }
      ],
      glossary: [
        { term: "Shikkui", def: "Smooth white Japanese plaster made from lime and seaweed to protect wood from fire." },
        { term: "Keep (Tenshu)", def: "The tallest main tower in the center of a Japanese castle." },
        { term: "Edo Period", def: "A peaceful time in Japan (1603–1868) known for crafts, towns, and castles." }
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
      clearSteps: [
        "What it is: The world's largest religious monument, built in Cambodia around 1150 CE.",
        "How it stays steady: A 5-billion-liter water moat keeps the sandy ground damp so towers never tilt.",
        "Remember for exams: Five lotus-shaped towers and 800 meters of carved story walls (bas-reliefs)."
      ],
      story: [
        "Built in the 1100s under King Suryavarman II, Angkor Wat covers more than 160 hectares, making it the largest religious monument in the world.",
        "Its five stone towers are shaped like lotus buds and surrounded by a huge rectangular water moat. That water keeps the sandy soil steady underneath so the heavy towers don't crack or tilt.",
        "Long carved stone walls tell stories of daily life, festivals, and ancient legends."
      ],
      whyItMatters: "Angkor Wat shows how ancient builders combined storytelling art with smart water control.",
      secretFact: "The moat holds about 5 billion liters of water — acting like a giant cushion that keeps the ground steady all year round!",
      architecture: [
        { title: "Soil-Saving Water Moat", detail: "The wide moat keeps the sandy ground damp underneath so the heavy stone towers never sink." },
        { title: "Long Story Walls", detail: "800 meters of carved stone walls show legends, royal parades, and everyday life." },
        { title: "Five Lotus Towers", detail: "Four corner towers surround one tall middle tower, shaped like blooming lotus buds." },
        { title: "Strong Core Blocks", detail: "Rough iron-rich stones form a strong hidden base under the smooth outer sandstone." }
      ],
      glossary: [
        { term: "Bas-Relief", def: "Flat stone wall carvings that stand out slightly so sunlight makes the pictures pop." },
        { term: "Groundwater Table", def: "The underground level where soil and rock are naturally filled with water." },
        { term: "Quincunx", def: "A five-spot pattern like the number 5 on a dice: four corners around one center." }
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
      clearSteps: [
        "What it is: The world's largest mudbrick (adobe) building in Djenne, Mali.",
        "How it works: Thick mud walls keep heat out naturally, and wooden poles (toron) act as built-in ladders.",
        "Remember for exams: Renewed every year by the whole town during the joyful Crépissage festival."
      ],
      story: [
        "Standing in the town square of Djenne in Mali, the Great Mosque is the biggest mudbrick (adobe) building on Earth. The first mosque here dates back to the 1200s.",
        "Thick mud walls act like natural air conditioning: they block the blazing daytime heat so the inside stays cool.",
        "Every spring, the town holds the Crépissage festival — neighbors play music, mix smooth river mud, and climb the wooden beams sticking out of the walls to coat the building fresh."
      ],
      whyItMatters: "It shows that eco-friendly earth buildings can cool homes naturally and bring a whole community together.",
      secretFact: "The wooden poles sticking out of the walls aren't just for looks — they act as built-in ladders for the yearly mud-plastering festival!",
      architecture: [
        { title: "Built-In Wooden Ladders", detail: "Palm-wood poles stick out of the mud walls to strengthen them and act as ladders during repairs." },
        { title: "Natural Cooling Walls", detail: "Thick mudbrick walls block the hot sun during the day so the prayer hall stays cool inside." },
        { title: "Clay Roof Vents", detail: "Removable clay caps on the roof let warm air out and keep rain from leaking in." },
        { title: "Yearly Town Festival", detail: "Every spring, the whole community works together with music to put fresh mud on the walls." }
      ],
      glossary: [
        { term: "Adobe / Mudbrick", def: "Bricks made from sun-dried clay, sand, water, and rice husks or straw." },
        { term: "Toron", def: "Wooden palm poles built into mud walls that work as permanent ladders." },
        { term: "Crépissage", def: "The joyful yearly festival where the whole town puts fresh mud plaster on the mosque." }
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
      shortLabel: "Std 1–4",
      track: "India Young Explorers (Std 1–4)",
      headline: "Stories, Indian Wonders & Living Traditions",
      intro: "Simple, fun culture and heritage lessons for Indian school students — learn about famous Indian monuments, festivals, folk music, and keeping our surroundings clean.",
      examTip: "Remember: Heritage is like a treasure box passed from our grandparents to us — monuments, festivals, folk songs, and traditional food all count!",
      dailyQuote: "From the Taj Mahal in Agra to temples in Tamil Nadu, every old building in India tells a proud story.",
      recommendedSites: ["taj-mahal", "brihadeeswarar-temple", "great-pyramid", "great-wall"],
      pillars: [
        { num: "01", title: "What Is Indian Culture?", summary: "The way we live, celebrate Diwali, Pongal, Eid, and Onam, cook traditional food, speak languages, and share music and dance." },
        { num: "02", title: "Famous Wonders", summary: "White marble domes in Agra, tall granite temples in Thanjavur, stone pyramids in Egypt, and long mountain walls." },
        { num: "03", title: "Care for Monuments", summary: "Never write on monument walls, keep heritage parks clean, and respect local traditions." },
        { num: "04", title: "Fun Memory Game", summary: "Learn easily by matching each monument picture with its cool secret fact in the Match Game." }
      ],
      quickTopics: ["Indian Festivals", "Famous Monuments", "Clean Heritage", "Folk Music & Dance"],
      primaryAction: { label: "Play Match Game", tab: "match" }
    },
    "Middle School (Grades 5–8)": {
      shortLabel: "Std 5–8",
      track: "India Junior Historians (Std 5–8 · NCERT/State)",
      headline: "Indian Empires, Engineering & World Heritage",
      intro: "Easy-to-understand school heritage lessons linking Indian history (Chola & Mughal eras) with world civilizations, timelines, and UNESCO protection.",
      examTip: "Map & exam tip: Always connect a monument to its river or trade route — like the Yamuna River at Agra or the Kaveri delta near Thanjavur!",
      dailyQuote: "Understanding India's Chola stone builders and Mughal artisans helps us appreciate world heritage everywhere.",
      recommendedSites: ["brihadeeswarar-temple", "taj-mahal", "petra", "colosseum"],
      pillars: [
        { num: "01", title: "Great Empires", summary: "Compare India's Chola Dynasty and Mughal Empire with ancient Egypt, Rome, Greece, China, and the Inca." },
        { num: "02", title: "Smart Indian Engineering", summary: "See how Brihadeeswarar Temple stands without cement and how Taj Mahal towers tilt outward for earthquake safety." },
        { num: "03", title: "UNESCO Protection", summary: "Learn how India and the world protect heritage sites from monsoon rain, pollution, and heavy crowds." },
        { num: "04", title: "Timeline Mastery", summary: "Remember key periods easily: Ancient World, Classical Era, Medieval Golden Age, and Early Modern." }
      ],
      quickTopics: ["Chola & Mughal Art", "Water Engineering", "UNESCO Sites in India", "Timelines"],
      primaryAction: { label: "Open World Atlas", tab: "map" }
    },
    "High School (Grades 9–12)": {
      shortLabel: "Std 9–12",
      track: "India Board Exam Track (Std 9–12 · CBSE/ICSE)",
      headline: "Architecture, Culture & Saving Our Past",
      intro: "Clear, board-exam-ready lessons in simple Indian English — understand building styles, cultural exchange along the Silk Road, and heritage conservation.",
      examTip: "Board exam trick: 1) Name one building feature (like Pietra Dura or Vimana), 2) Explain how it works in simple words, 3) Tell why it helped people.",
      dailyQuote: "Every monument in India and across the world is like an open history book carved in stone and marble.",
      recommendedSites: ["taj-mahal", "brihadeeswarar-temple", "parthenon", "angkor-wat"],
      pillars: [
        { num: "01", title: "Indian & World Styles", summary: "Spot key styles easily: Dravidian stone vimanas, Indo-Islamic charbagh gardens, Greek columns, and Khmer lotus towers." },
        { num: "02", title: "Silk Road Exchange", summary: "See how Indian traders, weavers, and artists shared ideas, spices, and building styles across Asia and Europe." },
        { num: "03", title: "Nature-Friendly Design", summary: "Learn how thick mud walls cool rooms, water moats steady temples, and loose-fit stones survive earthquakes." },
        { num: "04", title: "Easy Board Notes", summary: "Save clear study points with ⭐ Star Bookmarks and copy ready-made citations for school projects." }
      ],
      quickTopics: ["Dravidian & Mughal Styles", "Silk Road Trade", "Earthquake Safety", "Board Exam Notes"],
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
    "Std 1": "My Home, Indian Festivals & Clean Surroundings",
    "Std 2": "Local Heritage, Traditional Dress & Folk Songs",
    "Std 3": "Indian Monuments, Maps & Early Stories",
    "Std 4": "Wonders of India & the World, Rivers & Heritage Care",
    "Std 5": "Early Civilizations, Chola Builders & Trade Routes",
    "Std 6": "Ancient Empires: India, Egypt, Greece & Rome",
    "Std 7": "Medieval India: Brihadeeswarar Temple, Forts & Art",
    "Std 8": "Cultural Exchange, Museums & Heritage Preservation",
    "Std 9": "World History, Indian Heritage & Civic Identity",
    "Std 10": "Board Exam Focus: Indian Culture, Taj Mahal & Conservation",
    "Std 11": "Indian & World Architecture, Archaeology & Civilizations",
    "Std 12": "Comparative Heritage, UNESCO Policy & Research"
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
      siteId: "great-wall",
      statement: "The Great Wall of China is easily visible from the Moon with the naked eye.",
      answer: "Myth",
      explanation: "Although over 21,000 km long, the Wall is only as wide as a two-lane road — far too narrow to spot unaided from the Moon."
    },
    {
      siteId: "taj-mahal",
      statement: "The Taj Mahal's four corner minarets tilt slightly outward on purpose.",
      answer: "Fact",
      explanation: "Mughal engineers angled them outward so that in an earthquake, the towers would fall away from the central mausoleum."
    },
    {
      siteId: "petra",
      statement: "Al-Khazneh ('The Treasury') in Petra was built to store a secret king's gold bank.",
      answer: "Myth",
      explanation: "Despite its nickname, archaeologists believe Al-Khazneh was actually carved as a monumental royal tomb."
    },
    {
      siteId: "chichen-itza",
      statement: "Clapping in front of El Castillo at Chichen Itza produces an echo like a quetzal bird.",
      answer: "Fact",
      explanation: "The stepped risers reflect sound waves in a chirping pattern remarkably similar to the sacred quetzal bird."
    },
    {
      siteId: "machu-picchu",
      statement: "Nearly 60% of the engineering work at Machu Picchu is hidden underground.",
      answer: "Fact",
      explanation: "Giant gravel and stone drainage layers lie beneath the citadel to stop mountain rain from triggering landslides."
    },
    {
      siteId: "parthenon",
      statement: "The Parthenon in Athens was originally plain white marble with zero paint.",
      answer: "Myth",
      explanation: "Scientific trace analysis proves classical Greek temples shone brightly in blues, reds, and gold accents!"
    },
    {
      siteId: "brihadeeswarar-temple",
      statement: "Builders used strong cement to glue the granite blocks of Brihadeeswarar Temple together.",
      answer: "Myth",
      explanation: "Chola builders used zero cement! They cut the heavy granite blocks so neatly that they lock together by weight alone."
    },
    {
      siteId: "great-pyramid",
      statement: "The Great Pyramid stayed the tallest building on Earth for nearly 3,800 years.",
      answer: "Fact",
      explanation: "From around 2560 BCE until the 1300s CE, no human-made building was taller than Khufu's Great Pyramid."
    },
    {
      siteId: "colosseum",
      statement: "The Colosseum had 76 numbered doors so 50,000 people could exit in under 15 minutes.",
      answer: "Fact",
      explanation: "Roman builders invented numbered radial exits — the exact same idea used in modern sports stadiums."
    },
    {
      siteId: "himeji-castle",
      statement: "Himeji Castle looks like it has 5 stories outside, and inside it also has exactly 5 floors.",
      answer: "Myth",
      explanation: "It looks like 5 stories from outside, but inside there are 6 floors plus a hidden basement!"
    },
    {
      siteId: "angkor-wat",
      statement: "Angkor Wat's giant water moat helps stop the heavy stone towers from sinking.",
      answer: "Fact",
      explanation: "The moat keeps the sandy soil damp and steady underneath all year round."
    },
    {
      siteId: "djenne-mosque",
      statement: "Every spring, the whole town of Djenne gathers with music to put fresh mud on the mosque walls.",
      answer: "Fact",
      explanation: "During the Crépissage festival, neighbors climb the wooden poles and coat the mudbrick walls together."
    }
  ],

  bookmarkExtras: {
    "taj-mahal": {
      journalPrompt: "In one sentence, explain why tilting the Taj Mahal's four corner towers outward is a smart safety idea.",
      quiz3: [
        { question: "Why was the Taj Mahal built?", options: ["As a fort for soldiers", "To honor Mumtaz Mahal", "As a royal market", "As a lighthouse"], correct: 1, explanation: "Emperor Shah Jahan built it in Agra to remember his wife, Mumtaz Mahal." },
        { question: "Why do the four corner towers lean slightly outward?", options: ["To catch more wind", "So they fall away from the tomb in an earthquake", "Because the river moved them", "To hold giant flags"], correct: 1, explanation: "Angling them outward keeps the main white marble building safe if a tower ever falls." },
        { question: "What is 'Pietra Dura' on the Taj Mahal?", options: ["A type of garden pool", "Colorful stones fitted neatly into white marble", "A loud bell", "A wooden bridge"], correct: 1, explanation: "Artists pressed colorful shiny stones into carved marble to make flower patterns." }
      ]
    },
    "brihadeeswarar-temple": {
      journalPrompt: "Write one sentence about how Chola builders stacked heavy granite stones without using any cement.",
      quiz3: [
        { question: "What holds the granite blocks of Brihadeeswarar Temple together?", options: ["Thick cement", "Tight puzzle-fit stone joints", "Iron chains", "Clay mud"], correct: 1, explanation: "Chola builders cut the stones so neatly that they lock together by their own weight." },
        { question: "About how heavy is the single stone on top of the main tower?", options: ["1 ton", "10 tons", "80 tons", "500 tons"], correct: 2, explanation: "The top stone weighs about 80 tons and was likely rolled up a long dirt ramp." },
        { question: "What can we learn from the Tamil writing on the temple walls?", options: ["Dancers, music, and old village life", "Weather forecasts", "Modern train maps", "Space travel"], correct: 0, explanation: "The carved writing acts like a stone history book of Chola art and daily life." }
      ]
    },
    "great-pyramid": {
      journalPrompt: "In one sentence, describe one clever thing ancient Egyptians did to build the Great Pyramid.",
      quiz3: [
        { question: "How long was the Great Pyramid the tallest building on Earth?", options: ["About 200 years", "About 900 years", "Nearly 3,800 years", "100 years"], correct: 2, explanation: "It held the world height record from around 2560 BCE until the 1300s CE." },
        { question: "Which directions do the pyramid's four sides line up with?", options: ["Random directions", "North, South, East, and West", "Only toward the sea", "Only toward mountains"], correct: 1, explanation: "Builders used the stars and water trenches to align the base almost perfectly with true compass points." },
        { question: "Why are there empty spaces above the King's Room?", options: ["To hide gold", "To spread out the crushing weight of stones above", "To store water", "To keep pets"], correct: 1, explanation: "Those relieving chambers take heavy stone pressure off the ceiling." }
      ]
    },
    "petra": {
      journalPrompt: "Write one sentence explaining how Petra survived in a dry desert with very little rain.",
      quiz3: [
        { question: "How were Petra's famous rock buildings made?", options: ["Stacked from bricks", "Carved top-down into pink cliffs", "Built from wood", "Poured from concrete"], correct: 1, explanation: "Workers carved from the top of the cliff downward so they needed fewer ladders." },
        { question: "How did Petra get drinking water in the dry desert?", options: ["Clay water pipes, dams, and underground tanks", "Melting snow trucks", "Ocean pipelines", "Giant windmills"], correct: 0, explanation: "The Nabataeans were water experts who caught rare desert rain in dams and cisterns." },
        { question: "What is the narrow rock canyon entrance to Petra called?", options: ["The Siq", "The Vimana", "The Keep", "The Charbagh"], correct: 0, explanation: "Visitors walk through the 1.2 km narrow sandstone gorge called The Siq." }
      ]
    },
    "colosseum": {
      journalPrompt: "In one sentence, explain how the Colosseum's 76 doors are similar to sports stadiums today.",
      quiz3: [
        { question: "About how many people could sit inside the Colosseum?", options: ["5,000", "15,000", "50,000", "200,000"], correct: 2, explanation: "Rome's biggest stadium held roughly 50,000 spectators." },
        { question: "What did the 76 numbered doors help people do?", options: ["Cook dinner", "Walk in and out in under 15 minutes", "Park chariots", "Catch fish"], correct: 1, explanation: "Numbered exits kept huge crowds moving smoothly — just like modern stadiums." },
        { question: "What was hidden beneath the sandy stadium floor?", options: ["A swimming lake", "Tunnels and wooden lifts for scenery", "A subway train", "A flower farm"], correct: 1, explanation: "The underground Hypogeum used lifts and trapdoors to raise props into the arena." }
      ]
    },
    "parthenon": {
      journalPrompt: "Write one sentence about why Greek builders added tiny curves to the Parthenon's floor and columns.",
      quiz3: [
        { question: "Why did Parthenon builders make columns slightly wider in the middle?", options: ["To save marble", "So our eyes see them as straight and balanced", "Because stones melted", "To hold water"], correct: 1, explanation: "Dead-straight lines can look pinched from far away, so tiny curves fix that eye trick." },
        { question: "What is the high rocky hill in Athens where the Parthenon stands called?", options: ["Acropolis", "Siq", "Charbagh", "Cenote"], correct: 0, explanation: "Acropolis means 'high city' — the rocky hilltop above Athens." },
        { question: "Was the Parthenon always plain white?", options: ["Yes, never painted", "No, parts were painted bright blue, red, and gold", "It was painted green", "It was made of wood"], correct: 1, explanation: "Tiny paint traces show it originally had bright blue, red, and gold colors." }
      ]
    },
    "machu-picchu": {
      journalPrompt: "In one sentence, explain why Machu Picchu's stone walls stay safe during earthquakes.",
      quiz3: [
        { question: "Why don't Machu Picchu's walls fall apart in earthquakes?", options: ["They use steel glue", "Stones fit tightly with no cement so they can shake and settle back", "They are made of rubber", "They float on water"], correct: 1, explanation: "Dry-stone blocks wiggle safely during tremors and settle back into place." },
        { question: "How much of Machu Picchu's building work is hidden underground?", options: ["5%", "20%", "About 60%", "99%"], correct: 2, explanation: "Deep gravel and rock drains hide underground to keep mountain rain from causing landslides." },
        { question: "Why did the Inca cut flat steps into the steep mountain?", options: ["For race tracks", "To grow food and stop mudslides", "For parking", "To mine coal"], correct: 1, explanation: "Terrace steps created flat farmland and held the mountain soil steady." }
      ]
    },
    "chichen-itza": {
      journalPrompt: "Write one sentence about how the Maya pyramid at Chichen Itza works like a calendar.",
      quiz3: [
        { question: "What do the four stairways (91 steps each) plus the top platform add up to?", options: ["100", "250", "365 days in a year", "500"], correct: 2, explanation: "4 × 91 + 1 = 365, matching the days of the solar year." },
        { question: "What does clapping in front of the pyramid stairs sound like?", options: ["Thunder", "A quetzal bird chirping", "A drum", "Ocean waves"], correct: 1, explanation: "The stepped risers bounce sound back like a bird's chirp." },
        { question: "What shape does sunlight draw on the stairs twice a year?", options: ["A giant bird", "A snake sliding down", "A boat", "A crown"], correct: 1, explanation: "March and September sunlight casts triangular snake shadows down the steps." }
      ]
    },
    "great-wall": {
      journalPrompt: "In one sentence, write why the Great Wall and Silk Road were important for both safety and trade.",
      quiz3: [
        { question: "What kitchen ingredient made Ming Great Wall mortar super strong?", options: ["Honey", "Cooked sticky rice soup", "Olive oil", "Milk"], correct: 1, explanation: "Builders mixed sticky rice soup with lime to create an ultra-strong natural glue." },
        { question: "How did soldiers send fast messages along the Wall?", options: ["Carrier pigeons only", "Smoke by day and fire by night from towers", "Telephones", "Drums"], correct: 1, explanation: "Watchtowers relayed smoke and fire signals across long mountain ridges." },
        { question: "Can you easily see the Great Wall from the Moon with your eyes?", options: ["Yes, it glows", "No, it is long but as narrow as a two-lane road", "Yes, in winter", "Yes, at night"], correct: 1, explanation: "That's a famous myth — it's far too narrow to spot unaided from the Moon." }
      ]
    },
    "himeji-castle": {
      journalPrompt: "In one sentence, describe one clever trick Himeji Castle used to protect itself from fire or attackers.",
      quiz3: [
        { question: "Why is Himeji Castle covered in thick white plaster?", options: ["To look like snow", "To protect the wooden castle from fire and rain", "To hide gold", "Because paint ran out"], correct: 1, explanation: "White shikkui lime plaster keeps wood safe from fire and weather." },
        { question: "How many floors are hidden inside Himeji's 5-story outside look?", options: ["3 floors", "5 floors", "6 floors plus a basement", "10 floors"], correct: 2, explanation: "It looks like 5 stories outside, but hides 6 floors and a basement inside." },
        { question: "What helps absorb earthquake shaking inside the castle?", options: ["Two giant cypress tree trunks", "Water tanks", "Sandbags", "Steel springs"], correct: 0, explanation: "Two massive wooden pillars run straight up through the middle to keep it steady." }
      ]
    },
    "angkor-wat": {
      journalPrompt: "Write one sentence explaining why the giant water moat around Angkor Wat is so helpful.",
      quiz3: [
        { question: "What important job does Angkor Wat's giant moat do?", options: ["Powers windmills", "Keeps sandy soil damp so heavy towers don't sink", "Holds fishing boats", "Cools lava"], correct: 1, explanation: "Steady water underground keeps the sandy earth firm beneath the stone towers." },
        { question: "What shape do Angkor Wat's five towers look like?", options: ["Pyramids", "Blooming lotus buds", "Ships", "Stars"], correct: 1, explanation: "The five carved towers are shaped like lotus flower buds." },
        { question: "What is carved along the 800-meter stone walls?", options: ["Math formulas", "Stories, festivals, and daily life", "Maps of Europe", "Star charts"], correct: 1, explanation: "Long bas-relief carvings tell lively stories in stone." }
      ]
    },
    "djenne-mosque": {
      journalPrompt: "In one sentence, explain why the annual mud-plastering festival brings the town of Djenne together.",
      quiz3: [
        { question: "What is the Great Mosque of Djenne built from?", options: ["White marble", "Sun-dried mud bricks (adobe)", "Granite blocks", "Glass"], correct: 1, explanation: "It is the largest mudbrick building on Earth." },
        { question: "What do the wooden poles sticking out of the walls do?", options: ["Hold flags", "Work as built-in ladders for yearly repairs", "Catch rain", "Hang bells"], correct: 1, explanation: "During the yearly festival, townspeople climb the toron poles to replaster the walls." },
        { question: "How do thick mud walls help in the hot desert climate?", options: ["They heat the room", "They block daytime heat and keep the inside cool", "They make wind", "They reflect snow"], correct: 1, explanation: "Thick adobe walls act like natural air conditioning." }
      ]
    }
  },

  traditionalArts: [
    {
      id: "art-pietra",
      title: "Pietra Dura (Gemstone Inlay)",
      origin: "Agra, India",
      category: "Traditional Art",
      siteId: "taj-mahal",
      easyDesc: "Artists cut colorful stones like jade and jasper into tiny petal shapes and fit them smoothly into white marble.",
      materials: "White marble, jade, jasper, lapis lazuli"
    },
    {
      id: "art-dravidian",
      title: "Mortar-Free Granite Carving",
      origin: "Thanjavur, South India",
      category: "Architecture",
      siteId: "brihadeeswarar-temple",
      easyDesc: "Builders shaped hard granite blocks so they lock together like puzzle pieces without using any cement.",
      materials: "Hard granite stone, hand chisels"
    },
    {
      id: "art-silk",
      title: "Silk Road Weaving & Natural Dyes",
      origin: "Silk Road Trade Routes",
      category: "Traditional Craft",
      siteId: "great-wall",
      easyDesc: "Weavers used plant roots, indigo leaves, and spices to dye silk and wool into bright patterns traded across Asia.",
      materials: "Silk thread, natural plant dyes, handlooms"
    },
    {
      id: "art-adobe",
      title: "Sudano-Sahelian Mudbrick & Toron",
      origin: "Djenne, Mali",
      category: "Living Architecture",
      siteId: "djenne-mosque",
      easyDesc: "Sun-dried mud bricks keep rooms cool in desert heat, while palm-wood poles act as built-in repair ladders.",
      materials: "River clay, rice husks, palm wood"
    }
  ],

  heritageStories: [
    {
      id: "story-djenne",
      title: "The Joyful Mud Festival of Djenne",
      region: "Mali · Living Culture",
      readTime: "2 min",
      siteId: "djenne-mosque",
      story: "Every spring in Djenne, music fills the town square. Neighbors mix smooth river mud and climb wooden poles to put a fresh protective coat on their mosque together — turning building care into a happy community celebration."
    },
    {
      id: "story-rice",
      title: "How Sticky Rice Held the Great Wall Together",
      region: "China · Smart Science",
      readTime: "2 min",
      siteId: "great-wall",
      story: "Hundreds of years ago, builders cooked sticky rice soup and mixed it with lime paste. The rice starch made a super-strong natural glue that still holds Great Wall bricks tightly together today."
    },
    {
      id: "story-echo",
      title: "The Bird-Song Steps of Chichen Itza",
      region: "Mexico · Maya Culture",
      readTime: "2 min",
      siteId: "chichen-itza",
      story: "When Maya families gathered in front of El Castillo pyramid and clapped their hands, the stone steps bounced the sound back like the sweet chirp of a sacred quetzal bird."
    },
    {
      id: "story-letters",
      title: "Why Taj Mahal Letters Grow Taller Up High",
      region: "India · Art Trick",
      readTime: "2 min",
      siteId: "taj-mahal",
      story: "Calligraphers knew words high up look smaller from the ground. So they carved the black marble letters bigger near the top of the arch — making every line look the same size to your eyes!"
    }
  ],

  textbookPictures: [
    {
      id: "pic-charbagh",
      siteId: "taj-mahal",
      title: "Charbagh: 4-Part Mirror Garden",
      topic: "Symmetry & Gardens",
      image: "assets/images/tb-charbagh-garden.svg",
      caption: "How 4 equal garden squares and a center water pool create mirror balance."
    },
    {
      id: "pic-interlock",
      siteId: "brihadeeswarar-temple",
      title: "Glue-Free Puzzle Stone Joints",
      topic: "Chola Engineering",
      image: "assets/images/tb-interlocking-stone.svg",
      caption: "Heavy granite blocks cut like puzzle pieces lock together with zero cement."
    },
    {
      id: "pic-petra-water",
      siteId: "petra",
      title: "Desert Dams & Clay Water Pipes",
      topic: "Water Conservation",
      image: "assets/images/tb-water-pipes.svg",
      caption: "How Petra caught rare desert rain and carried it into underground tanks."
    },
    {
      id: "pic-colosseum",
      siteId: "colosseum",
      title: "Roman Arches & 76 Fast Exits",
      topic: "Stadium Design",
      image: "assets/images/tb-roman-arches.svg",
      caption: "Rounded arches hold heavy stone while 76 doors let 50,000 people exit fast."
    },
    {
      id: "pic-entasis",
      siteId: "parthenon",
      title: "Parthenon: Gentle Column Curve",
      topic: "Optical Illusion",
      image: "assets/images/tb-entasis-curve.svg",
      caption: "Why Greek builders curved stone columns slightly so they look straight."
    },
    {
      id: "pic-machu",
      siteId: "machu-picchu",
      title: "Mountain Farm Steps & Gravel Drains",
      topic: "Landslide Safety",
      image: "assets/images/tb-terrace-drainage.svg",
      caption: "Flat farm steps and deep gravel drains keep mountain cities safe in heavy rain."
    },
    {
      id: "pic-solar",
      siteId: "chichen-itza",
      title: "365-Day Stone Calendar Pyramid",
      topic: "Maya Astronomy",
      image: "assets/images/tb-solar-steps.svg",
      caption: "Four stairways of 91 steps + 1 top temple = 365 days in a solar year."
    },
    {
      id: "pic-adobe",
      siteId: "djenne-mosque",
      title: "Mudbrick Cooling & Toron Ladders",
      topic: "Eco Architecture",
      image: "assets/images/tb-adobe-cooling.svg",
      caption: "Thick mud walls keep rooms cool while wooden poles act as built-in ladders."
    }
  ],

  cultureConcepts: [
    {
      id: "cc-culture",
      title: "What Is Culture?",
      tag: "Core Concept",
      text: "Culture is the way a group of people lives every day — their language, festivals, traditional dress, food, music, dance, and good values."
    },
    {
      id: "cc-heritage",
      title: "What Is Heritage?",
      tag: "Core Concept",
      text: "Heritage means the special treasures passed down to us from our ancestors — old buildings, art, stories, songs, and nature."
    },
    {
      id: "cc-types",
      title: "Two Types of Heritage",
      tag: "For Exams",
      text: "1) Tangible Heritage: Things we can touch, like the Taj Mahal or Brihadeeswarar Temple. 2) Intangible Heritage: Traditions we experience, like folk dance, festivals, and music."
    },
    {
      id: "cc-protect",
      title: "Why Protect Heritage?",
      tag: "Our Duty",
      text: "Heritage teaches us who we are, brings communities together, and inspires future generations — so we must keep monuments clean and safe."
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
