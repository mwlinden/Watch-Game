const allQuestions = [
  { question: "Which Swiss brand is known for the 'Submariner' dive watch?", options: ["Omega", "Rolex", "TAG Heuer", "Breitling"], answer: 1, explanation: "The Rolex Submariner, introduced in 1953, defined the modern dive watch category.", category: "Brands", image: "https://images.unsplash.com/photo-1627037558426-c2d07beda3af?w=800&q=80" },
  { question: "What does 'COSC' stand for in watchmaking?", options: ["Controle Officiel Suisse des Chronometres", "Central Office of Swiss Chronographs", "Certified Organization for Swiss Calibers", "Commission of Swiss Clockmakers"], answer: 0, explanation: "COSC certifies the precision of Swiss watch movements to strict accuracy standards.", category: "Industry", image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800&q=80" },
  { question: "A 'tourbillon' complication counteracts the effects of what?", options: ["Magnetism", "Water pressure", "Gravity", "Temperature"], answer: 2, explanation: "Invented by Breguet in 1801, the tourbillon rotates the escapement to average out gravity errors.", category: "Complications", image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800&q=80" },
  { question: "Which brand uses the crown logo and 'A Crown for Every Achievement'?", options: ["Patek Philippe", "Rolex", "Audemars Piguet", "Vacheron Constantin"], answer: 1, explanation: "Rolex's five-pointed crown logo has been iconic since the early 20th century.", category: "Brands", image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80" },
  { question: "What is Omega's famous Moon watch called?", options: ["Seamaster", "Constellation", "Speedmaster", "De Ville"], answer: 2, explanation: "The Omega Speedmaster was worn by Buzz Aldrin during Apollo 11 in 1969.", category: "History", image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=800&q=80" },
  { question: "What movement type is powered by wrist motion?", options: ["Manual wind", "Quartz", "Automatic (self-winding)", "Solar"], answer: 2, explanation: "Automatic movements use a rotor that spins with wrist movement to wind the mainspring.", category: "Movements", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80" },
  { question: "Which is one of the 'Holy Trinity' of Swiss watchmaking?", options: ["Rolex", "Audemars Piguet", "Omega", "Breitling"], answer: 1, explanation: "The Holy Trinity: Patek Philippe, Audemars Piguet, and Vacheron Constantin.", category: "Brands", image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80" },
  { question: "What does 'ATM' mean on a watch dial?", options: ["Automatic Timing Mechanism", "Atmospheres of water resistance", "Advanced Titanium Movement", "Anti-Tarnish Material"], answer: 1, explanation: "ATM = atmospheres of pressure. 10 ATM means water-resistant to ~100 meters.", category: "Technical", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80" },
  { question: "Who designed the Audemars Piguet Royal Oak?", options: ["Gerald Genta", "Jorg Hysek", "F.P. Journe", "Daniel Roth"], answer: 0, explanation: "Gerald Genta designed the Royal Oak in a single night in 1972.", category: "History", image: "https://images.unsplash.com/photo-1620625515032-6ed0c1790c75?w=800&q=80" },
  { question: "What is a 'chronograph' complication?", options: ["A date display", "A built-in stopwatch", "An hourly chime", "A moon phase display"], answer: 1, explanation: "A chronograph is a stopwatch function with sub-dials for elapsed time.", category: "Complications", image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800&q=80" },
  { question: "Which Japanese brand created 'Spring Drive' technology?", options: ["Citizen", "Casio", "Seiko", "Orient"], answer: 2, explanation: "Seiko's Spring Drive combines mechanical and electronic tech for exceptional accuracy.", category: "Movements", image: "https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=800&q=80" },
  { question: "What is the 'balance wheel' in a mechanical watch?", options: ["Date display wheel", "Oscillating timekeeping regulator", "Crown-to-mainspring gear", "Automatic rotor"], answer: 1, explanation: "The balance wheel oscillates to divide time into equal segments — the watch's heartbeat.", category: "Movements", image: "https://images.unsplash.com/photo-1495856458515-0637b144b168?w=800&q=80" },
  { question: "What does 'Perpetual Calendar' mean?", options: ["Never needs a battery", "Auto-adjusts for month lengths and leap years", "Runs without winding", "Shows multiple time zones"], answer: 1, explanation: "A perpetual calendar adjusts for all month lengths and leap years until 2100.", category: "Complications", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80" },
  { question: "Which brand makes the 'Navitimer' pilot's watch?", options: ["IWC", "Breitling", "Bell & Ross", "Longines"], answer: 1, explanation: "The Breitling Navitimer (1952) has a slide rule bezel for flight calculations.", category: "Brands", image: "https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?w=800&q=80" },
  { question: "What is sapphire crystal watch glass made from?", options: ["Natural sapphire", "Synthetic corundum (aluminum oxide)", "Tempered glass with sapphire coating", "Silicon dioxide"], answer: 1, explanation: "Sapphire crystal is synthetic corundum, scoring 9 on the Mohs hardness scale.", category: "Technical", image: "https://images.unsplash.com/photo-1526045431048-f857369baa09?w=800&q=80" },
  { question: "What is a 'NATO strap'?", options: ["Metal military bracelet", "Nylon strap threading under the case", "Rubber diving strap", "Leather deployment strap"], answer: 1, explanation: "NATO straps are one-piece nylon straps, originally issued to British MoD in 1973.", category: "Technical", image: "https://images.unsplash.com/photo-1509941943102-10c232fc9e89?w=800&q=80" },
  { question: "Patek Philippe says you never own one — you merely...", options: ["Borrow it from time", "Look after it for the next generation", "Hold it in trust", "Wear it with honor"], answer: 1, explanation: "One of the most iconic slogans in luxury advertising history.", category: "Brands", image: "https://images.unsplash.com/photo-1606744824163-985d376605aa?w=800&q=80" },
  { question: "A watch at 28,800 vph beats at what frequency?", options: ["4 Hz", "6 Hz", "8 Hz", "3 Hz"], answer: 0, explanation: "28,800 vph / 3,600 = 8 beats/sec. With 2 vibrations per oscillation, that's 4 Hz.", category: "Technical", image: "https://images.unsplash.com/photo-1455849318743-b2233052fcff?w=800&q=80" },
  { question: "Which country is Casio (G-Shock maker) from?", options: ["Switzerland", "Germany", "Japan", "United States"], answer: 2, explanation: "Casio is Japanese. The G-Shock was created in 1983 by engineer Kikuo Ibe.", category: "Brands", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80" },
  { question: "What is a 'minute repeater' complication?", options: ["Beeps every minute", "Chimes the time audibly on demand", "Counts down minutes", "Digital minute display"], answer: 1, explanation: "Minute repeaters use hammers and gongs to chime hours, quarters, and minutes.", category: "Complications", image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800&q=80" },
  { question: "What year was the first wristwatch made for a woman?", options: ["1810", "1868", "1904", "1920"], answer: 0, explanation: "Breguet created the first known wristwatch for the Queen of Naples in 1810.", category: "History", image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=800&q=80" },
  { question: "What does 'GMT' stand for on a watch?", options: ["Global Mechanical Timer", "Greenwich Mean Time", "German Master Timepiece", "Grand Mono Tourbillon"], answer: 1, explanation: "GMT watches track a second time zone referenced to Greenwich Mean Time.", category: "Complications", image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=800&q=80" },
  { question: "Which brand makes the 'Portugieser' collection?", options: ["Jaeger-LeCoultre", "IWC", "A. Lange & Sohne", "Glashutte Original"], answer: 1, explanation: "IWC's Portugieser originated in the 1930s when Portuguese merchants requested precision marine chronometers in wristwatch form.", category: "Brands", image: "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=800&q=80" },
  { question: "What is a 'power reserve' indicator?", options: ["Battery level display", "Shows remaining mainspring energy", "Water resistance meter", "Shock resistance rating"], answer: 1, explanation: "A power reserve indicator shows how much mainspring tension remains before the watch stops.", category: "Complications", image: "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=800&q=80" },
  { question: "What is 'Geneva Seal' (Poincon de Geneve)?", options: ["A waterproofing standard", "A quality hallmark for Geneva-made movements", "A brand name", "An anti-counterfeiting mark"], answer: 1, explanation: "The Geneva Seal certifies that a movement was made and finished in the Canton of Geneva to strict quality standards.", category: "Industry", image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800&q=80" },
  { question: "Which watch survived strapped to the outside of a spacecraft?", options: ["Rolex Submariner", "Omega Speedmaster", "Breitling Navitimer", "Seiko 6139"], answer: 1, explanation: "The Omega Speedmaster passed NASA's extreme testing and survived space exposure.", category: "History", image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=800&q=80" },
  { question: "What does 'Haute Horlogerie' mean?", options: ["High fashion watches", "High watchmaking / fine watchmaking", "Swiss-only production", "Handmade dials"], answer: 1, explanation: "Haute Horlogerie refers to the art of fine watchmaking at the highest level of craftsmanship.", category: "Industry", image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800&q=80" },
  { question: "What is a 'flyback' chronograph?", options: ["A chronograph that flies back to 12 o'clock", "Resets and restarts with a single push", "Counts backwards", "A pilot-specific complication"], answer: 1, explanation: "A flyback chronograph can reset and restart timing with one button press instead of three.", category: "Complications", image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800&q=80" },
  { question: "Which material is used in Swatch watches?", options: ["Titanium", "Plastic (synthetic)", "Ceramic", "Bronze"], answer: 1, explanation: "Swatch revolutionized the industry in 1983 with affordable plastic quartz watches.", category: "Technical", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80" },
  { question: "What is 'lume' on a watch?", options: ["A type of crystal", "Luminous paint on hands and markers", "A polishing technique", "A movement lubricant"], answer: 1, explanation: "Lume (luminous material like Super-LumiNova) glows in the dark for low-light readability.", category: "Technical", image: "https://images.unsplash.com/photo-1509941943102-10c232fc9e89?w=800&q=80" },
  { question: "What is a 'moonphase' complication?", options: ["Tidal prediction", "Displays current lunar phase", "Night/day indicator", "Astronomical calendar"], answer: 1, explanation: "A moonphase complication shows the current phase of the moon through a small aperture on the dial.", category: "Complications", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80" },
  { question: "Who founded Patek Philippe?", options: ["Antoine Norbert de Patek & Adrien Philippe", "Hans Wilsdorf", "Louis Breguet", "Ferdinand Berthoud"], answer: 0, explanation: "Antoine Norbert de Patek and Adrien Philippe founded the company in Geneva in 1851.", category: "History", image: "https://images.unsplash.com/photo-1606744824163-985d376605aa?w=800&q=80" },
  { question: "What is a 'regatta timer'?", options: ["A dive computer", "A countdown timer for yacht races", "A tide indicator", "A lap counter"], answer: 1, explanation: "Regatta timers count down the minutes before a sailing race start, popular in yachting watches.", category: "Complications", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80" },
  { question: "What does 'skeleton' mean in watchmaking?", options: ["Ultra-thin case", "Movement visible through cut-away dial", "Lightweight titanium", "Minimalist design"], answer: 1, explanation: "Skeleton watches have the dial and/or movement plates cut away to reveal the inner workings.", category: "Technical", image: "https://images.unsplash.com/photo-1495856458515-0637b144b168?w=800&q=80" },
  { question: "Which brand created the first automatic chronograph?", options: ["Zenith", "Heuer (TAG Heuer)", "Seiko", "All three simultaneously"], answer: 3, explanation: "In 1969, Zenith, Heuer-Breitling, and Seiko all independently released automatic chronographs.", category: "History", image: "https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?w=800&q=80" },
  { question: "What is 'Cotes de Geneve' finishing?", options: ["A type of crystal", "Decorative parallel wave pattern on movements", "A case polishing method", "A dial printing technique"], answer: 1, explanation: "Cotes de Geneve (Geneva stripes) are decorative parallel wave patterns applied to movement plates.", category: "Technical", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80" },
  { question: "What is the most expensive watch ever sold at auction?", options: ["Rolex Daytona 'Paul Newman'", "Patek Philippe Grandmaster Chime", "Breguet Marie Antoinette", "Vacheron Constantin 57260"], answer: 1, explanation: "The Patek Philippe Grandmaster Chime sold for $31.19 million at Christie's in 2019.", category: "History", image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80" },
  { question: "What does 'hacking' mean for a watch movement?", options: ["Modifying the movement", "Seconds hand stops when crown is pulled", "Illegal copying", "Adjusting the beat rate"], answer: 1, explanation: "A hacking movement stops the seconds hand when the crown is pulled out, allowing precise time setting.", category: "Movements", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80" },
  { question: "Which brand makes the 'Tank' watch?", options: ["Cartier", "Hermes", "Bulgari", "Chanel"], answer: 0, explanation: "The Cartier Tank, designed in 1917, was inspired by the shape of WWI Renault tanks.", category: "Brands", image: "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=800&q=80" },
  { question: "What is a 'jumping hour' display?", options: ["Hour hand that ticks like seconds", "Digital hour window that changes instantly", "Alarm that sounds each hour", "Hour hand that jumps between markers"], answer: 1, explanation: "A jumping hour uses a disc visible through a window that instantly changes at each hour.", category: "Complications", image: "https://images.unsplash.com/photo-1526045431048-f857369baa09?w=800&q=80" },
  { question: "What is 'perlage' (circular graining)?", options: ["A gem-setting technique", "Overlapping circular patterns on movement plates", "A dial texture", "A bezel design"], answer: 1, explanation: "Perlage is a decorative finishing of small overlapping circles applied to movement base plates.", category: "Technical", image: "https://images.unsplash.com/photo-1495856458515-0637b144b168?w=800&q=80" },
  { question: "Which watch brand has the longest continuous history?", options: ["Rolex", "Blancpain", "Vacheron Constantin", "Breguet"], answer: 2, explanation: "Vacheron Constantin was founded in 1755 and has never ceased production.", category: "History", image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80" },
  { question: "What is a 'tachymeter' bezel used for?", options: ["Measuring depth", "Calculating speed over a known distance", "Tracking a second time zone", "Measuring altitude"], answer: 1, explanation: "A tachymeter scale lets you calculate speed by timing how long it takes to cover a known distance.", category: "Technical", image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800&q=80" },
  { question: "What is a 'dress watch'?", options: ["A watch with a fabric strap", "A thin, elegant watch for formal occasions", "A watch with a white dial only", "A gold-plated watch"], answer: 1, explanation: "Dress watches are thin, understated timepieces designed to slip under a shirt cuff.", category: "Culture", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80" },
  { question: "What does 'METAS' certification mean?", options: ["Swiss-made guarantee", "Master Chronometer standard by Omega/Swiss Federal Institute", "Military equipment testing", "Movement accuracy standard"], answer: 1, explanation: "METAS certification tests for accuracy, magnetic resistance, and water resistance beyond COSC standards.", category: "Industry", image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=800&q=80" },
  { question: "What is a 'guilloche' dial?", options: ["A painted dial", "An engine-turned engraved pattern", "A digital display", "A mother-of-pearl dial"], answer: 1, explanation: "Guilloche is an intricate, repetitive pattern engraved into the dial using a rose engine lathe.", category: "Technical", image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800&q=80" },
  { question: "Which brand is known for the 'Reverso' flipping case?", options: ["Cartier", "Jaeger-LeCoultre", "Piaget", "Chopard"], answer: 1, explanation: "The Jaeger-LeCoultre Reverso was created in 1931 so polo players could flip the case to protect the crystal.", category: "Brands", image: "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=800&q=80" },
  { question: "What is 'bluing' of watch hands?", options: ["Painting hands blue", "Heating steel until it turns blue", "Using blue sapphire", "Anodizing aluminum"], answer: 1, explanation: "Bluing is achieved by heating steel to ~300C, creating a deep blue oxide layer that also prevents corrosion.", category: "Technical", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80" },
  { question: "What is a 'world timer' watch?", options: ["A watch sold worldwide", "Displays all 24 time zones simultaneously", "A watch with a world map dial", "A GMT with date"], answer: 1, explanation: "World timers show all 24 time zones at once, typically with a rotating city disc and 24-hour ring.", category: "Complications", image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=800&q=80" },
  { question: "What is the 'crown' of a watch?", options: ["The crystal on top", "The knob used to set time and wind", "The case back", "The bezel"], answer: 1, explanation: "The crown is the small knob on the side of the case used for winding and setting the watch.", category: "Technical", image: "https://images.unsplash.com/photo-1627037558426-c2d07beda3af?w=800&q=80" },
  { question: "What is a 'deployment clasp'?", options: ["A military-style buckle", "A folding clasp that keeps the strap looped", "A quick-release mechanism", "A screw-down buckle"], answer: 1, explanation: "A deployment (deployant) clasp folds and unfolds, keeping the strap in a loop so it doesn't fall off the wrist.", category: "Technical", image: "https://images.unsplash.com/photo-1509941943102-10c232fc9e89?w=800&q=80" },
  { question: "Which brand makes the 'Big Pilot' watch?", options: ["Breitling", "IWC", "Bell & Ross", "Zenith"], answer: 1, explanation: "IWC's Big Pilot (Grosse Fliegeruhr) features a distinctive large crown and clean pilot's dial.", category: "Brands", image: "https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?w=800&q=80" },
  { question: "What is 'Incabloc'?", options: ["A type of crystal", "A shock protection system for movements", "A waterproofing gasket", "A brand of watch tools"], answer: 1, explanation: "Incabloc is a spring-loaded shock protection system that prevents jewel bearings from breaking on impact.", category: "Movements", image: "https://images.unsplash.com/photo-1495856458515-0637b144b168?w=800&q=80" },
  { question: "What does 'helium escape valve' do?", options: ["Releases air during altitude changes", "Lets helium out during saturation diving decompression", "Ventilates the movement", "Equalizes pressure in space"], answer: 1, explanation: "During saturation diving, helium molecules enter the watch. The valve releases them during decompression to prevent crystal pop-off.", category: "Technical", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80" },
  { question: "What is a 'split-seconds' (rattrapante) chronograph?", options: ["Two chronograph hands that can time two events", "A chronograph that splits the dial", "A dual-timezone chronograph", "A chronograph with two pushers"], answer: 0, explanation: "A rattrapante has two chronograph hands — one can be stopped independently to record an intermediate time.", category: "Complications", image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800&q=80" },
  { question: "Which German town is famous for watchmaking?", options: ["Munich", "Glashutte", "Berlin", "Hamburg"], answer: 1, explanation: "Glashutte in Saxony is Germany's watchmaking capital, home to A. Lange & Sohne and Glashutte Original.", category: "History", image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800&q=80" },
  { question: "What is a 'digital' watch?", options: ["Any watch with a screen", "A watch displaying time with digits rather than hands", "A smartwatch", "A watch with LED lights"], answer: 1, explanation: "Digital watches display time numerically. The first mass-produced digital watch was the Hamilton Pulsar (1972).", category: "Technical", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80" },
  { question: "What is 'patina' in watch collecting?", options: ["A type of damage", "Natural aging that adds character to a dial or case", "A cleaning method", "A type of crystal coating"], answer: 1, explanation: "Patina refers to the natural aging of dials, bezels, and lume that collectors often prize for its uniqueness.", category: "Culture", image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80" },
  { question: "What is the 'mainspring' in a mechanical watch?", options: ["The main gear", "A coiled spring that stores energy", "The balance spring", "The winding stem"], answer: 1, explanation: "The mainspring is a coiled metal strip inside the barrel that stores energy when wound and releases it to power the movement.", category: "Movements", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80" },
  { question: "Which brand makes the 'Datejust'?", options: ["Omega", "Rolex", "Tudor", "Longines"], answer: 1, explanation: "The Rolex Datejust (1945) was the first wristwatch with an automatically changing date on the dial.", category: "Brands", image: "https://images.unsplash.com/photo-1627037558426-c2d07beda3af?w=800&q=80" },
  { question: "What is a 'co-axial' escapement?", options: ["A dual-axis tourbillon", "An escapement reducing friction, invented by George Daniels", "A quartz oscillator", "A type of balance wheel"], answer: 1, explanation: "The co-axial escapement, invented by George Daniels and adopted by Omega, reduces friction and the need for lubrication.", category: "Movements", image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=800&q=80" },
  { question: "What does 'Swiss Made' legally require?", options: ["Assembled in Switzerland", "Movement is Swiss, assembled in Switzerland, 60%+ value Swiss", "All parts made in Switzerland", "Designed by a Swiss person"], answer: 1, explanation: "Swiss Made requires a Swiss movement, final assembly and inspection in Switzerland, and at least 60% of manufacturing costs in Switzerland.", category: "Industry", image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=800&q=80" },
  { question: "What is a 'bezel'?", options: ["The glass covering the dial", "The ring surrounding the crystal on the case", "The case back", "The crown guard"], answer: 1, explanation: "The bezel is the ring around the crystal. It can be fixed, rotating (dive bezels), or have scales (tachymeter).", category: "Technical", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80" },
  { question: "Which brand is known for the 'Santos' aviator watch?", options: ["Breitling", "IWC", "Cartier", "Zenith"], answer: 2, explanation: "The Cartier Santos (1904) was designed for aviator Alberto Santos-Dumont — one of the first purpose-built wristwatches.", category: "History", image: "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=800&q=80" },
  { question: "What is 'jewel' count in a movement?", options: ["Number of diamonds on the dial", "Synthetic ruby bearings reducing friction", "Decorative gems in the case", "Crystal quality rating"], answer: 1, explanation: "Jewels are synthetic rubies used as bearings at friction points. A standard automatic has 21-25 jewels.", category: "Movements", image: "https://images.unsplash.com/photo-1495856458515-0637b144b168?w=800&q=80" },
  { question: "What is a 'tropical' dial?", options: ["A dial with palm tree motifs", "A dial that has changed color due to UV exposure over decades", "A dial designed for humid climates", "A colorful summer edition"], answer: 1, explanation: "Tropical dials have naturally faded or changed color from UV exposure, highly prized by vintage collectors.", category: "Culture", image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80" },
  { question: "What is the 'escapement' in a watch?", options: ["The case opening mechanism", "The device that controls energy release from the mainspring", "The crown mechanism", "The date-change mechanism"], answer: 1, explanation: "The escapement is the mechanism that controls the release of energy from the mainspring in measured amounts.", category: "Movements", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80" },
  { question: "Which brand makes the 'El Primero' movement?", options: ["Omega", "Rolex", "Zenith", "Patek Philippe"], answer: 2, explanation: "Zenith's El Primero (1969) was one of the first automatic chronograph movements, beating at a high 36,000 vph.", category: "Movements", image: "https://images.unsplash.com/photo-1587925358603-c2eea5305bbc?w=800&q=80" },
  { question: "What is a 'cathedral' hands style?", options: ["Hands shaped like cathedral windows", "Extra-long hands", "Skeleton hands", "Dauphine-shaped hands"], answer: 0, explanation: "Cathedral hands have a broad, open-worked design resembling Gothic cathedral windows, common on pilot watches.", category: "Technical", image: "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=800&q=80" },
  { question: "What is 'NOS' in watch collecting?", options: ["Not Original Swiss", "New Old Stock — unused vintage items", "Newly Overhauled Service", "Non-Original Strap"], answer: 1, explanation: "NOS means New Old Stock — items manufactured years ago but never sold or used, still in original condition.", category: "Culture", image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800&q=80" },
  { question: "What is a 'unidirectional' bezel?", options: ["Rotates both ways", "Only rotates counterclockwise for dive safety", "Fixed and non-rotating", "Rotates only clockwise"], answer: 1, explanation: "Dive watch bezels rotate only counterclockwise so accidental bumps only overestimate elapsed time, keeping divers safe.", category: "Technical", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80" },
  { question: "What is a 'manufacture' movement?", options: ["Any factory-made movement", "An in-house movement made by the brand itself", "A mass-produced caliber", "A movement made in a specific factory"], answer: 1, explanation: "A manufacture movement is designed and produced in-house by the watch brand, rather than sourced from suppliers like ETA.", category: "Industry", image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800&q=80" },
  { question: "What is the 'Vallée de Joux'?", options: ["A watch brand", "A Swiss valley that is the cradle of haute horlogerie", "A type of movement", "A finishing technique"], answer: 1, explanation: "The Vallée de Joux in Switzerland is home to many prestigious watchmakers including Audemars Piguet, Jaeger-LeCoultre, and Blancpain.", category: "History", image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80" },
  { question: "What is an 'annual calendar' complication?", options: ["Shows the year", "Adjusts for 30/31-day months but not February", "Same as perpetual calendar", "Shows day of the year (1-365)"], answer: 1, explanation: "An annual calendar automatically adjusts for 30 and 31-day months but needs manual correction at the end of February.", category: "Complications", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80" },
  { question: "What is 'DLC' coating on watches?", options: ["Diamond-Like Carbon — a hard, dark coating", "Dual Layer Ceramic", "Deep Lacquer Coating", "Digital Light Calibration"], answer: 0, explanation: "DLC (Diamond-Like Carbon) is an extremely hard, scratch-resistant black coating applied via vapor deposition.", category: "Technical", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80" },
  { question: "Which brand created the first quartz wristwatch?", options: ["Casio", "Citizen", "Seiko", "Bulova"], answer: 2, explanation: "Seiko released the Astron in 1969, the world's first quartz wristwatch, revolutionizing the industry.", category: "History", image: "https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=800&q=80" },
  { question: "What is a 'retrograde' display?", options: ["A backwards-running clock", "A hand that sweeps an arc then snaps back to start", "A vintage-style display", "A reverse chronograph"], answer: 1, explanation: "Retrograde displays use a hand that sweeps along an arc and instantly snaps back to the starting position.", category: "Complications", image: "https://images.unsplash.com/photo-1526045431048-f857369baa09?w=800&q=80" },
  { question: "What is 'Breguet numerals' style?", options: ["Roman numerals", "Italic Arabic numerals with a distinctive open style", "Block numerals", "Dot markers"], answer: 1, explanation: "Breguet numerals are a distinctive italic Arabic numeral style created by Abraham-Louis Breguet, still used today.", category: "Technical", image: "https://images.unsplash.com/photo-1606744824163-985d376605aa?w=800&q=80" },
  { question: "What is the 'Quartz Crisis'?", options: ["A shortage of quartz crystals", "The period when cheap quartz watches nearly destroyed Swiss mechanical watchmaking", "A quality control scandal", "A mining disaster"], answer: 1, explanation: "The Quartz Crisis (1970s-80s) saw Japanese quartz watches devastate the Swiss mechanical watch industry.", category: "History", image: "https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=800&q=80" },
  { question: "What is a 'cushion' case shape?", options: ["Round with lugs", "Square with rounded corners", "Rectangular", "Tonneau-shaped"], answer: 1, explanation: "Cushion cases are square or rectangular with softly rounded corners, resembling a pillow or cushion.", category: "Technical", image: "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=800&q=80" },
  { question: "What is a 'sonnerie' complication?", options: ["A solar-powered feature", "Automatically chimes at set intervals (hours/quarters)", "A musical alarm", "A sunrise/sunset indicator"], answer: 1, explanation: "A sonnerie (grande or petite) automatically strikes the hours and/or quarters without pressing a button.", category: "Complications", image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800&q=80" },
  { question: "What does 'Oyster' mean for Rolex?", options: ["A pearl dial", "The first waterproof watch case design", "A type of bracelet", "An oyster-shaped case"], answer: 1, explanation: "The Rolex Oyster (1926) was the first commercially successful waterproof wristwatch case.", category: "History", image: "https://images.unsplash.com/photo-1627037558426-c2d07beda3af?w=800&q=80" },
  { question: "What is a 'dead beat' seconds hand?", options: ["A broken seconds hand", "A seconds hand that ticks once per second like quartz", "A hand that doesn't move", "A retrograde seconds"], answer: 1, explanation: "A dead beat (seconde morte) seconds hand ticks in one-second jumps on a mechanical watch, mimicking quartz.", category: "Complications", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80" },
  { question: "What is 'Cerachrom'?", options: ["A type of steel", "Rolex's proprietary ceramic bezel material", "A crystal coating", "A movement alloy"], answer: 1, explanation: "Cerachrom is Rolex's scratch-resistant ceramic bezel insert material with color that won't fade.", category: "Technical", image: "https://images.unsplash.com/photo-1627037558426-c2d07beda3af?w=800&q=80" },
  { question: "What is a 'wandering hours' display?", options: ["A clock with no fixed position", "Hour numerals that travel across the dial indicating minutes", "A world time complication", "Randomly placed hour markers"], answer: 1, explanation: "Wandering hours use rotating discs with hour numerals that travel along a minute scale on the dial.", category: "Complications", image: "https://images.unsplash.com/photo-1526045431048-f857369baa09?w=800&q=80" },
  { question: "What is 'Parachrom' hairspring?", options: ["A parachute-shaped spring", "Rolex's paramagnetic niobium-zirconium alloy hairspring", "A shock absorber", "A mainspring type"], answer: 1, explanation: "Parachrom is Rolex's proprietary hairspring alloy that is paramagnetic and 10x more resistant to shocks.", category: "Movements", image: "https://images.unsplash.com/photo-1627037558426-c2d07beda3af?w=800&q=80" },
  { question: "What is a 'field watch'?", options: ["A watch for farmers", "A rugged, legible military-inspired watch", "A watch with a compass", "A chronograph for sports"], answer: 1, explanation: "Field watches are military-inspired timepieces emphasizing durability, legibility, and simplicity.", category: "Culture", image: "https://images.unsplash.com/photo-1509941943102-10c232fc9e89?w=800&q=80" },
  { question: "What is 'silicon' used for in modern movements?", options: ["Watch cases", "Escapement and hairspring components for anti-magnetism", "Dial material", "Crystal coating"], answer: 1, explanation: "Silicon is used for escapement wheels and hairsprings because it's antimagnetic, lightweight, and needs no lubrication.", category: "Movements", image: "https://images.unsplash.com/photo-1495856458515-0637b144b168?w=800&q=80" },
  { question: "What is a 'tool watch'?", options: ["A watch used to fix things", "A purpose-built watch for a specific professional activity", "A cheap everyday watch", "A watch with built-in tools"], answer: 1, explanation: "Tool watches are designed for specific activities — dive watches, pilot watches, and racing chronographs are all tool watches.", category: "Culture", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80" },
  { question: "What is 'Geneva striping' also known as?", options: ["Perlage", "Cotes de Geneve", "Snailing", "Anglage"], answer: 1, explanation: "Geneva striping (Cotes de Geneve) consists of parallel decorative lines applied to movement bridges and plates.", category: "Technical", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80" },
  { question: "What is a 'lugs' on a watch?", options: ["Decorative bumps on the dial", "Projections on the case that attach the strap", "Screw heads on the case back", "Crown guards"], answer: 1, explanation: "Lugs are the projections extending from the watch case where the strap or bracelet attaches.", category: "Technical", image: "https://images.unsplash.com/photo-1509941943102-10c232fc9e89?w=800&q=80" },
  { question: "What is a 'complication' in watchmaking?", options: ["A manufacturing defect", "Any function beyond basic timekeeping", "A complex case design", "A difficult repair"], answer: 1, explanation: "A complication is any feature beyond hours, minutes, and seconds — date, chronograph, moonphase, etc.", category: "Industry", image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800&q=80" },
  { question: "What is 'Superlative Chronometer' certification?", options: ["A COSC standard", "Rolex's in-house standard of -2/+2 sec/day", "An ISO rating", "A METAS certification"], answer: 1, explanation: "Rolex's Superlative Chronometer certification guarantees accuracy to -2/+2 seconds per day, stricter than COSC.", category: "Industry", image: "https://images.unsplash.com/photo-1627037558426-c2d07beda3af?w=800&q=80" },
  { question: "What is a 'regulator' dial layout?", options: ["A dial with only one hand", "Separate sub-dials for hours, minutes, and seconds", "A dial with a built-in thermometer", "A dial showing power reserve"], answer: 1, explanation: "Regulator dials display hours, minutes, and seconds on separate axes for maximum precision reading.", category: "Complications", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80" },
  { question: "What is 'anglage' (beveling)?", options: ["Angling the watch on display", "Polishing 45-degree chamfers on movement edges", "Setting the bezel angle", "Adjusting the crown angle"], answer: 1, explanation: "Anglage is the hand-finishing of 45-degree bevels on movement bridges and plates, a hallmark of fine finishing.", category: "Technical", image: "https://images.unsplash.com/photo-1495856458515-0637b144b168?w=800&q=80" },
  { question: "What is a 'micro-rotor' movement?", options: ["A very small watch", "An automatic movement with a small rotor recessed into the movement", "A quartz oscillator", "A miniature tourbillon"], answer: 1, explanation: "Micro-rotor movements use a small, recessed winding rotor allowing a thinner movement profile.", category: "Movements", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80" },
  { question: "What is 'tritium' in vintage watches?", options: ["A type of crystal", "A radioactive luminous material used before Super-LumiNova", "A movement lubricant", "A case alloy"], answer: 1, explanation: "Tritium was used for luminous dials until the 1990s. It has a half-life of ~12 years and is now replaced by Super-LumiNova.", category: "History", image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80" },
  { question: "What is a 'barrel' in a watch movement?", options: ["The case shape", "The container housing the mainspring", "The crown tube", "The balance wheel housing"], answer: 1, explanation: "The barrel is a cylindrical container that houses the coiled mainspring and transmits its energy to the gear train.", category: "Movements", image: "https://images.unsplash.com/photo-1495856458515-0637b144b168?w=800&q=80" },
  { question: "What does 'haute frequence' mean for a movement?", options: ["High fashion", "High frequency — typically 36,000 vph or above", "High altitude rated", "High water resistance"], answer: 1, explanation: "High-frequency movements beat at 36,000 vph (5 Hz) or more, offering smoother seconds hands and potentially better accuracy.", category: "Movements", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80" },
  { question: "What is a 'cabochon' on a watch crown?", options: ["A screw-down mechanism", "A polished gemstone set into the crown", "A rubber grip", "A logo engraving"], answer: 1, explanation: "A cabochon is a smooth, polished gemstone (often sapphire or spinel) set into the crown, a signature of brands like Cartier.", category: "Technical", image: "https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=800&q=80" },
];

// ══════════════════════════════════════════════════════════════
//  Game State
// ══════════════════════════════════════════════════════════════
const QUIZ_LENGTH = 10;
const LETTERS = ['A', 'B', 'C', 'D'];
let questions = [];
let idx = 0;
let score = 0;
let locked = false;
let history = [];

const $ = id => document.getElementById(id);

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startQuiz() {
  questions = shuffle(allQuestions).slice(0, QUIZ_LENGTH);
  idx = 0; score = 0; locked = false; history = [];
  showScreen('quizScreen');
  renderQuestion();
}

function renderQuestion() {
  locked = false;
  const q = questions[idx];
  $('qCounter').textContent = `Question ${idx + 1} / ${QUIZ_LENGTH}`;
  $('qScore').textContent = `Score: ${score}`;
  $('progressBar').style.width = `${(idx / QUIZ_LENGTH) * 100}%`;
  $('qImage').src = q.image;
  $('qImage').alt = q.question;
  $('qNumber').textContent = `Q${idx + 1}`;
  $('qCategory').textContent = q.category;
  $('qText').textContent = q.question;
  $('feedbackBox').className = 'feedback-box';
  $('fbTitle').textContent = '';
  $('fbText').textContent = '';
  $('nextArea').classList.remove('show');
  renderWatchCounter();
  const list = $('optionsList');
  list.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.innerHTML = `<span class="letter">${LETTERS[i]}</span><span>${opt}</span>`;
    btn.addEventListener('click', () => pick(i, btn));
    list.appendChild(btn);
  });
  const card = $('questionCard');
  card.style.animation = 'none';
  card.offsetHeight;
  card.style.animation = 'fadeSlideIn 0.45s cubic-bezier(0.2,0.8,0.2,1) forwards';
}

function renderWatchCounter() {
  const container = $('watchCounter');
  const cx = 70, cy = 70, r = 52, markerR = 10;
  const TOTAL = QUIZ_LENGTH;

  // Build SVG
  let svg = `<div class="clock-face"><svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">`;

  // Outer ring — glass effect
  svg += `<circle cx="${cx}" cy="${cy}" r="66" fill="rgba(255,255,255,0.55)" stroke="rgba(0,0,0,0.07)" stroke-width="1.5"/>`;
  svg += `<circle cx="${cx}" cy="${cy}" r="66" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="0.5"/>`;

  // Inner track ring
  svg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(0,0,0,0.04)" stroke-width="1" stroke-dasharray="3 3"/>`;

  // Minute tick marks (60 small ticks like a real watch)
  for (let i = 0; i < 60; i++) {
    const angle = (i * 6 - 90) * Math.PI / 180;
    const isHour = i % 6 === 0; // every 6th tick aligns with a question marker
    if (isHour) continue; // skip where question markers go
    const innerR = isHour ? 58 : 61;
    const outerR = 64;
    const x1 = cx + innerR * Math.cos(angle);
    const y1 = cy + innerR * Math.sin(angle);
    const x2 = cx + outerR * Math.cos(angle);
    const y2 = cy + outerR * Math.sin(angle);
    svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(0,0,0,0.08)" stroke-width="0.5"/>`;
  }

  // Question markers positioned like clock hours
  for (let i = 0; i < TOTAL; i++) {
    // Clock positions: 12 o'clock = top, going clockwise
    // For 10 items spread evenly: each takes 36 degrees, starting from 12 o'clock
    const angleDeg = (i * 360 / TOTAL) - 90; // -90 to start at 12 o'clock
    const angleRad = angleDeg * Math.PI / 180;
    const mx = cx + r * Math.cos(angleRad);
    const my = cy + r * Math.sin(angleRad);

    let fill, stroke, strokeW, textColor, textContent, glowFilter = '';

    if (i < history.length) {
      if (history[i].correct) {
        fill = 'rgba(46, 139, 87, 0.15)';
        stroke = '#2E8B57';
        strokeW = 2;
        textColor = '#2E8B57';
        textContent = '✓';
        glowFilter = ` filter="url(#glowCorrect)"`;
      } else {
        fill = 'rgba(192, 57, 43, 0.15)';
        stroke = '#C0392B';
        strokeW = 2;
        textColor = '#C0392B';
        textContent = '✗';
        glowFilter = ` filter="url(#glowWrong)"`;
      }
    } else if (i === idx) {
      fill = 'rgba(139, 115, 53, 0.15)';
      stroke = '#8B7335';
      strokeW = 2.5;
      textColor = '#8B7335';
      textContent = i + 1;
      glowFilter = ` filter="url(#glowCurrent)"`;
    } else {
      fill = 'rgba(255,255,255,0.5)';
      stroke = 'rgba(0,0,0,0.1)';
      strokeW = 1;
      textColor = 'rgba(0,0,0,0.25)';
      textContent = i + 1;
    }

    svg += `<circle class="clock-marker" cx="${mx}" cy="${my}" r="${markerR}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}"${glowFilter}/>`;
    svg += `<text class="clock-marker-text" x="${mx}" y="${my}" text-anchor="middle" dominant-baseline="central" fill="${textColor}" font-size="${typeof textContent === 'number' ? 7.5 : 9}">${textContent}</text>`;
  }

  // Center hub — layered for depth
  svg += `<circle cx="${cx}" cy="${cy}" r="8" fill="rgba(255,255,255,0.7)" stroke="rgba(0,0,0,0.06)" stroke-width="1"/>`;
  svg += `<circle cx="${cx}" cy="${cy}" r="4.5" fill="#8B7335"/>`;
  svg += `<circle cx="${cx}" cy="${cy}" r="2" fill="#C4A95A"/>`;

  // Clock hand pointing to current question
  const handAngleDeg = (idx * 360 / TOTAL) - 90;
  const handAngleRad = handAngleDeg * Math.PI / 180;
  const handLen = r - markerR - 4;
  const hx = cx + handLen * Math.cos(handAngleRad);
  const hy = cy + handLen * Math.sin(handAngleRad);
  // Tail (opposite direction, short)
  const tailLen = 10;
  const tx = cx - tailLen * Math.cos(handAngleRad);
  const ty = cy - tailLen * Math.sin(handAngleRad);

  svg += `<line class="clock-hand" x1="${tx}" y1="${ty}" x2="${hx}" y2="${hy}" stroke="#8B7335" stroke-width="2" stroke-linecap="round" opacity="0.7"/>`;

  // Glow filters
  svg += `<defs>
    <filter id="glowCorrect" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2" result="blur"/>
      <feFlood flood-color="#2E8B57" flood-opacity="0.3"/>
      <feComposite in2="blur" operator="in"/>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="glowWrong" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2" result="blur"/>
      <feFlood flood-color="#C0392B" flood-opacity="0.3"/>
      <feComposite in2="blur" operator="in"/>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="glowCurrent" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2.5" result="blur"/>
      <feFlood flood-color="#8B7335" flood-opacity="0.35"/>
      <feComposite in2="blur" operator="in"/>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>`;

  svg += `</svg></div>`;
  container.innerHTML = svg;
}

function pick(i, btn) {
  if (locked) return;
  locked = true;
  const q = questions[idx];
  const correct = i === q.answer;
  const allBtns = $('optionsList').querySelectorAll('.option');
  allBtns.forEach(b => b.classList.add('locked'));
  allBtns[q.answer].classList.add('is-correct');
  if (!correct) btn.classList.add('is-wrong');
  if (correct) score++;
  $('qScore').textContent = `Score: ${score}`;
  $('fbTitle').textContent = correct ? '✓  Correct!' : '✗  Not quite';
  $('fbText').textContent = q.explanation;
  $('feedbackBox').className = `feedback-box show ${correct ? 'correct-fb' : 'wrong-fb'}`;
  history.push({ q, selected: i, correct });
  renderWatchCounter();
  $('nextArea').classList.add('show');
  $('nextBtn').textContent = idx === QUIZ_LENGTH - 1 ? 'See Results →' : 'Next Question →';
}

function nextQuestion() {
  idx++;
  idx >= QUIZ_LENGTH ? showResults() : renderQuestion();
}

function showResults() {
  showScreen('resultsScreen');
  $('finalScore').textContent = score;
  $('progressBar').style.width = '100%';
  let title, msg;
  if (score === QUIZ_LENGTH) { title = 'Flawless Victory!'; msg = "You're a true horologist — every answer perfect. 🏆"; }
  else if (score >= 8) { title = 'Impressive!'; msg = 'You really know your timepieces. Just a couple slipped by. 👏'; }
  else if (score >= 6) { title = 'Well Done!'; msg = "Solid knowledge. A few more deep dives and you'll be an expert."; }
  else if (score >= 4) { title = 'Getting There!'; msg = "You've got the fundamentals. Keep exploring the world of watches."; }
  else { title = 'Keep Learning!'; msg = 'Every watch enthusiast starts somewhere. Time to explore! ⌚'; }
  $('resultsTitle').textContent = title;
  $('resultsMsg').textContent = msg;
}

function showReview() {
  showScreen('reviewScreen');
  const list = $('reviewList');
  list.innerHTML = '';
  history.forEach((h, i) => {
    const color = h.correct ? 'var(--correct)' : 'var(--wrong)';
    const icon = h.correct ? '✓' : '✗';
    const item = document.createElement('div');
    item.className = 'review-item';
    item.innerHTML = `
      <div class="review-item-img"><img src="${h.q.image}" alt="Q${i+1}"></div>
      <div class="review-item-body">
        <div class="ri-q"><span style="color:${color}">${icon}</span> Q${i+1}: ${h.q.question}</div>
        <div class="ri-answer" style="color:${color}">Your answer: ${h.q.options[h.selected]}</div>
        ${!h.correct ? `<div class="ri-answer" style="color:var(--correct)">Correct: ${h.q.options[h.q.answer]}</div>` : ''}
        <div class="ri-explanation">${h.q.explanation}</div>
      </div>`;
    list.appendChild(item);
  });
}
