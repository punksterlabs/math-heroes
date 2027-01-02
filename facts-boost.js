// ============================================================================
// MATH HEROES — FACTS BOOST & TRUE-RANDOM DISCOVERY ENGINE
// Standalone classic script (zero-build, works via file:// & GitHub Pages)
// Expands all 130 vehicles to 10-11 unique kid-friendly facts (1,300+ total)
// and upgrades window.FactEngine with Fisher-Yates randomness, anti-repeat
// ring buffer, smart badges, getSurpriseFact(), and getRandomVehicle().
// ============================================================================
(function () {
  'use strict';

  if (window.__FACTS_BOOST_APPLIED__) return;
  const ALL_VEHICLES = window.VEHICLES_DB;
  if (!Array.isArray(ALL_VEHICLES) || ALL_VEHICLES.length === 0) return;
  window.__FACTS_BOOST_APPLIED__ = true;

  // ==========================================================================
  // 1. CURATED KID-FRIENDLY REAL-WORLD FACTS FOR ALL 130 VEHICLES
  //    (5-6 fresh, vivid, accurate facts per vehicle — zero filler duplicates!)
  // ==========================================================================
  const BOOST_FACTS = {
    // -------------------- STARTER & TABLE CARS (1-12) --------------------
    car_mcmurtry: [
      'Even standing completely still at 0 km/h, its twin electric fans suck down with 2,000 kg of force — as heavy as a full-grown hippo sitting on the roof!',
      'Its fans spin so fiercely that it sounds like a mini fighter jet roaring down a tiny country lane!',
      'Because the car is barely over 1 meter tall, an average 7-year-old stands taller than its carbon roof!',
      'Its twin rear fans let it blast through corners pulling over 3 Gs — pressing the driver sideways like a roller coaster loop!',
      'Built in Gloucestershire, England, the Spéirling runs on pure battery power with ZERO exhaust pipes or tailpipe smoke!'
    ],
    car_bmw_m4: [
      'Its steering wheel was co-designed with esports sim racers so you can literally unplug it from the real racecar and clip it onto a gaming rig!',
      'At full race pace, its giant carbon-ceramic brakes heat up past 600°C — hot enough to melt solid aluminum!',
      'Its wide flared fenders hide super-sticky racing slicks that are nearly twice as wide as a normal family car’s tires!',
      'Built at BMW’s Dingolfing plant alongside street M4s before engineers strip out the back seats and weld in a steel safety cage!',
      'Its headlights shine bright yellow motorsport beams so slower cars instantly spot it closing in during 24-hour night races!'
    ],
    car_koenig_jesko: [
      'In June 2024, the Jesko Absolut smashed the 0–400–0 km/h world record in just 27.83 seconds — faster than most kids tie their shoes!',
      'Its flat-plane crankshaft is the lightest V8 crankshaft ever made at just 12.5 kg, letting the engine rev to 8,500 RPM in a blink!',
      'Even its front hood has deep jet-style vents that dump trapped air out of the wheel arches so the nose never lifts at 500 km/h!',
      'Its famous "dihedral synchro-helix" doors swing outward and straight upward like robot wings with a single button press!',
      'Every Koenigsegg carries a tiny Ghost emblem on the engine cover to honor the Swedish Air Force fighter squadron that once flew from its factory!'
    ],
    v_10: [
      'Its Eurofighter EJ200 jet engine alone makes over 90 kilonewtons of thrust — roughly the pull of 180 family cars combined!',
      'To build a safe test track, engineers hand-cleared 16,500 tons of tiny pebbles off a dried South African desert lakebed!',
      'At 1,000 km/h, every single square meter of the Bloodhound’s nose fights 12 tons of rushing air pressure!',
      'Its cockpit is a handmade carbon-fiber survival cell strong enough to shield the driver from desert stones flying like bullets!',
      'A tiny racecar V8 engine is hidden inside just to act as the fuel pump for the rocket booster!'
    ],
    v_4: [
      'During a single 2-hour Grand Prix race, an F1 driver can lose up to 3 kilograms of body weight from cockpit heat and huge G-forces!',
      'Its titanium skid block underneath scrapes the tarmac at 330 km/h, shooting bright golden showers of sparks behind the car!',
      'The carbon-fiber Halo bar above the driver’s helmet is strong enough to hold the weight of a full London double-decker bus!',
      'Its hybrid energy system harvests glowing heat from the brakes and exhaust to add an extra 160 horsepower of electric boost!',
      'At full speed, its brakes stop the W15 from 300 km/h to 100 km/h in barely 2 seconds — pushing the driver forward at 5 Gs!'
    ],
    v_6: [
      'Standing over 2.2 meters tall and nearly 6 meters long, the G63 6×6 towers over almost every pickup truck on the road!',
      'Its six massive 37-inch off-road tires are each taller than a golden retriever standing on its paws!',
      'Only around 100 of these wild six-wheeled monsters were ever built in Graz, Austria!',
      'It carries two giant fuel tanks holding 159 liters combined so it can cross huge deserts without stopping for gas!',
      'Despite looking like a military tank, the rear cargo bed is lined with polished bamboo wood like a luxury speedboat!'
    ],
    v_8: [
      'Its cockpit is shaped like a teardrop fighter jet canopy, and the driver sits with their feet raised up just like a Formula 1 racer!',
      'Because the screaming V12 is so loud inside, drivers wear noise-canceling helicopter-style headsets to talk to their passenger!',
      'There are ZERO wing mirrors on the outside — tiny cameras hidden in the flanks beam the rear view to screens inside the cabin!',
      'Its entire body is pure carbon fiber with not a single steel structural part anywhere in the chassis!',
      'Aston Martin named it "Valkyrie" after the Norse sky warriors, following their tradition of legendary "V" names like Vantage and Vulcan!'
    ],
    v_11: [
      'Named after a spiny New Zealand lizard called the tuatara, which has the fastest-evolving DNA of any animal on Earth!',
      'Its teardrop fighter-jet shape gives it a drag coefficient of just 0.279 — slicing through air cleaner than almost any supercar!',
      'Its custom 5.9-liter twin-turbo V8 unleashes up to 1,750 horsepower on E85 biofuel — enough to power 10 everyday hatchbacks!',
      'Designer Jason Castriota styled its side winglets and rear buttresses to channel wind smoothly over the tail without a giant wing!',
      'Weighing only 1,247 kg dry, it packs more horsepower per kilogram than many jet fighters!',
      'Built in Richland, Washington, every Tuatara’s carbon monocoque is baked in a giant high-pressure oven called an autoclave!'
    ],
    v_14: [
      'Its glowing illuminated BMW kidney grille lights up the night at Le Mans so fans in the grandstands can spot it from a kilometer away!',
      'Inside is a 4.0-liter twin-turbo V8 originally descended from BMW’s legendary DTM touring-car racing engine!',
      'In pit lane, the BMW M Hybrid V8 glides silently on pure electric power before firing up its roaring V8 at 60 km/h!',
      'Its huge dorsal shark fin keeps the racecar arrow-straight if it ever slides sideways at 340 km/h!',
      'Teams of three drivers take turns piloting it non-stop for 24 straight hours — covering over 5,000 kilometers in one race!'
    ],
    v_16: [
      'In 2019, a Chiron Super Sport 300+ hit 490.48 km/h at Ehra-Lessien — becoming the first production car to break 300 mph!',
      'Its tail was stretched 25 centimeters longer than a normal Chiron so rushing wind leaves the rear smoothly without swirling!',
      'Every single Chiron Super Sport is painted by hand over 600+ hours, with up to 8 layers of gleaming clearcoat!',
      'Even its front fenders have nine tiny circular vents inspired by the classic 1990s Bugatti EB110 to release trapped wheel-well pressure!',
      'Its titanium exhaust tips are 3D-printed and stacked vertically so the massive rear diffuser can suck the car onto the asphalt!'
    ],
    v_17: [
      'Its 6.6-liter twin-turbo V8 is nicknamed "Fury" and blasts 1,817 horsepower — more than two Formula 1 cars put together!',
      'Its steering wheel is shaped like an airplane yoke and packs gear paddles plus mode dials right under the driver’s thumbs!',
      'Hennessey builds each Venom F5 in Sealy, Texas, with a carbon-fiber tub weighing only 86 kg — light enough for two adults to lift!',
      'Its engine bay window lets you peek straight at the glowing twin turbos and golden heat shielding underneath!',
      'In 2024, an F5 Revolution set a blazing production lap record at Circuit of the Americas in Texas!',
      'An F5 tornado has winds above 419 km/h — and the Venom F5 is engineered to outrun even that monster storm!'
    ],
    v_18: [
      'Because it uses a genuine F1 engine, the catalytic converters have to electrically pre-heat for a minute before the V6 wakes up!',
      'Two electric motors drive the front wheels independently, letting it launch out of hairpin corners like a slingshot!',
      'Its shark fin and roof air scoop feed cool air directly into the turbocharger just like Lewis Hamilton’s championship F1 car!',
      'It lapped the 20.8-km Nürburgring Nordschleife in 6 minutes 29.09 seconds — shattering the street-legal production car record!',
      'Inside the cabin, the seats are bolted into the carbon floor and the pedals slide forward and back to fit the driver!'
    ],

    // -------------------- BMW FLEET (13-17) --------------------
    car_bmw_m3gtr: [
      'Became a pop-culture superstar as the iconic silver-and-blue cover car of Need for Speed: Most Wanted!',
      'Its giant louvered hood vents pour out scorching V8 heat so the engine stays cool during 12-hour endurance races!',
      'Its exhaust pipes exit straight out the side under the doors instead of the rear bumper to save weight!',
      'Its dry-sump oil system keeps lubricating the racing V8 even when huge cornering forces slam the car sideways!',
      'Weighed only 1,100 kg in full race trim — hundreds of kilograms lighter than a standard street M3!'
    ],
    car_bmw_m8: [
      'Its all-wheel-drive xDrive system can switch off the front wheels completely to turn it into a pure rear-wheel drift machine!',
      'Launches from 0 to 100 km/h in just 3.2 seconds — out-accelerating many exotic mid-engine supercars!',
      'Its laser headlights can illuminate the road up to 600 meters ahead — longer than six soccer fields lined up!',
      'Twin twin-scroll turbochargers sit nestled inside the "V" of the 8-cylinder engine for instant throttle punch!',
      'Its roof is sculpted with a classic "double-bubble" contour made from super-light carbon-fiber reinforced plastic!'
    ],
    car_bmw_m1: [
      'Styled by Italian design master Giorgetto Giugiaro — the same artist who sketched the DeLorean time-machine car!',
      'In 1979 and 1980, Formula 1 legends like Niki Lauda raced identical M1 Procars against each other before F1 races!',
      'It is the ONLY BMW ever built with TWO BMW roundel badges on the rear — one on each corner!',
      'Its 3.5-liter inline-6 engine was so brilliant that BMW later dropped it into the very first BMW M5 super sedan!',
      'Only 453 BMW M1 cars were ever produced, making it one of the rarest treasures in BMW history!'
    ],
    car_bmw_i8: [
      'Its tiny 1.5-liter 3-cylinder gas engine teams up with an electric front motor to deliver sports-car thrills while sipping fuel!',
      'Its body was built using a lightweight carbon-fiber passenger cell called "LifeDrive" bolted onto an aluminum chassis!',
      'The BMW i8 was one of the very first production cars in the world offered with futuristic laser headlights!',
      'Air channels carved between the rear fenders and roof act like invisible flying buttresses to slice through wind!',
      'Its futuristic styling looked so much like a sci-fi spaceship that it starred in Mission: Impossible before even going on sale!'
    ],
    car_bmw_m5cs: [
      'Even the back-seat passengers get two sculpted carbon-fiber racing bucket seats instead of a normal bench!',
      'Its signature yellow daytime running lights pay tribute to classic GT endurance racecars!',
      'Sheds 70 kilograms compared to a regular M5 Competition using a carbon hood, carbon roof, and lighter sound insulation!',
      'Sprints 0–100 km/h in 2.9 seconds while comfortably carrying four people and their luggage!',
      'Its matte Frozen Deep Green paint and gold-bronze grille make it look like a stealth fighter in a tuxedo!'
    ],

    // -------------------- MERCEDES FLEET (18-22) --------------------
    car_merc_gtbs: [
      'Its flat-plane-crank 4.0-liter V8 produces 720 horsepower and screams with a wild, razor-sharp racing snarl!',
      'Its double-decker carbon rear wing has a motorized upper flap that tilts up during heavy braking to act as an airbrake!',
      'In 2020, it conquered the Nürburgring in 6 minutes 43.6 seconds — briefly holding the production car lap record!',
      'Its wide Panamericana front grille has 14 vertical slats inspired by the 1952 300 SL Carrera Panamericana race winner!',
      'Giant shark-gill louvers cut into the front fenders vent hot air away from the brakes and add extra front downforce!'
    ],
    car_merc_sls: [
      'Served as the official Formula 1 Safety Car for five straight seasons, leading the world’s fastest racers through rain and crashes!',
      'When both gullwing doors swing open, the car looks like a giant silver albatross getting ready to take off!',
      'Its naturally aspirated 6.2-liter V8 roars with a thunderous rumble that echoes off tunnels like rolling lightning!',
      'Mercedes also built a bright neon-yellow electric version — the SLS AMG Electric Drive — with four wheel motors!',
      'Its carbon-fiber driveshaft connects the front engine to the rear gearbox while weighing less than 5 kilograms!'
    ],
    car_merc_300sl: [
      'Its iconic gullwing doors weren’t just for style — its super-strong tubular frame had high side sills, so normal doors wouldn’t fit!',
      'It was the first production four-stroke car in history to use direct mechanical fuel injection — tech borrowed from WWII aircraft engines!',
      'To help drivers climb over the tall sill, its steering wheel actually tilted downward out of the way!',
      'The "SL" in its name stands for "Super-Leicht" — German for "Super Light"!',
      'Weighed only around 1,300 kg yet blasted past 260 km/h back in 1955 when most family cars topped out at 120 km/h!'
    ],
    car_merc_clk: [
      'Built so fast for FIA GT1 racing that engineers had to design and build the very first car in just 128 days!',
      'Its 6.9-liter naturally aspirated V12 made over 600 horsepower and was later enlarged to 7.3 liters for the Pagani Zonda!',
      'Its doors lift diagonally forward, and the entire rear clamshell hinges open to reveal race-car suspension springs!',
      'To keep luggage space in a pure racecar, Mercedes tucked two tiny leather storage lockers right inside the lower door sills!',
      'When brand new in 1998, it held the Guinness World Record as the most expensive production car on Earth!'
    ],
    car_merc_slr: [
      'Co-developed by Mercedes-Benz and McLaren Formula 1 engineers in Woking, England!',
      'Its supercharged 5.4-liter V8 makes a howling fighter-jet whine alongside twin side-pipe exhaust thunder!',
      'Under hard braking from high speed, its rear spoiler flips up to a steep 65-degree angle like a landing jet’s airbrake!',
      'Its sculpted nose cone and twin front fins were modeled directly after McLaren’s Formula 1 racecars of the 2000s!',
      'Even its start button hides under a dramatic flip-up red metal cap right on top of the gear shifter!'
    ],

    // -------------------- KOENIGSEGG FLEET (23-28) --------------------
    car_koenig_regera: [
      'Because it has NO traditional gearbox, its hydraulic coupling smoothly blends electric power at low speed with V8 fury at high speed!',
      'Its removable carbon-fiber roof panel pops off and stows neatly right underneath the front hood!',
      'Its rear wing folds completely flush into the bodywork when parked so the tail looks smooth as a spaceship!',
      'Its fishtail-shaped exhaust slot was crafted by Akrapovič out of titanium and hides right inside the rear diffuser!',
      'Its three electric motors work together with the twin-turbo V8 to push 2,000 Newton-meters of neck-snapping torque!'
    ],
    car_koenig_agera: [
      'In November 2017, factory driver Niklas Lilja blasted an Agera RS to an official two-way average of 447.19 km/h on a closed Nevada highway!',
      'During that legendary Nevada run, it actually peaked at 457.94 km/h in one direction — almost half the speed of a jumbo jet!',
      '"Agera" means "To Take Action" in Swedish, and only 25 Agera RS megacars were ever built!',
      'Uses ultra-light hollow carbon-fiber Aircore wheels that save 40% weight compared to regular alloy rims!',
      'Its active rear wing automatically flattens out at high speed to reduce wind drag, then snaps upright to help brake!',
      'Every Agera RS packs a 5.0-liter twin-turbo V8 weighing just 189 kg — lighter than many tiny 4-cylinder engines!'
    ],
    car_koenig_one1: [
      'Its name "One:1" celebrates achieving the dream ratio of 1 horsepower for every 1 kilogram of curb weight — 1,360 hp and 1,360 kg!',
      'Its active GPS-guided suspension actually remembers racetrack corners and adjusts the wings and ride height automatically!',
      'Instead of hanging under the tail, its giant rear wing mounts from the TOP like a Le Mans prototype for cleaner airflow!',
      'Its turbochargers were 3D-printed from titanium to create smoother internal curves than traditional casting could ever make!',
      'Smashed the 0–300–0 km/h world record in 2015 in a jaw-dropping 17.95 seconds!'
    ],
    car_koenig_sadair: [
      'Christian von Koenigsegg’s dad Jesko rode the racehorse Sadair’s Spear in his very last race back in 1976!',
      'Its ultra-light carbon-fiber Triplex suspension uses a hidden third horizontal shock absorber to stop the tail from squatting on launch!',
      'Massive hood extractors and front dive planes press the front tires into the tarmac for razor-sharp racetrack turn-in!',
      'Even its 7-spoke Aircore carbon wheels are directionally shaped like turbine blades to pull hot air off the brakes!',
      'Smashed the production lap record at Sweden’s Gotland Ring circuit right after its debut!'
    ],
    car_koenig_gemera: [
      'Four tall adults can sit inside — and it even has EIGHT cupholders (four heated and four chilled!) inside a 400 km/h megacar!',
      'Two giant single-piece doors swing upward to open BOTH the front and back rows at the same time — no middle pillar at all!',
      'Its optional "Dark Matter" electric motor makes 800 horsepower by itself while weighing only 39 kilograms!',
      'Paired with the Jesko’s twin-turbo V8, the Gemera unleashes a mind-melting 2,300 horsepower — the strongest family car ever conceived!',
      'Has rear-wheel steering so its long 4-seat body turns tightly like a nimble little city car!'
    ],
    car_koenig_cc850: [
      'Its genius Engage Shift System (ESS) lets the driver row a 6-speed gated stick shift with a clutch pedal OR flip it into a 9-speed automatic!',
      'Even the gear ratios change depending on which drive mode you choose — Track Mode gives tighter gears than Highway Mode!',
      'Built to celebrate both Koenigsegg’s 20th production anniversary and Christian von Koenigsegg’s 50th birthday!',
      'Its telephone-dial forged wheels and triple round taillights pay homage to the very first 2002 Koenigsegg CC8S!',
      'Weighs 1,385 kg and makes 1,385 horsepower on E85 — achieving a magical 1-to-1 power-to-weight ratio just like the One:1!',
      'Only 70 CC850 hypercars were commissioned worldwide — and every single one sold out almost instantly!'
    ],

    // -------------------- ASTON MARTIN FLEET (29-33) --------------------
    car_aston_db5: [
      'First became a global legend in the 1964 spy movie Goldfinger — sparking generations of kids to dream of secret-agent gadgets!',
      'Its smooth aluminum body was hand-hammered over thin steel tubes using an Italian craft called "Superleggera" (Super Light)!',
      'Inside, it features classic Smiths dial gauges and a sleek wooden-rimmed steering wheel!',
      'Aston Martin actually built 25 brand-new "Continuation" DB5s in 2020 complete with working smoke screens and revolving plates!',
      'In 1963, its 282-horsepower engine made it faster than almost any other 4-seat grand tourer on Earth!'
    ],
    car_aston_dbs: [
      'The "770" in its name stands for 770 metric horsepower (759 bhp) blasting out of its 5.2-liter twin-turbo V12!',
      'Its massive horseshoe carbon hood vent sucks scorching engine heat straight out into the rushing wind!',
      'Only 499 DBS 770 Ultimate coupes and convertibles were hand-built as the grand finale of this V12 generation!',
      'Its rear tires are huge 305-millimeter rollers — wider than a soccer ball — to put all 900 Nm of torque onto the pavement!',
      'Its solid carbon-ceramic brake discs measure 410 millimeters across — as wide as an extra-large family pizza!'
    ],
    car_aston_vantage: [
      'Its racing twin-turbo 4.0-liter V8 battles non-stop at the 24 Hours of Daytona, Spa, and Le Mans!',
      'The iconic bright lime-and-green Aston Martin racing livery makes it stand out instantly in a 60-car pack!',
      'Built-in pneumatic air jacks pop out of the floor in the pits, lifting the entire racecar off the ground in one second!',
      'Its huge hood nostrils and front splitter keep the tires glued to wet or dry racetracks for 24 straight hours!',
      'Even its windshield is heated and coated to resist pebbles flying off rival cars at 280 km/h!'
    ],
    car_aston_victor: [
      'Built by Aston Martin’s secret Q Division using the carbon tub of a One-77 and the racing suspension of a track-only Vulcan!',
      'Named after Victor Gauntlett, the passionate leader who helped save Aston Martin in the 1980s!',
      'Its Cosworth-tuned 7.3-liter V12 makes 836 horsepower — making it the most powerful manual-gearbox Aston Martin ever made!',
      'Its dark green paint is called "Pentland Green" and its retro muscular fenders recall the wild 1970s Aston V8 Vantage!',
      'Inside, it sports a solid walnut gear knob and a racecar steering wheel stolen straight from the track-only Vulcan!'
    ],
    car_aston_amr24: [
      'Painted in shimmering Aston Martin Racing Green with neon lime pinstripes built for Formula 1’s global circuits!',
      'Its sculpted floor hides complex Venturi tunnels that pull the car downward like an upside-down airplane wing!',
      'Its tiny 1.6-liter hybrid turbo V6 revs above 12,000 RPM and achieves over 50% thermal efficiency — double a normal car engine!',
      'Each AMR24 carries over 300 tiny sensors streaming live speed, tire heat, and wind data back to engineers at Silverstone!',
      'Two-time World Champion Fernando Alonso helped tune its razor-sharp cornering balance!'
    ],

    // -------------------- FERRARI, LAMBO, PORSCHE, MCLAREN, BUGATTI, PAGANI & ICONS (34-56) --------------------
    car_ferrari_f40: [
      'It was the very last Ferrari personally approved by company founder Enzo Ferrari before he passed away in 1988!',
      'To save every gram, its red paint was sprayed so thin you can actually see the woven Kevlar-carbon pattern peeking through!',
      'Inside, there are no carpets, no radio, and simple pull-cords instead of heavy metal door handles!',
      'Its clear slatted rear window shows off the glowing twin-turbo V8 engine like a trophy in a museum case!',
      'Built to celebrate Ferrari’s 40th birthday, its giant molded rear wing made it the ultimate bedroom wall poster of the 1980s!'
    ],
    car_ferrari_laferrari: [
      'Its name literally translates to "The Ferrari" — because Ferrari believed it summed up everything the company stood for!',
      'Its screaming 6.3-liter V12 revs all the way to 9,250 RPM while its F1-style HY-KERS electric motor fills in instant torque!',
      'Hidden flaps under the front nose and rear diffuser move silently by themselves to boost cornering grip!',
      'Only 499 coupes were originally built — plus a 500th special car auctioned for $7 million to help Italian earthquake relief!',
      'Its seats are built directly into the carbon tub, so each owner had their driving position custom-fitted at the Maranello factory!',
      'Sprints from 0 to 200 km/h in under 7 seconds — faster than most cars reach 100 km/h!'
    ],
    car_ferrari_499p: [
      'In 2023, the 499P won the 100th-anniversary 24 Hours of Le Mans — Ferrari’s first overall victory there in 58 years!',
      'It went back-to-back by winning the legendary 24 Hours of Le Mans AGAIN in 2024!',
      'Its 3.0-liter twin-turbo V6 powers the rear wheels while a front electric motor kicks in above 190 km/h for all-wheel traction!',
      'The "499" in its name stands for 499 cubic centimeters — the exact size of each of its six cylinders!',
      'Its glowing horizontal rear light blade stretches across the back like a red lightsaber cutting through the Le Mans night!'
    ],
    car_ferrari_sf90: [
      'It is the very first street-legal Ferrari in the ultra-exclusive "XX" laboratory program — wearing a giant fixed carbon rear wing!',
      'Its twin-turbo V8 and three electric motors unleash 1,016 horsepower, blasting 0–100 km/h in just 2.3 seconds!',
      'An "Extra Boost" track button delivers brief bursts of extra electric thrust right as you rocket out of corners!',
      'Two deep hood S-ducts pull air in at the front bumper and shoot it over the windshield to glue the front tires down!',
      'Only 799 SF90 XX Stradale coupes were built, wearing triple front fender louvers inspired by classic Ferrari racecars!',
      'Generates 530 kilograms of downforce at 250 km/h — about the weight of a full-grown polar bear pressing on the wings!'
    ],
    car_lambo_revuelto: [
      'Powered by a brand-new 6.5-liter naturally aspirated V12 PLUS three electric motors for a wild 1,001 horsepower!',
      'Its twin hexagonal exhaust pipes sit way up high between the taillights so the giant rear diffuser stays completely clear!',
      'Can sneak quietly out of a neighborhood in pure silent Electric Mode before unleashing its 9,500-RPM V12 roar on the track!',
      'Named after a famous brave Spanish fighting bull from Barcelona in 1880 — "Revuelto" also means "unruly" in Spanish!',
      'Features 13 different drive mode combinations, from whisper-quiet Città (City) to ferocious Corsa (Track)!',
      'Its exposed engine bay lets anyone peek straight at the glowing 12-cylinder masterpiece with no cover hiding it!'
    ],
    car_lambo_svj: [
      'Its clever ALA 2.0 active aero system can actually push MORE downforce onto just the INSIDE wheels while turning a corner!',
      '"SVJ" stands for "Super Veloce Jota" — Italian for "Super Fast" plus a nod to Lamborghini’s fiercest track cars!',
      'Conquered the 20.6-km Nürburgring in 6 minutes 44.97 seconds — holding the production car crown in 2018!',
      'Its hollow carbon rear wing hides internal air channels that open or shut in under half a second!',
      'Its 759-horsepower V12 spits blue flames from its high-mounted twin exhaust pipes during high-speed downshifts!',
      'Only 900 SVJ coupes were built, plus 63 special "SVJ 63" editions honoring Lamborghini’s 1963 birth year!'
    ],
    car_lambo_countach: [
      'The name "Countach!" is a surprised Italian slang shout — roughly meaning "Whoa! Look at that!" when someone first saw it!',
      'It was the very first production Lamborghini to introduce upward-swinging scissor doors!',
      'Because its rear window was tiny, drivers famously opened the scissor door and sat on the sill just to reverse into parking spots!',
      'Its razor-flat spaceship wedge shape was sketched by young designer Marcello Gandini and still looks futuristic 50 years later!',
      'Early versions even had a tiny roof "periscope" mirror tunnel so the driver could see backward over the V12 engine!',
      'Its giant rear tires were 345 millimeters wide — among the widest street tires ever fitted to a production car!'
    ],
    car_porsche_gt3rs: [
      'Instead of a front trunk, Porsche stuffed a giant angled radiator right in the nose and vented the hot air over the roof!',
      'Its swan-neck rear wing stands HIGHER than the car’s roof — the first production Porsche ever built like that!',
      'At 285 km/h, its active front flaps and massive rear wing create 860 kg of downforce — twice as much as the older GT3 RS!',
      'Its 4.0-liter flat-6 engine has ZERO turbos yet screams all the way to a spine-tingling 9,000 RPM!',
      'Four rotary dials right on the steering wheel let the driver tune suspension stiffness and corner balance mid-lap!'
    ],
    car_porsche_918: [
      'Formed the legendary "Hypercar Holy Trinity" of the 2010s alongside the Ferrari LaFerrari and McLaren P1!',
      'Its short "top-pipe" exhausts exit straight above the V8 engine so hot air leaves fast without heating the hybrid battery!',
      'Became the first street-legal production car to break the 7-minute barrier around the Nürburgring (6 min 57 sec)!',
      'Its 4.6-liter V8 was born from Porsche’s RS Spyder Le Mans racecar and revs cleanly to 9,150 RPM!',
      'Can silently cruise on pure electricity at up to 150 km/h before firing up its roaring V8!'
    ],
    car_porsche_919: [
      'After winning Le Mans three times in a row, Porsche broke all the racing rules to unleash this unrestricted 1,160-hp "Evo" monster!',
      'In 2018, it smashed the all-time Nürburgring Nordschleife lap record in an unreal 5 minutes 19.55 seconds — averaging 233 km/h!',
      'It also beat a Formula 1 car’s lap record around Belgium’s famous Spa-Francorchamps circuit!',
      'Its tiny 2.0-liter turbo V4 engine makes 720 horsepower all by itself, teamed with a 440-hp electric front axle!',
      'Weighs just 849 kg dry — lighter than a mini city hatchback while generating more downforce than a Formula 1 car!'
    ],
    car_mclaren_f1: [
      'Designer Gordon Murray insisted the whole car weigh barely 1,138 kg — even the stereo speaker magnets were specially shrunk to save grams!',
      'Its tool kit was forged from ultra-lightweight titanium and custom-molded to snap into a hidden side locker!',
      'Even a standard street-based McLaren F1 GTR entered the 1995 24 Hours of Le Mans and shocked the world by WINNING overall!',
      'Two tiny electric fans hidden inside the rear diffuser help smooth airflow at high speed!',
      'Only 106 McLaren F1s were ever built — making them worth over $20 million each today!'
    ],
    car_mclaren_senna: [
      'Named after three-time Formula 1 legend Ayrton Senna, whose motto was pure focus on racetrack speed!',
      'Its giant carbon rear wing sits on tall swan-neck pillars and produces 800 kg of downforce at 250 km/h!',
      'Weighs just 1,198 kg dry — the lightest street-legal McLaren road car since the legendary 1990s McLaren F1!',
      'Every carbon-ceramic brake disc takes SEVEN MONTHS to bake and cure in special high-heat ovens!',
      'Its engine start button is mounted up on the ceiling panel like a fighter jet cockpit switch!'
    ],
    car_mclaren_p1: [
      'In Race Mode, its hydraulic suspension drops 50 mm closer to the ground and stiffens by 300% like a true racecar!',
      'Its huge rear wing extends 300 mm backward and tilts automatically to act as both an F1 DRS flap and an airbrake!',
      'Its electric motor fills every split-second of turbo lag, giving instant rocket punch the moment you touch the gas!',
      'Its sculpted curved headlights are shaped exactly like McLaren’s famous "speedmark" swoosh logo!',
      'Only 375 road-going McLaren P1s were hand-assembled at the space-age McLaren Technology Centre in Woking!'
    ],
    car_mclaren_solus: [
      'Started life as a wild virtual concept car inside the Gran Turismo video game before McLaren actually built 25 real ones!',
      'To climb in, the entire glass fighter-jet canopy slides forward along rails — there are no doors at all!',
      'Its naturally aspirated 5.2-liter V10 engine revs past 10,000 RPM and weighs under 1,000 kg total!',
      'Produces over 1,200 kg of downforce — more than its own entire body weight!',
      'Won the 2023 Goodwood Festival of Speed Timed Shootout, rocketing up the hill in just 45.34 seconds!'
    ],
    car_bugatti_bolide: [
      'Weighs only 1,450 kg dry yet packs a 1,600-hp quad-turbo W16 — giving it near Formula 1 acceleration!',
      'Its dimpled roof air scoop actually pops up tiny golf-ball-like bubbles at high speed to cut wind drag by 10%!',
      'Generates nearly 3,000 kg of downforce at top speed — enough to crush three small cars downward!',
      'Its dramatic X-shaped taillights honor Chuck Yeager’s supersonic Bell X-1 rocket plane!',
      'Only 40 track-only Bolides were built, and every owner gets custom-molded racing seats and pit-crew training!'
    ],
    car_bugatti_tourbillon: [
      'Its naturally aspirated 8.3-liter V16 engine was co-developed with Cosworth and screams cleanly to 9,000 RPM with ZERO turbos!',
      'Its steering wheel rim spins around a FIXED center hub so the 600-piece Swiss mechanical watch gauges stay upright!',
      'Named after the "tourbillon" — a spinning miniature cage invented in 1801 to make luxury pocket watches ultra-accurate!',
      'Its three electric motors add 800 horsepower on top of the 1,000-hp V16 for 1,800 total horsepower!',
      'Its hidden central touchscreen folds completely out of sight so the cabin stays timeless like a mechanical masterpiece!',
      'Only 250 Tourbillons will be hand-built in Molsheim, France, starting at 1,800 horsepower and 445 km/h!'
    ],
    car_pagani_zondar: [
      'Its AMG-built 6.0-liter racing V12 screams so loud (over 107 decibels!) that many racetracks have to give it special noise permission!',
      'Smashed the Nürburgring lap record for production-based cars in 2010 with a scorching 6 minutes 47.5 seconds!',
      'Even its suspension wishbones are milled out of solid blocks of aerospace aluminum and gleaming titanium!',
      'Only 15 Zonda R hypercars were ever handcrafted in Modena, Italy — each one a rolling museum sculpture!',
      'Its sequential racing gearbox bangs through gears in just 20 milliseconds — faster than a blink of an eye!',
      'Weighs just 1,070 kg dry thanks to its woven Carbo-Titanium safety cell!'
    ],
    car_pagani_utopia: [
      'While most modern hypercars went automatic, Pagani gave the Utopia a gleaming exposed 7-speed manual stick shift!',
      'Horacio Pagani skipped giant dashboard touchscreens and crafted solid milled-aluminum switches that click like camera lenses!',
      'Its sculpted body took over six years of wind-tunnel magic so it stays glued to the road without giant bolted-on wings!',
      'Powered by a hand-built twin-turbo 6.0-liter AMG V12 unleashing 852 horsepower to the rear wheels!',
      'Its signature four round tailpipes sit inside a glowing ceramic-coated circle right at the center of the tail!',
      'Only 99 Utopia coupes were built, each taking months of hand-fitting by Italian artisans!'
    ],
    car_rimac_nevera: [
      'Named after a sudden, mighty lightning storm that races across the Adriatic Sea near Croatia!',
      'Its four liquid-cooled electric motors and 120-kWh battery pack rocket it from 0 to 400 km/h and back to 0 in just 29.93 seconds!',
      'Its built-in AI Driving Coach uses 12 ultrasonic sensors and 13 cameras to give live racetrack tips to the driver!',
      'Croatia’s Rimac built the Nevera from the ground up — founder Mate Rimac started in a home garage at age 21!',
      'Can complete a standing quarter-mile drag race in 8.25 seconds — quicker than almost any street car in history!'
    ],
    car_gtr_nismo: [
      'Each 3.8-liter twin-turbo V6 engine is hand-assembled in a dust-free clean room by one of only five Japanese "Takumi" master builders!',
      'Its computerized ATTESA all-wheel-drive system shifts power between front and rear wheels in milliseconds for unstoppable grip!',
      'Its racing cockpit screen was designed with Polyphony Digital — the creators of the Gran Turismo video games!',
      'Its twin turbochargers come straight from Nissan’s GT3 endurance racecar for lightning-fast boost!',
      'Weighs over 1,700 kg yet corners so furiously it earned the legendary nickname "Godzilla" on racetracks!',
      'Its signature four round glowing red taillights have been a Skyline and GT-R trademark for over 50 years!'
    ],
    car_ford_gt: [
      'Built to celebrate Ford’s historic 1967 Le Mans victory — only 67 track-only Mk IV cars were hand-built!',
      'Its stretched "longtail" carbon body has dramatic flying buttresses that tunnel air smoothly to the huge rear wing!',
      'Powered by a twin-turbo EcoBoost V6 cranked past 800 horsepower with zero street-car restrictions!',
      'Uses spool-valve racing shocks that adjust stiffness dynamically over bumpy racetrack curbs!',
      'Unlike the road car, its headlights are replaced by smooth carbon covers and blazing endurance LED strips!',
      'Its entire body is crafted by Canadian racecar specialist Multimatic — the same team that built Ford’s Le Mans winner!'
    ],
    car_viper_acr: [
      'Its colossal 8.4-liter naturally aspirated V10 is the largest engine ever installed in a modern production sports car!',
      'Its towering 1.87-meter-wide carbon rear wing and massive front splitter create nearly 800 kg of downforce!',
      'Set 13 different racetrack lap records across America — beating exotic supercars costing five times more!',
      'Its front tires are huge 295-mm racing rubber — wider than the REAR tires on many sports cars!',
      'No paddle shifters here — drivers shift all 645 horsepower manually with a tough 6-speed stick shift!',
      'Its name "ACR" stands for American Club Racer — a street-legal beast built purely to dominate road courses!'
    ],
    car_redbull_rb17: [
      'Designed by legendary Formula 1 wizard Adrian Newey — the genius behind 12+ F1 World Championship cars!',
      'Its Cosworth 4.5-liter naturally aspirated V10 revs to an ear-splitting 15,000 RPM — screaming like a 2000s F1 car!',
      'Weighs under 900 kilograms yet generates up to 1,700 kg of downforce — nearly DOUBLE its own weight!',
      'Combines its 1,000-hp V10 with a 200-hp electric motor that also acts as reverse gear and fills every gearshift!',
      'Only 50 RB17 hypercars will ever be built at Red Bull’s Milton Keynes Formula 1 factory in England!',
      'Engineered to pull up to 5 Gs in corners and match real Formula 1 lap times around Grand Prix tracks!'
    ],

    // -------------------- 20 LEGENDARY HYPERCARS (57-76) --------------------
    hc_speedtail: [
      'At 5.14 meters long, the Speedtail is longer than a big family SUV — shaped like a liquid raindrop to slip through air!',
      'Its top-of-the-windshield glass tints darker at the tap of a button so it needs NO sun visors at all!',
      'Its 1,055-hp hybrid V8 hits 403 km/h — making it the fastest McLaren road car ever created!',
      'Only 106 Speedtails were built — the exact same legendary production number as the 1990s McLaren F1!',
      'Its front nose badge can be ordered in solid 18-karat white gold inlaid with carbon fiber!'
    ],
    hc_daytona_sp3: [
      'Celebrates Ferrari’s legendary 1-2-3 photo-finish victory at the 1967 24 Hours of Daytona!',
      'Its wraparound windshield curves like an astronaut’s helmet visor, with a removable targa roof for open-sky V12 thunder!',
      'Its 829-horsepower 6.5-liter engine was the most powerful naturally aspirated V12 road engine Ferrari had ever built at launch!',
      'Over 20 horizontal sculpted strakes wrap around its entire rear tail like futuristic Venetian blinds!',
      'Uses clever underbody "chimneys" to suck air out from under the floor without needing a big rear wing!'
    ],
    hc_veyron_ss: [
      'In 2010, Bugatti test driver Pierre-Henri Raphanel hit 431.07 km/h — setting the Guinness World Record for fastest production car!',
      'Uses TEN separate cooling radiators — including ones for the engine, gearbox, oil, air conditioning, and twin intercoolers!',
      'Its bright orange-and-exposed-black-carbon paint job is called the "World Record Edition" — only 5 wore those exact colors!',
      'Its 1,200-hp quad-turbo W16 accelerates 0–100 km/h in 2.5 seconds even though the car weighs nearly 1,900 kg!',
      'Each set of special Michelin PAX tires for the Veyron costs around $40,000 and is X-rayed at the factory for perfection!'
    ],
    hc_sian: [
      'It was Lamborghini’s very first hybrid production car — pairing a 785-hp V12 with a 34-hp electric motor built right into the gearbox!',
      'Its supercapacitor is three times lighter than a lithium-ion battery of the same power and discharges energy in a flash!',
      'The "FKP 37" in its name honors Ferdinand Karl Piëch, born in 1937, who helped bring Lamborghini into the modern hypercar era!',
      'Four smart rear cooling vanes open automatically using heat-sensitive materials — zero electric motors or wires needed!',
      'Its six glowing hexagonal taillights pay tribute to the iconic Lamborghini Countach!'
    ],
    hc_t50: [
      'Its 400-millimeter rear fan spins up to 7,000 RPM and can boost downforce by 50% OR cut drag to help hit top speed!',
      'Features six smart aero modes — including "V-Max Boost" which packs extra ram-air into the V12 for 700 horsepower!',
      'Even its 6-speed manual gearbox weighs only 80.5 kg and clicks through gates like a precision Swiss rifle bolt!',
      'Its driver sits dead-center like a jet pilot, with room for two friends tucked slightly behind on the left and right!',
      'Only 100 road-going T.50s were built in Surrey, England — plus 25 wild track-only T.50s Niki Lauda editions!'
    ],
    hc_huayra_r: [
      'Its 6.0-liter V12-R revs cleanly to 9,000 RPM and weighs just 198 kilograms — super light for a 12-cylinder beast!',
      'Generates 1,000 kilograms of downforce at 320 km/h while weighing only 1,050 kg dry!',
      'Special muffler kits can be bolted onto its quad exhaust so it can still roar on tracks with strict sound limits!',
      'Its seats are molded directly into the Carbo-Titanium tub with fireproof Nomex foam that shapes to the driver!',
      'Pagani even built a matching racing simulator cockpit that lets Huayra R owners practice tracks from home!'
    ],
    hc_evija: [
      'Its name "Evija" (pronounced Eh-vee-yah) means "The First in Existence" — Lotus’s first all-electric British hypercar!',
      'Can charge its battery from 0% to 80% in just 12 minutes on an ultra-fast charger!',
      'Its tiny glowing red ribbon taillights trace right around the edges of its giant Venturi air tunnels like jet afterburners!',
      'Accelerates from 0 to 300 km/h in under 9 seconds — out-sprinting almost every gas hypercar ever made!',
      'Only 130 Evijas were planned — honoring Lotus’s internal "Type 130" project code!'
    ],
    hc_fxxk_evo: [
      'Its "K" stands for KERS (Kinetic Energy Recovery System) — Formula 1 tech that recycles braking energy into rocket boost!',
      'Its upgraded Evo aero package boosted downforce by 23% over the original FXX-K — reaching 830 kg at top speed!',
      'Instead of a normal rear-view mirror, a roof-mounted HD camera streams wide-angle track video straight to a cockpit screen!',
      'Its giant double-element rear wing teams up with twin side winglets and a tall shark fin like a Le Mans prototype!',
      'Its screaming 6.3-liter V12 engine alone makes 860 hp at 9,200 RPM before the electric boost even joins in!'
    ],
    hc_divo: [
      'Weighs 35 kilograms less than a Chiron thanks to lighter wheels, a carbon intercooler cover, and even skipping heavy storage cubbies!',
      'Its wide front NACA roof duct funnels cool air straight back into the scorching 1,500-hp quad-turbo W16 engine!',
      'Every single one of the 40 Divos sold out to loyal Bugatti collectors before the public even saw the car!',
      'Corners at a dizzying 1.6 Gs of sideways grip — sticking to twisty tracks far harder than a standard Chiron!',
      'Its custom matte titanium-silver and turquoise-blue "Divo Racing Blue" paint was mixed exclusively for this hypercar!'
    ],
    hc_battista: [
      'Shares its blistering quad-motor electric heart with the Rimac Nevera, wrapped in hand-crafted Italian Pininfarina elegance!',
      'Its four electric motors unleash 2,340 Newton-meters of torque — enough twist to haul a freight train!',
      'Features a custom "SUONO PURO" exterior soundscape tuned to a musical 54-hertz frequency so pedestrians hear its futuristic hum!',
      'Only 150 Battistas are hand-built in Cambiano, Italy — each taking over 1,250 hours to finish!',
      'Can silently cruise up to 476 kilometers on a single charge when you are not blasting 0–100 km/h in 1.86 seconds!'
    ],
    hc_czinger_21c: [
      'Its passenger sits directly BEHIND the driver in a narrow center-line cockpit — just like a two-seat fighter jet!',
      'Its 3D-printed hollow metal suspension arms look like futuristic alien bones — super strong yet feather-light!',
      'Packs 1,250 horsepower (up to 1,350 hp upgrade!) into a body weighing under 1,250 kg for a 1:1 power-to-weight ratio!',
      'Its 2.88-liter V8 is one of the smallest yet most power-dense production V8 engines ever built!',
      'In 2024, the 21C shattered the Goodwood Hillclimb production car record in 48.83 seconds!'
    ],
    hc_essenza: [
      'Its 830-horsepower 6.5-liter V12 is the most powerful naturally aspirated V12 Lamborghini has ever built!',
      'Generates 1,200 kilograms of downforce at 250 km/h — MORE downforce than a professional GT3 racecar!',
      'Its pushrod rear suspension bolts straight onto the gearbox casing just like a modern Formula 1 car!',
      'Every buyer gets their own private climate-controlled garage box at Lamborghini’s factory in Italy with 24/7 webcam viewing!',
      'Its steering wheel was inspired directly by Formula 1 — packed with race telemetry displays and glowing shift lights!'
    ],
    hc_mclaren_w1: [
      'Joins the legendary McLaren F1 and McLaren P1 as the third "1" car in McLaren’s royal hypercar bloodline!',
      'Its brand-new "Anhedral" gullwing doors hinge from the roof and double as air ducts feeding the side radiators!',
      'Its seats are molded directly into the carbon Aerocell tub — the driver pulls a lever to slide the pedals and steering wheel toward them!',
      'Sprints 0–200 km/h in a blistering 5.8 seconds and 0–300 km/h in under 12.7 seconds using ONLY its two rear tires!',
      'Only 399 McLaren W1 hypercars will ever be built — and every single one was claimed before its public reveal!'
    ],
    hc_ferrari_f80: [
      'Its clever staggered "1+1" cabin puts the bright red driver seat slightly ahead of the black passenger seat to make the body narrower and sleeker!',
      'Launches 0–100 km/h in 2.15 seconds and 0–200 km/h in 5.75 seconds — the fastest-accelerating road Ferrari ever built!',
      'Its 3.0-liter V6 alone produces 900 horsepower — an astonishing 300 horsepower per liter!',
      'Only 799 Ferrari F80s will be made to celebrate Ferrari’s upcoming 80th anniversary in 2027!',
      'Its black front nose band pays tribute to the classic 1968 Ferrari 365 GTB/4 Daytona’s iconic dark visor!'
    ],
    hc_mistral: [
      'Two giant carbon air scoops sit right behind the driver’s and passenger’s headrests, feeding roaring W16 intake sound straight to their ears!',
      'Its glowing X-shaped taillights aren’t just cool art — they double as vents sucking hot air out of the side oil coolers!',
      'Only 99 W16 Mistrals were built, costing €5 million each and selling out before the very first car hit the road!',
      'With zero roof overhead at 453 km/h, its curved wraparound windshield deflects hurricane-force wind smoothly over the cockpit!',
      'Its gear shifter holds a tiny amber insert sculpted with Rembrandt Bugatti’s famous "Dancing Elephant" statue!'
    ],
    hc_codalunga: [
      'At just 1,280 kilograms dry, this stretched longtail hypercar weighs less than a typical compact hatchback!',
      'Its rear clamshell opens in one massive sweeping piece — spanning over 3.7 square meters of hand-laid carbon fiber!',
      'Finished in soft matte heritage paints inspired by classic 1960s racecars instead of glossy modern clearcoat!',
      'Two Pagani collectors actually approached Horacio Pagani with the dream idea, sparking this ultra-rare 5-car masterpiece!',
      'Its twin-turbo 6.0-liter V12 packs 840 horsepower beneath a sleek, wingless rear deck with four flush active flaps!'
    ],
    hc_veneno: [
      'Unveiled in 2013 to celebrate Lamborghini’s 50th birthday — turning heads worldwide like an alien stealth fighter on wheels!',
      'Its carbon-fiber wheel rims have built-in turbine rings that pump cool air straight onto the glowing brake rotors!',
      'Its huge central shark fin and triple-adjustable rear wing stabilize its 750-hp V12 past 355 km/h!',
      'Only 4 coupes (1 museum car + 3 customer cars) and 9 open-top roadsters were ever made — making it one of the rarest Lamborghinis ever!',
      'Its razor-sharp wheel arches act like miniature tunnels, separating turbulent air away from the side intakes!'
    ],
    hc_centodieci: [
      'Weighs 20 kilograms less than a Chiron thanks to lightweight wiper blades, carbon stabilizers, and a crisp white throwback design!',
      'Its tiny sleek horseshoe grille and narrow slit headlights modernize the iconic 1991 Bugatti EB110 Super Sport!',
      'Its 1,600-hp W16 engine sits visibly beneath a clear glass showcase panel — unlike the covered engine on the standard Chiron!',
      'Soccer superstar Cristiano Ronaldo is famously one of the only 10 lucky owners on planet Earth!',
      'Generates massive rear stability with a permanently mounted carbon wing and quad stacked exhaust pipes!'
    ],
    hc_zenvo_aurora: [
      'Named after the shimmering Aurora Borealis (Northern Lights) that dance across the night skies of Scandinavia!',
      'Its 6.6-liter quad-turbo V12 revs all the way to 9,800 RPM — making 1,250 hp on gas alone plus 600 hp from electric motors!',
      'Nearly 70% of its ultra-stiff carbon-fiber monocoque is left dramatically exposed like a mechanical exoskeleton!',
      'Comes in two flavors: the sleek 450 km/h "Tur" (Touring) grand tourer and the giant-winged "Agil" track warrior!',
      'Even its front suspension arms are 3D-printed and exposed right through the sculpted aerodynamic nose!'
    ],
    hc_devel16: [
      'Unveiled at the Dubai International Motor Show, its sci-fi fighter-jet silhouette blew up across the entire internet!',
      'Its monstrous 12.3-liter V16 engine was built by Steve Morris Engines in Michigan using four huge 81-mm turbochargers!',
      'Standing beside it, its twin jet-nozzle tailpipes are big enough to fit a basketball right inside each one!',
      'Engineered in three dreamed-up power tiers — starting at a V8 and climbing to a wild quad-turbo V16 track prototype!',
      'Its long needle-sharp wedge body stretches over 5.3 meters long — longer than a full-size pickup truck!'
    ],

    // -------------------- ALL 54 AIRCRAFTS (77-130) --------------------
    air_spitfire: [
      'When diving at full throttle, the Spitfire’s Rolls-Royce Merlin engine made a famous musical whistle that pilots recognized from miles away!',
      'Its iconic elliptical wing was designed so the wingtips wouldn’t stall during tight dogfight turns!',
      'Some Spitfires were stripped of paint, polished bright pink or pale blue, and sent flying 12 kilometers high as unarmed photo-spy planes!',
      'During the 1940 Battle of Britain, Spitfires could climb 1,000 meters in barely one minute to intercept high-flying raiders!',
      'More than 60 restored Spitfires still roar through airshow skies today — over 85 years after its first flight!'
    ],
    air_boeing_747: [
      'Joe Sutter and his team ("The Incredibles") designed the very first Boeing 747 in just 28 months — using pencils and slide rules!',
      'Its iconic upper-deck "hump" was originally invented so the front nose could hinge upward to swallow huge cargo pallets!',
      'NASA even bolted two special 747s with mounting struts to carry the 100-ton Space Shuttle piggyback across America!',
      'At 76.3 meters long, the 747-8 is longer than a 25-story building lying sideways on the runway!',
      'Its four massive GEnx jet engines have scalloped "chevron" back edges that cut engine roar to keep airport neighborhoods quieter!'
    ],
    air_f22: [
      'Its golden-tinted cockpit canopy is coated with real microscopic gold-indium oxide to bounce enemy radar beams away from the pilot’s helmet!',
      'Two Pratt & Whitney F119 engines give it more thrust than its own takeoff weight — letting it accelerate STRAIGHT UP like a rocket!',
      'Its flat rectangular exhaust nozzles flatten and cool hot jet exhaust so heat-seeking sensors have trouble spotting it!',
      'Can execute the jaw-dropping "Pugachev’s Cobra" — pitching its nose straight past vertical in mid-air while still moving forward!',
      'Its twin computers crunch radar, weather, and sky traffic automatically so the lone pilot sees a clean video-game-style map!'
    ],
    v_2: [
      'Its two propellers spin in OPPOSITE directions so the twisting torque cancels out — keeping takeoff arrow-straight!',
      'Instead of one fuselage, its pilot sits in a sleek central pod suspended right between two long tail booms!',
      'Pilots called it the "Fork-Tailed Devil" because of its unmistakable twin-boom silhouette!',
      'Was one of the first fighters to use twin turbo-superchargers, letting it zoom cleanly in thin air above 40,000 feet!',
      'Flew farther than almost any other WWII fighter — covering over 3,500 kilometers on long Pacific missions!'
    ],
    v_5: [
      'The Apache’s stubby side wings actually create lift at high forward speed so the giant main rotor works less hard!',
      'Its four-blade tail rotor is X-shaped instead of a plus sign — that sneaky angle makes it way quieter in flight!',
      'A glowing radar dome perched right above the main rotor lets it peek over hilltops while keeping its body hidden!',
      'Its pilots sit in tandem — the co-pilot/gunner sits lower in front while the pilot sits higher behind for a clear view!',
      'Its energy-absorbing landing gear and armored cockpit are built to protect the crew even in super-rough emergency landings!'
    ],
    v_1: [
      'Nicknamed the "Viper" by its own pilots after the starfighters in Battlestar Galactica!',
      'Its pilot seat tilts backward by 30 degrees to help the pilot handle crushing 9-G turns without blacking out!',
      'Instead of a central joystick between the knees, the F-16 puts a sleek side-stick right under the pilot’s right hand!',
      'It was the first fighter intentionally designed to be slightly unstable — computers tweak the wings 40 times per second for insane agility!',
      'Over 4,600 F-16s have been built and flown by 25+ air forces around the entire globe!',
      'Its frameless single-piece bubble canopy has zero metal bars blocking the pilot’s sky view!'
    ],
    v_9: [
      'Nicknamed the "Wobblin’ Goblin" because its flat pyramid facets couldn’t fly smoothly without triple-redundant flight computers!',
      'Painted in special radar-gobbling dark matte iron-ball paint that trapped radio signals instead of bouncing them back!',
      'Its weird jagged diamond shape wasn’t chosen for looks — 1970s computers could only calculate radar reflections on flat triangles!',
      'Even its jet exhaust slots are wide, thin slits buried above the tail so heat mixes quickly with cool air!',
      'Kept top-secret for nearly a decade — flying only at night over the Nevada desert so nobody spotted it!'
    ],
    v_3: [
      'Its 4 Olympus jet engines had motorized intake ramps that slowed Mach-2 air down to half the speed of sound before hitting the fan blades!',
      'Because the fuselage stretched 20 cm in flight, the flight engineer’s cap famously fit inside a gap that opened on the dashboard — and got pinched shut on landing!',
      'Painted special reflective bright white because dark colors would absorb too much scorching Mach-2 friction heat!',
      'Its famous droop nose tilted down 12.5 degrees on landing so pilots could actually see the runway over the super-long needle nose!',
      'Cruised at 2,179 km/h — faster than the Earth spins at London’s latitude, so passengers literally watched the sun rise in the WEST!'
    ],
    v_7: [
      'Over 4,000 surface-to-air missiles were fired at SR-71s — and ZERO ever hit because the Blackbird simply pushed the throttle and outran them!',
      'Its special JP-7 jet fuel had such a high flash point that you could drop a lit match into a bucket of it and it would just fizzle out!',
      'Built 85% from super-tough titanium — so strong that normal factory drills snapped unless engineers invented brand-new tools!',
      'At Mach 3.2, its twin J58 engines cleverly bypassed their own turbines to work like ramjets!',
      'Painted deep matte black to radiate blistering 300°C air-friction heat back out into the cold stratosphere!'
    ],
    v_12: [
      'Blasted off the launchpad from 0 to 28,000 km/h in just 8.5 minutes — orbiting Earth once every 90 minutes!',
      'Astronauts aboard the Space Shuttle saw 16 sunrises and 16 sunsets every single day!',
      'Its giant robotic Canadarm stretched 15 meters long to grab satellites and assemble the International Space Station!',
      'Across 30 years and 135 missions, the five Space Shuttles traveled over 870 million kilometers combined!',
      'Because it had ZERO jet engines for landing, pilots had only ONE shot to glide straight onto the 4.5-kilometer runway!'
    ],
    v_20: [
      'Unlike a normal jet engine, its scramjet has ZERO spinning fan blades — the plane’s own hypersonic speed crushes the air inside!',
      'A B-52 Stratofortress carried it under its wing up to 50,000 feet before dropping it to ignite its booster rocket!',
      'In May 2013, it set the world record for longest air-breathing scramjet flight — roaring past Mach 5.1 for over 3 minutes!',
      'At Mach 5.1, it covers over 1.7 kilometers EVERY SINGLE SECOND — crossing 17 soccer fields in one heartbeat!',
      'Named "Waverider" because its flat wedge belly literally surfs on top of its own supersonic shockwave for extra lift!'
    ],
    v_15: [
      'Its twin afterburning engines produce so much thrust that the F-15 can accelerate STRAIGHT UPWARD faster than gravity pulls it down!',
      'Its massive digital cockpit replaces dozens of old dials with one giant glowing widescreen touchscreen display!',
      'Carries the fastest mission computer ever installed in a fighter jet — processing 87 billion instructions every single second!',
      'Can climb from sea level to 10,000 meters in under 60 seconds — faster than a rocket firework!',
      'Its predecessor, the F-15 Eagle, holds an astonishing 104-to-0 undefeated record in real air-to-air history!'
    ],
    v_13: [
      'In October 1967, test pilot Pete Knight blasted the X-15 to 7,274 km/h (Mach 6.7) — a winged-aircraft speed record STILL unbroken today!',
      'Flew so high (107.8 kilometers up!) that 8 X-15 pilots officially earned NASA astronaut wings!',
      'Because the air was too thin for normal wings at the edge of space, tiny rocket puff-thrusters in the nose steered it!',
      'First man on the Moon Neil Armstrong flew the X-15 seven times before joining the Apollo program!',
      'Had no nose wheel for landing — instead it slid down onto a dry desert lakebed on two tough steel rear skids!'
    ],
    v_19: [
      'Every B-2 Spirit carries a proud name like "Spirit of America", "Spirit of California", or "Spirit of Kitty Hawk"!',
      'Because it has NO vertical tail fin, split clam-shell "drag rudders" at the wingtips open wide like crocodile jaws to steer it!',
      'Inside the cockpit there is even a tiny cot and a mini food warmer because some round-trip missions last over 30 straight hours!',
      'Only 21 B-2 Spirits were ever built — making each one rarer than almost any hypercar on Earth!',
      'Its silky flying-wing silhouette looks remarkably like a peregrine falcon tucking its wings in a high-speed dive!'
    ],
    v_boss: [
      'Its shimmering gold-and-neon thermal hull is inspired by real hypersonic waverider planes that glow like comets at Mach 12!',
      'At Mach 12 (~14,820 km/h), it could zip from New York to Tokyo in less than 45 minutes — before recess even finishes!',
      'Uses twin variable-cycle scramjet thrusters designed to breathe thin stratosphere air at 12 times the speed of sound!',
      'Only Math Heroes who conquer the tough Multiply Boss Grand Prix earn the keys to fly this golden legend!',
      'Its razor-sharp forward strakes surf hypersonic shockwaves while keeping the cockpit whisper-smooth inside!',
      'At top speed, it zips past 4 kilometers EVERY SINGLE SECOND — outrunning lightning bolts across the clouds!'
    ],
    v_div_boss: [
      'Engineered as Math Heroes Academy’s flagship Mach-15 orbital cruiser — earned by conquering the Division Sky-Carrier Boss!',
      'At Mach 15 (~18,525 km/h), it rockets across 5 kilometers of sky in a single second — halfway to orbital velocity!',
      'Its turquoise plasma heat-shield tiles mirror NASA’s real ceramic re-entry shields built for 1,650°C atmospheric dives!',
      'Carries magnetic docking bays big enough to launch miniature scout drones straight into the upper stratosphere!',
      'Its twin hybrid rocket-scramjet engines switch smoothly from jet breathing in the clouds to pure rocket thrust near space!',
      'Piloting the Aegis Sky-Carrier proves your division brain is sharp enough to command the entire Academy fleet!'
    ],
    air_boeing_787: [
      'Its cabin windows are 30% bigger than older airliners so even kids in the middle seat can gaze out at the clouds!',
      'Its flexible carbon-fiber wings can bend upward over 3 meters in flight without ever cracking!',
      'Pumps slightly higher cabin air pressure and humidity so passengers arrive feeling way fresher after long flights!',
      'Its smooth one-piece carbon fuselage tubes eliminate over 50,000 tiny metal rivets found on older aluminum jets!',
      'Even its engine nacelles have sawtooth zigzag back edges that mix hot and cold air gently to hush engine noise!'
    ],
    air_boeing_777x: [
      'Each of its two GE9X engines packs 105,000+ pounds of thrust — stronger than the rocket that launched early Mercury astronauts!',
      'Its carbon-fiber fan blades are over 3.4 meters across — tall enough for a basketball hoop to fit inside the engine!',
      'When its wingtips fold upward at the airport gate, it shrinks 7 meters narrower so it fits normal parking bays!',
      'Tiny glowing warning sensors and triple locks make sure the wingtips are 100% locked flat before the engines can spool up for takeoff!',
      'Its massive 71.8-meter wingspan is wider than a soccer field is wide!'
    ],
    air_boeing_737: [
      'The Boeing 737 family is one of the most popular jetliners in history — over 11,500 have rolled off the factory line!',
      'At any single moment in the day, more than 1,500 Boeing 737s are cruising through Earth’s skies simultaneously!',
      'Its funky fork-shaped Split Scimitar winglets point BOTH up and down to stop swirling air vortexes at the wingtips!',
      'Its new LEAP-1B engines use woven 3D carbon fan blades with sleek titanium leading edges!',
      'Because its engines sit close to the ground, the bottom of the engine ring is slightly flattened like a hamster cheek!'
    ],
    air_boeing_b17: [
      'Earned the nickname "Flying Fortress" in 1935 when a newspaper reporter saw its sleek armored shape and four mighty engines!',
      'Famous for bringing crews safely home even with massive battle damage, shredded tails, or two engines knocked out!',
      'Over 12,700 B-17s were built in giant factories working round-the-clock — sometimes rolling out 16 brand-new planes in one day!',
      'Carried a 10-person crew inside an unheated cabin where high-altitude temperatures plunged to minus 40°C!',
      'Its four Wright Cyclone radial engines each had 9 cylinders arranged in a circle like a giant spinning sunflower!'
    ],
    air_boeing_b52: [
      'Pilots affectionately nicknamed this giant 8-engine legend the "BUFF" — short for Big Ugly Fat Fellow!',
      'Its main landing gear sits in a straight bicycle line under the belly, with tiny training-wheel outriggers near the wingtips!',
      'Grandfathers, fathers, and grandsons from the SAME families have all flown the exact same B-52 airframes across three generations!',
      'Holds over 181,000 liters of fuel — enough to fill more than 3,000 family cars!',
      'Is getting brand-new Rolls-Royce engines so it can keep soaring all the way into the 2050s — a 100-year flying career!'
    ],
    air_boeing_b29: [
      'It was the very first giant bomber with a pressurized cabin so crews didn’t have to wear bulky oxygen masks at 30,000 feet!',
      'A sleek padded tunnel ran right over the bomb bay so crew members could crawl on a tiny wheeled trolley from front to back!',
      'Its nose was a huge seamless glass greenhouse giving pilots a panoramic view like a spaceship!',
      'Its giant 18-cylinder twin-row radial engines spun huge 5-meter four-blade propellers!',
      'Only two B-29s on Earth still fly today — lovingly named "FIFI" and "Doc"!'
    ],
    air_boeing_f18: [
      'An aircraft carrier’s runway is barely 100 meters long, so the Super Hornet’s nose gear hooks into a catapult that blasts it from 0 to 265 km/h in 2 seconds!',
      'When landing on a pitching ship at sea, its rear tailhook snags a thick steel wire that stops the 20-ton jet in just 90 meters!',
      'Its outer wings fold straight upward like a praying mantis so dozens of jets can park snugly on an aircraft carrier deck!',
      'Can act as an airborne gas station — trailing a long hose behind it to refuel other fighter jets in mid-air!',
      'Starred in the hit aviation movie Top Gun: Maverick, filmed with real cameras bolted inside the cockpits!'
    ],
    air_boeing_chinook: [
      'Its famous deep "wop-wop-wop" twin-rotor thump can be heard echoing through mountain valleys from kilometers away!',
      'Can perform a wild "pinnacle landing" — balancing JUST its two rear wheels on a tiny rocky mountain ledge while hovering!',
      'Its rear loading ramp drops straight down so trucks, rescue boats, or 30+ firefighters can roll right inside!',
      'Has been flying missions for over 60 years — from volcano rescues to carrying giant wildfire water buckets!',
      'Because no power is wasted spinning a tail rotor, 100% of its twin turbine power goes into pure lifting muscle!'
    ],
    air_boeing_c17: [
      'Can actually fly in REVERSE on the runway using its powerful thrust reversers — backing out of tight airport corners like a giant truck!',
      'Its massive cargo hold is big enough to swallow a 65-ton main battle tank or three whole Apache helicopters!',
      'Four huge engines blow exhaust right over the wing flaps ("blown flaps"), letting this giant lift off from short 1,000-meter strips!',
      'Its T-shaped tail stands nearly 17 meters tall — as high as a 5-story apartment building!',
      'Regularly lands right on frozen blue-ice runways in Antarctica to bring food and gear to polar scientists!'
    ],
    air_boeing_osprey: [
      'In just 12 seconds in mid-air, its giant 11.6-meter twin rotors swivel forward from helicopter mode to fast turboprop airplane mode!',
      'Because its blades are so huge, it cannot land normally in airplane mode — its rotors would slice right into the runway!',
      'Its entire wing actually rotates 90 degrees lengthwise and folds flat on top of the body to fit inside ship elevators!',
      'Flies twice as fast and five times farther than a regular transport helicopter while still landing on tiny helipads!',
      'A connecting drive shaft runs right through the wing so even if one engine stops, the other engine still spins BOTH giant rotors!'
    ],
    air_spitfire_14: [
      'Its massive 37-liter Rolls-Royce Griffon V12 spun the OPPOSITE way from the earlier Merlin — giving rookie pilots a huge takeoff surprise!',
      'Switching to five sleek blades on the propeller let it grab thin air at 44,000 feet and rocket past 720 km/h!',
      'Its nose grew longer and taller with twin muscular bulges to fit the giant Griffon engine underneath!',
      'Could climb 1,400 meters in a single minute — chasing down even early jet-powered buzz bombs!',
      'Features a teardrop "bubble" canopy on later models so the pilot could look straight behind their tail!'
    ],
    air_p51: [
      'That iconic scoop hanging under its belly wasn’t just a radiator — it heated rushing air and shot it out the back for free jet-like thrust!',
      'During WWII, skipping paint on later P-51Ds saved around 20 kilograms of weight and made the shiny silver aluminum slip faster through air!',
      'The famous Tuskegee Airmen painted their Mustangs’ tails bright crimson red, earning the proud nickname "Red Tails"!',
      'Modified P-51 Mustangs STILL roar around pylons at over 800 km/h in modern air racing!',
      'Its Merlin engine’s two-stage supercharger let it sprint cleanly above 40,000 feet where rival fighters gasped for thin air!'
    ],
    air_corsair: [
      'Its iconic upside-down gull wing bent downward so the landing gear legs could stay short and super tough for aircraft carrier slams!',
      'Japanese pilots nicknamed it "Whistling Death" because rushing air howled eerily through its wing-root oil coolers during dives!',
      'Its monstrous 18-cylinder Double Wasp engine spun a giant 4-meter propeller — tall as two grown adults!',
      'Because its super-long nose blocked the forward view, pilots had to curve gracefully sideways all the way onto carrier decks!',
      'Was the very first single-engine U.S. fighter to exceed 640 km/h (400 mph) in level flight!',
      'Remained in production for 11 straight years — the longest production run of any American piston-engine fighter!'
    ],
    air_hurricane: [
      'Although the Spitfire got the glamour, tough Hawker Hurricanes actually shot down MORE enemy planes during the 1940 Battle of Britain!',
      'Its rear fuselage was covered in doped linen fabric over wood and steel tubes — letting mechanics patch holes and get it flying again in hours!',
      'Its thick, sturdy wings made it a rock-steady flying platform that rookie pilots could master way faster than a Spitfire!',
      'Shared the exact same roaring Rolls-Royce Merlin V12 engine as its famous wingman, the Spitfire!',
      'Was Britain’s very first monoplane fighter capable of flying past 480 km/h (300 mph)!',
      'Some sea-going "Sea Hurricanes" were even rocket-catapulted straight off merchant ships in the middle of the ocean!'
    ],
    air_mosquito: [
      'Built from a clever plywood sandwich of Ecuadorian balsa wood glued between thin Canadian birch — furniture makers helped build its parts!',
      'Because wood doesn’t reflect radio waves well, early radar screens barely noticed the Mosquito sneaking past!',
      'Was so blindingly fast (668 km/h!) that early versions carried ZERO defensive tail guns — it just outran every pursuer!',
      'Its twin Rolls-Royce Merlin engines made it one of the fastest operational airplanes in the entire world in 1941!',
      'Nicknamed the "Timber Terror" and "Wooden Wonder" — proving clever engineering beats heavy metal!',
      'Served as a speedy photo-spy, night interceptor, and precision pathfinder all with the same sleek wooden airframe!'
    ],
    air_lancaster: [
      'Its cavernous 10-meter-long open bomb bay could carry giant specialized payloads that no other WWII plane could fit!',
      'Designed around four roaring Rolls-Royce Merlin engines — the same engines that powered Spitfires and Mustangs!',
      'Special modified Lancasters famously carried spinning cylindrical "bouncing bombs" that skipped across water like flat pebbles!',
      'Only TWO Lancasters in the entire world still fly today — one in England and one in Canada!',
      'Crew members wore thick heated flying suits and climbed over a giant main wing spar right down the middle of the cabin!',
      'Over 7,300 Avro Lancasters rolled off British and Canadian assembly lines during World War II!'
    ],
    air_a380: [
      'Its massive 79.8-meter wingspan is nearly as long as an entire American football field!',
      'Every A380 contains over 500 kilometers of hidden electrical wiring — stretching longer than the distance from London to Paris!',
      'Its cabin is so whispering quiet inside that passengers often can’t even tell when the four giant engines start rolling!',
      'Over 3,600 liters of paint are sprayed onto a single A380 — adding over 500 kilograms of weight just from paint!',
      'Its giant double-deck body has enough floor space to build a whole bowling alley — or fit 850 economy seats in one plane!'
    ],
    air_a350: [
      'That cool black "Zorro mask" painted around its windshield isn’t just for style — it hides curved carbon window frames and eases glare!',
      'Its gracefully upturned wingtips curl backward like shark fins to slice smoothly through high-altitude winds!',
      'Over 53% of its entire airframe is woven carbon-fiber composite — saving tons of fuel on 19-hour non-stop flights!',
      'Flies the world’s longest commercial airline route — nearly 19 hours non-stop from Singapore all the way to New York!',
      'Its cabin ceiling uses 16.7 million LED color shades to slowly mimic real sunrises and help travelers beat jet lag!'
    ],
    air_beluga: [
      'Airbus employees actually voted on six funny paint jobs — and the happy smiling blue Beluga whale won by a landslide!',
      'Its giant forehead swings straight up to open a cavernous cargo mouth big enough to swallow TWO full A350 airplane wings at once!',
      'Its cockpit sits way down low underneath the cargo floor so giant plane sections can roll straight in without unplugging wires!',
      'Even its tail fin has extra vertical endplates on the horizontal stabilizers to keep its giant whale-shaped hump steady in crosswinds!',
      'Only 6 Beluga XLs exist — acting as Airbus’s flying delivery trucks shuttling airplane pieces between factories across Europe!'
    ],
    air_an225: [
      'At 88.4 meters tip-to-tip, its wingspan was the widest of any operational cargo jet ever flown — wider than 7 school buses parked end-to-end!',
      'Carried the heaviest single piece of air cargo in history — a massive 189-ton power-plant generator!',
      'Its entire nose lifted straight upward like a giant drawbridge while the front landing gear knelt down like a camel for easy loading!',
      'Its colossal cargo bay was actually longer than the Wright brothers’ entire historic first flight in 1903!',
      'Its 32 landing wheels included steerable rear axles so the 84-meter-long titan could still turn around on standard runways!'
    ],
    air_c5: [
      'Both its front nose AND rear ramp swing open wide at the same time — creating a giant drive-through tunnel right down the middle!',
      'Its cargo hold is so big you could park SIX full-sized Greyhound tour buses inside it!',
      'Its 28 landing wheels can "kneel" downward hydraulically to match the exact height of a truck loading dock!',
      'Even its tail stands nearly 20 meters high — as tall as a 6-story office tower!',
      'Its four huge turbofan engines make a famous unmistakable high-pitched whistle as it climbs into the clouds!'
    ],
    air_f35: [
      'Its $400,000 futuristic helmet lets the pilot literally "see through" the metal floor of the jet using 6 infrared cameras outside!',
      'On the F-35B version, a giant hidden lift fan opens right behind the cockpit while the rear jet nozzle bends 90 degrees straight down to hover!',
      'Its single Pratt & Whitney F135 engine is the most powerful fighter jet engine ever put into production!',
      'Comes in three siblings: F-35A for normal runways, F-35B for vertical hovering, and F-35C with giant folding wings for aircraft carriers!',
      'Carries over 8 million lines of smart computer software — turning the jet into a flying supercomputer!'
    ],
    air_f14: [
      'A smart computer automatically swung its wings wide open at 20 degrees for slow carrier landings and swept them back to 68 degrees for Mach 2!',
      'To park tightly on crowded aircraft carriers, pilots could even tuck the wings back to 75 degrees ("oversweep")!',
      'Immortalized in the 1986 blockbuster Top Gun, making the swing-wing Tomcat one of the most beloved jets of all time!',
      'Carried two crew members: the pilot in front and the Radar Intercept Officer (RIO) behind watching the sky for 160+ kilometers!',
      'Two tiny extendable "glove vanes" popped out of its wing roots past Mach 1.4 to keep the nose balanced!'
    ],
    air_typhoon: [
      'Built by a four-nation European dream team — the United Kingdom, Germany, Italy, and Spain working together!',
      'Its voice-command cockpit ("Direct Voice Input") lets the pilot speak commands to switch radios or screens without taking hands off the stick!',
      'Can supercruise past Mach 1.5 without lighting its thirsty afterburners!',
      'Its tiny front canard wings and delta wing make it naturally acrobatic — computers tweak its flaps thousands of times a minute!',
      'Can roar off a runway and climb straight to 35,000 feet in under two and a half minutes!',
      'Its twin EJ200 jet engines are the very same engine type bolted into the supersonic Bloodhound LSR land-speed car!'
    ],
    air_rafale: [
      'Its French name "Rafale" translates to "Gust of Wind" — fitting for such a sleek, agile delta-wing fighter!',
      'Its "omnirole" design lets it switch between sky patrol, photo recon, and precision missions all in ONE single flight!',
      'Its refueling probe sticks neatly out near the right side of the windshield so the pilot can easily line up with flying tankers!',
      'Both land-based AND aircraft-carrier versions share almost identical airframes with twin Snecma M88 engines!',
      'Its pilot sits reclined at 29 degrees with a side-stick and sleek head-up hologram display!',
      'Built by Dassault Aviation in France — famous for crafting sleek tailless delta jets for over 60 years!'
    ],
    air_gripen: [
      'Sweden designed it so a tiny crew of 1 technician and 5 recruits can refuel and rearm it on a snowy forest road in under 10 minutes!',
      'Needs barely 500 meters of straight highway to land — its front canard wings tilt almost straight down to act as giant airbrakes!',
      'Its name "Gripen" means "Griffin" — the mythical half-eagle, half-lion creature on Saab’s emblem!',
      'Built with smart open-architecture software so engineers can upgrade its cockpit apps almost like updating a smartphone!',
      'Flies at Mach 2.0 on a single turbofan engine while costing a fraction as much per flight hour as giant twin-engine fighters!',
      'Its agile delta-canard wings let it twist and turn tightly through mountain fjords and icy Nordic skies!'
    ],
    air_tejas: [
      'Former Indian Prime Minister Atal Bihari Vajpayee officially named it "Tejas" in 2003 — meaning "Radiant Brilliance"!',
      'Its ultra-light composite body resists rust and fatigue while keeping it the smallest supersonic multirole fighter in the world!',
      'Successfully proved it can launch off ski-jump aircraft carriers and snag arresting wires on moving ships at sea!',
      'Its smart quadruplex digital fly-by-wire system was engineered completely in India and completed thousands of accident-free test flights!',
      'Its sleek tailless compound-delta wing stays rock-steady even at super-steep nose-up angles during tight airshow turns!'
    ],
    air_a10: [
      'Pilots affectionately call it the "Warthog" because it looks tough, rugged, and fearless rather than sleek and delicate!',
      'Its cockpit sits inside a 540-kilogram solid titanium "bathtub" armor shell protecting the pilot from below!',
      'Its two turbofan engines sit high behind the wings so gravel from rough dirt runways never gets sucked inside!',
      'Its straight, wide wings let it cruise super low and slow without stalling — turning tightly inside small valleys!',
      'Its twin vertical tail fins shield the hot engine exhaust from below and keep it flyable even if one tail gets damaged!',
      'Built with duplicate hydraulic systems PLUS a manual cable backup so the pilot can still steer home if electronics fail!'
    ],
    air_su57: [
      'Its 3D thrust-vectoring jet nozzles can swivel BOTH up-and-down AND sideways — letting it spin flat like a falling maple leaf and recover instantly!',
      'Two giant movable front wing-root flaps called LEVCONs tilt independently to keep control during wild post-stall flips!',
      'Carries side-looking radar panels built right into its cheeks so it can spot sky traffic off to its left and right!',
      'Can supercruise past Mach 1.6 cleanly without lighting its glowing afterburners!',
      'Its wide blended fuselage creates extra lift all by itself — acting like one giant flattened wing!',
      'Often wears a striking pixelated blue-and-white "digital camouflage" paint scheme that breaks up its outline against clouds!'
    ],
    air_mig29: [
      'On gravelly or snowy runways, solid metal doors automatically slam shut over its main air intakes so rocks don’t wreck the engines — and it breathes through top louvers instead!',
      'Was one of the very first fighters with a helmet-mounted sight — the pilot just turns their head to look at a target in the sky!',
      'Can execute the legendary "Tail Slide" airshow stunt — climbing straight up until it stops at 0 km/h, sliding backward tail-first, then diving out!',
      'Its wide twin-engine fuselage produces 40% of the jet’s total lift all by itself!',
      'Blasts off the runway in under 250 meters thanks to two roaring Klimov RD-33 afterburning engines!',
      'Its nickname "Fulcrum" comes from the pivot point of a lever — celebrating its super-balanced dogfight agility!'
    ],
    air_b21: [
      'Named "Raider" to honor the daring Doolittle Raiders of 1942 — chosen from thousands of Air Force name submissions!',
      'Uses sleek pale-gray stealth skin instead of pitch black so it blends seamlessly into bright daytime clouds too!',
      'Built with digital twin supercomputers so engineers tested thousands of virtual flights before cutting a single piece of metal!',
      'Its deeply buried flush air intakes tuck smoothly into the blended wing so enemy radar beams slide right past!',
      'Designed with modular open-bay software so new sensors and tech can snap right in for decades to come!',
      'Made its maiden flight from Palmdale, California, in November 2023 — ushering in the 6th-generation stealth era!'
    ],
    air_x1: [
      'Engineers shaped the Bell X-1’s fuselage exactly like a .50-caliber bullet because they already knew bullets flew stably past the speed of sound!',
      'On October 14, 1947, test pilot Chuck Yeager flew it to Mach 1.06 — even though he had TWO broken ribs from falling off a horse!',
      'Yeager famously used a sawed-off wooden broomstick handle to pull the heavy cockpit hatch shut with his injured ribs!',
      'Powered by a roaring four-chamber liquid rocket engine that burned for only 2.5 minutes — then it glided silently to land!',
      'Named "Glamorous Glennis" after Chuck Yeager’s wife — and today hangs proudly inside the Smithsonian Air and Space Museum!',
      'Painted bright safety orange so ground trackers and cameras could spot the tiny rocket plane streaking across the blue desert sky!'
    ],
    air_xb70: [
      'At Mach 3, its massive outer wingtips hinged DOWNWARD by 65 degrees — trapping its own shockwave underneath for 30% extra "compression lift"!',
      'Six giant General Electric J93 afterburning engines lined up side-by-side in a massive box under the tail!',
      'Built with ultra-light stainless-steel honeycomb panels to survive blistering 330°C supersonic heat!',
      'Its cockpit sat way out front at the tip of a 30-meter-long white goose-neck fuselage — feeling like driving a flying skyscraper!',
      'Only TWO XB-70 Valkyries were ever built, and the surviving giant now towers inside the National Museum of the U.S. Air Force!',
      'Its windshield had a motorized folding ramp that slid flat at Mach 3 to cut drag, then dropped down so pilots could see the runway!'
    ],
    air_x59: [
      'Because its 11.5-meter needle nose completely blocks the forward view, pilots have NO front windshield — they fly using a crisp 4K camera screen!',
      'Its single jet engine mounts ON TOP of the body so loud shockwaves bounce skyward instead of slamming into houses below!',
      'Turns an ear-shattering sonic boom into a gentle "sonic thump" — no louder than a neighbor closing a car door across the street!',
      'NASA built the X-59 to help bring back quiet supersonic passenger jets that can fly overland in half the normal time!',
      'Its clever needle shape carefully spaces out pressure waves along its 30.4-meter length so they never merge into a giant boom!'
    ],
    air_spaceship2: [
      'Gets carried high into the sky to 15,000 meters tucked under a giant twin-fuselage mothership called WhiteKnightTwo before dropping and firing its hybrid rocket!',
      'Its clever "feathering" tail folds straight upward to 65 degrees like a badminton shuttlecock so it gently floats back into the atmosphere without tumbling!',
      'At the top of its 85-kilometer climb, passengers unbuckle and float completely weightless while gazing at Earth’s glowing blue curve!',
      'Its rocket motor runs on solid rubber-like fuel plus nitrous oxide — and can be shut off instantly in mid-flight!',
      'After re-entry, the tail folds flat again and Unity glides unpowered all the way back to Spaceport America’s desert runway!',
      'Every passenger seat reclines backward automatically during rocket boost to keep G-forces comfortable!'
    ],
    air_blackhawk: [
      'Its four main rotor blades have titanium cores and swept tips that cut drag and stay tough even in sandstorms or icy sleet!',
      'Its tail rotor is tilted at a clever 20-degree angle so it adds extra upward lift as well as steering!',
      'Its cabin is built with crashworthy energy-absorbing seats and self-sealing fuel tanks for rugged rescue missions!',
      'Special Coast Guard "Jayhawk" and wildfire "Firehawk" cousins rescue stranded hikers, boaters, and battle forest fires worldwide!',
      'Can fold its main rotor blades and tail boom neatly to squeeze inside a C-130 or C-17 cargo airplane!',
      'Over 5,000 Black Hawk helicopters have flown millions of rescue and utility hours across more than 35 countries!'
    ],
    air_edge540: [
      'Rolls a full 360 degrees in less than ONE SECOND — spinning at 420 degrees per second like a flying drill bit!',
      'Its carbon-fiber wings are built straight and super-symmetrical so it flies upside down just as easily as right-side up!',
      'Weighs barely 530 kilograms — lighter than half a small city car — yet packs a roaring 340-horsepower race engine!',
      'During Air Race slaloms, pilots weave between 25-meter inflatable pylons at 370 km/h while pulling crushing 10-G turns!',
      'Can climb vertically straight up at over 1,100 meters per minute — hovering on its own propeller like a rocket!',
      'Its cockpit is built around a super-strong steel tube cage wrapped in featherlight carbon skin!'
    ],
    air_blueangel: [
      'The Blue Angels fly without anti-G compression suits because inflating suits could accidentally bump the ultra-sensitive control stick during 18-inch formations!',
      'Each Blue Angels jet has a special stiffer spring added to its control stick (pulling with 18 kg of pressure!) so pilots feel tiny micro-movements!',
      'In their famous "Diamond 360" pass, four jets scream past crowds wingtip-to-wingtip at 650 km/h closer than two outstretched arms!',
      'The team’s bright blue and gold jets use paraffin oil injected into the hot exhaust to paint thick white smoke trails across the sky!',
      'Founded in 1946, the Blue Angels are the second-oldest formal military aerobatic team on planet Earth!'
    ]
  };

  // ==========================================================================
  // 2. SMART PHYSICS & KID-FRIENDLY COMPARISON FACT BUILDER
  //    (Tailored uniquely to each vehicle's real speed, type & name!)
  // ==========================================================================
  function makeSpeedComparisonFact(v, variantIdx) {
    const kmh = v.unit === 'Mach' ? Math.round(v.maxNum * 1235) : v.maxNum;
    const mps = kmh / 3.6;
    const cheetahRatio = (kmh / 112).toFixed(1);
    const machPct = Math.round((kmh / 1235) * 100);
    const fieldsIn5s = Math.max(1, Math.round((mps * 5) / 100));
    const sec100m = (100 / Math.max(1, mps)).toFixed(2);
    const sec100mClean = sec100m.endsWith('.00') ? sec100m.slice(0, -3) : sec100m;

    if (v.unit === 'Mach') {
      const choices = [
        `At ${v.speed} (~${kmh.toLocaleString()} km/h), the ${v.name} blasts across ${fieldsIn5s} full soccer fields in just 5 seconds — ${cheetahRatio}× faster than a sprinting cheetah!`,
        `Racing at ${v.speed} (~${kmh.toLocaleString()} km/h), the ${v.name} zips across a 100-meter sprint track in just ${sec100mClean} seconds — faster than a camera flash!`,
        `At full Mach ${v.maxNum} speed, the ${v.name} travels ${Math.round(mps).toLocaleString()} meters every single second — outrunning a cheetah by ${cheetahRatio} times!`
      ];
      return choices[variantIdx % choices.length];
    }

    if (v.type === 'air') {
      const choices = [
        `Soaring at ${v.speed}, the ${v.name} crosses ${fieldsIn5s} full soccer fields every 5 seconds — ${cheetahRatio}× faster than the world’s fastest cheetah!`,
        `At ${v.speed} (${machPct}% of the speed of sound!), the ${v.name} zips across a 100-meter runway sprint in just ${sec100mClean} seconds!`,
        `Cruising flat-out at ${v.speed}, the ${v.name} slices through ${Math.round(mps)} meters of sky every single second!`
      ];
      return choices[variantIdx % choices.length];
    }

    // Cars
    const choices = [
      `At its ${v.speed} top speed, the ${v.name} blasts across a 100-meter soccer field in just ${sec100mClean} seconds — ${cheetahRatio}× faster than a sprinting cheetah!`,
      `Full throttle in the ${v.name} (${v.speed}) reaches ${machPct}% of the speed of sound, covering ${fieldsIn5s} soccer fields in just 5 seconds!`,
      `Screaming at ${v.speed}, the ${v.name} rockets ${Math.round(mps)} meters down the asphalt EVERY SINGLE SECOND — ${cheetahRatio}× quicker than a cheetah!`
    ];
    return choices[variantIdx % choices.length];
  }

  // ==========================================================================
  // 3. APPLY FACT EXPANSION IN-PLACE TO ALL 130 VEHICLES
  //    Preserves existing indices 0..k-1 for saved localStorage compatibility!
  // ==========================================================================
  const MAP_BY_ID = {};
  ALL_VEHICLES.forEach((v, idx) => {
    MAP_BY_ID[v.id] = v;
    if (!Array.isArray(v.facts)) v.facts = v.fact ? [v.fact] : [];

    const existingNorm = new Set(v.facts.map(f => String(f).trim().toLowerCase()));
    const extras = BOOST_FACTS[v.id] || [];
    for (let i = 0; i < extras.length; i++) {
      const text = extras[i];
      const norm = text.trim().toLowerCase();
      if (!existingNorm.has(norm)) {
        v.facts.push(text);
        existingNorm.add(norm);
      }
    }

    // Add one vivid, vehicle-unique physics/speed comparison fact if <= 10 facts
    if (v.facts.length < 11) {
      const cmpFact = makeSpeedComparisonFact(v, idx);
      const norm = cmpFact.trim().toLowerCase();
      if (!existingNorm.has(norm)) {
        v.facts.push(cmpFact);
        existingNorm.add(norm);
      }
    }
  });

  // ==========================================================================
  // 4. ACCURATE CATEGORY & BADGE CLASSIFIER
  // ==========================================================================
  const BADGE_META = {
    record:    { category: 'record',    badge: '🏆 World Record' },
    tech:      { category: 'tech',      badge: '🔬 Secret Tech' },
    speed:     { category: 'speed',     badge: '⚡ Speed Lab' },
    sky:       { category: 'sky',       badge: '✈️ Sky Trivia' },
    pit:       { category: 'pit',       badge: '🏎️ Pit Secret' },
    mindblown: { category: 'mindblown', badge: '🔥 Mind-Blown' }
  };

  function classifyFact(text, vehicle) {
    const t = String(text || '');
    // 1. World Records & Historic Firsts
    if (/\b(world record|guinness|lap record|record|fastest\b|first (car|production|airplane|road|aircraft|ever|street|single-engine|giant|passenger|true)|only \d+ |1-of-|undefeated|won the|winning overall|heaviest|largest|longest|most powerful|highest-revving|unbroken|shattered|smashed)\b/i.test(t)) {
      return BADGE_META.record;
    }
    // 2. Jaw-dropping / Mind-Blown Comparisons & Wild Trivia
    if (/\b(upside down|cheetah|hippo|elephant|polar bear|school bus|soccer field|pizza|marble|pigeon|24-karat gold|gold foil|spacesuit|bathtub|whale|shuttlecock|broomstick|lit match|reverse|spy movie|ejection|ejector|cupholder|double-decker bus|bowling alley|sunrises|basketball|camel|crocodile|glider|wooden wonder|roller coaster|tuxedo|aliens?|bones|taller than)\b/i.test(t)) {
      return BADGE_META.mindblown;
    }
    // 3. Speed, Power, Acceleration & Physics Math
    if (/\b(mach\s*\d|km\/h|mph|0[–-]60|0[–-]100|0[–-]200|0[–-]300|0[–-]400|rpm|horsepower|\bhp\b|downforce|sound barrier|shockwave|supersonic|hypersonic|g-force|\d+\s*gs\b|every single second|per second|every minute|seconds!|speed of sound|acceleration|thrust|kilonewtons|newton-meters)\b/i.test(t)) {
      return BADGE_META.speed;
    }
    // 4. Secret Engineering & Future Tech
    if (/\b(suction|fan|carbon|titanium|kevlar|laser|supercapacitor|3d-printed|radar|stealth|fly-by-wire|kers|venturi|active aero|electric motor|quad-motor|hybrid|direct drive|torque vectoring|ai\b|artificial intelligence|camera|thermal tiles|scramjet|ramjet|invisibl|computer|sensor|hydraulic|e-turbo|ceramic|inconel|autoclave|canopy|pressurized|liquid-cooled|software|digital|hologram|infrared|pyrotechnic)\b/i.test(t)) {
      return BADGE_META.tech;
    }
    // 5. Sky vs Pit Trivia
    if (vehicle && vehicle.type === 'air') {
      return BADGE_META.sky;
    }
    return BADGE_META.pit;
  }

  // ==========================================================================
  // 5. TRUE FISHER-YATES RANDOMNESS + ANTI-REPEAT RING BUFFER (LAST 12 FACTS)
  // ==========================================================================
  const STORAGE_KEY = 'mathHeroesSeenFacts';
  const RECENT_LIMIT = 12;

  let _seenFacts = {};
  function loadSeen() {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      _seenFacts = raw ? (JSON.parse(raw) || {}) : {};
    } catch {
      _seenFacts = {};
    }
  }
  loadSeen();

  function saveSeen() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(_seenFacts));
      }
    } catch {}
  }

  // Session anti-repeat ring buffers (keys + normalized text to prevent ANY repeat in 12 calls)
  let _recentKeys = [];
  let _recentTexts = [];
  let _recentVehIds = [];

  function pushRecent(key, text) {
    const norm = String(text || '').trim().toLowerCase();
    _recentKeys.push(key);
    _recentTexts.push(norm);
    while (_recentKeys.length > RECENT_LIMIT) _recentKeys.shift();
    while (_recentTexts.length > RECENT_LIMIT) _recentTexts.shift();
  }

  function isInRecent(key, text) {
    if (_recentKeys.includes(key)) return true;
    const norm = String(text || '').trim().toLowerCase();
    return _recentTexts.includes(norm);
  }

  // True unbiased Fisher-Yates shuffle (returns a fresh shuffled copy)
  function fisherYatesShuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function isHyperVehicle(v) {
    if (!v || v.type !== 'car') return false;
    if (v.isHyperElite) return true;
    if (['hyper', 'koenigsegg', 'bugatti', 'pagani', 'longtail', 'evija', 't50', 'fancar'].includes(v.arch)) return true;
    return /hyper|mega|w16|v16|fan car|speed record/i.test(v.cls || '');
  }

  function resolveVehiclePool(opts) {
    const o = opts || {};
    if (o.vehId && MAP_BY_ID[o.vehId]) {
      return [MAP_BY_ID[o.vehId]];
    }
    let pool = ALL_VEHICLES;
    if (Array.isArray(o.preferredIds) && o.preferredIds.length > 0) {
      const mapped = o.preferredIds.map(id => MAP_BY_ID[id]).filter(Boolean);
      if (mapped.length > 0) pool = mapped;
    }
    const t = o.type || 'any';
    if (t === 'car') {
      pool = pool.filter(v => v.type === 'car');
    } else if (t === 'air') {
      pool = pool.filter(v => v.type === 'air');
    } else if (t === 'hyper') {
      pool = pool.filter(v => (o.hyperEliteOnly ? v.isHyperElite : isHyperVehicle(v)));
    }
    return pool.length > 0 ? pool : ALL_VEHICLES;
  }

  function formatFactResult(v, idx, isBrandNew) {
    const text = v.facts[idx];
    const meta = classifyFact(text, v);
    return {
      vehicle: v,
      text,
      index: idx + 1,
      total: v.facts.length,
      isBrandNew,
      category: meta.category,
      badge: meta.badge
    };
  }

  function pickFromPool(pool, opts) {
    const o = opts || {};
    const markSeen = o.markSeen !== false;
    const excludeRecent = o.excludeRecent !== false;

    const unseenFresh = [];
    const unseenRecent = [];
    const seenFresh = [];
    const seenRecent = [];

    for (let p = 0; p < pool.length; p++) {
      const v = pool[p];
      for (let i = 0; i < v.facts.length; i++) {
        const key = `${v.id}:${i}`;
        const text = v.facts[i];
        const seen = Boolean(_seenFacts[key]);
        const recent = excludeRecent && isInRecent(key, text);
        const item = { v, i, key, text };
        if (!seen && !recent) unseenFresh.push(item);
        else if (!seen) unseenRecent.push(item);
        else if (!recent) seenFresh.push(item);
        else seenRecent.push(item);
      }
    }

    let chosen = null;
    if (unseenFresh.length > 0) {
      chosen = fisherYatesShuffle(unseenFresh)[0];
    } else if (unseenRecent.length > 0) {
      // Pick the unseen item that appeared earliest (or not at all) in recent text buffer
      chosen = fisherYatesShuffle(unseenRecent)[0];
    } else if (seenFresh.length > 0) {
      chosen = fisherYatesShuffle(seenFresh)[0];
    } else if (seenRecent.length > 0) {
      // All candidates are within the 12-item ring buffer (e.g., >11 consecutive calls on 1 vehicle):
      // pick randomly among the least-recently-shown candidates so cycles stay unpredictable and never repeat back-to-back!
      const scored = seenRecent.map(cand => {
        const keyPos = _recentKeys.lastIndexOf(cand.key);
        const txtPos = _recentTexts.lastIndexOf(String(cand.text).trim().toLowerCase());
        return { cand, recency: Math.max(keyPos, txtPos) };
      });
      scored.sort((a, b) => a.recency - b.recency);
      const windowSize = Math.max(1, Math.min(4, Math.floor(scored.length / 3)));
      const oldestPool = scored.slice(0, windowSize).map(x => x.cand);
      chosen = fisherYatesShuffle(oldestPool)[0];
    } else {
      const fallbackV = pool[0] || ALL_VEHICLES[0];
      chosen = { v: fallbackV, i: 0, key: `${fallbackV.id}:0`, text: fallbackV.facts[0] };
    }

    const isBrandNew = !_seenFacts[chosen.key];
    if (markSeen && isBrandNew) {
      _seenFacts[chosen.key] = Date.now();
      saveSeen();
    }
    pushRecent(chosen.key, chosen.text);
    return formatFactResult(chosen.v, chosen.i, isBrandNew);
  }

  // ==========================================================================
  // 6. UPGRADE window.FactEngine IN-PLACE (100% BACKWARDS COMPATIBLE)
  // ==========================================================================
  const origFactEngine = window.FactEngine || {};
  const origGetMissionContext = typeof origFactEngine.getMissionContext === 'function'
    ? origFactEngine.getMissionContext.bind(origFactEngine)
    : function () { return null; };

  const UpgradedFactEngine = {
    stats() {
      let total = 0;
      let seen = 0;
      for (let p = 0; p < ALL_VEHICLES.length; p++) {
        const v = ALL_VEHICLES[p];
        total += v.facts.length;
        for (let i = 0; i < v.facts.length; i++) {
          if (_seenFacts[`${v.id}:${i}`]) seen++;
        }
      }
      return { seen, total };
    },

    seenCountFor(vehId) {
      const v = MAP_BY_ID[vehId];
      if (!v) return 0;
      let n = 0;
      for (let i = 0; i < v.facts.length; i++) {
        if (_seenFacts[`${vehId}:${i}`]) n++;
      }
      return n;
    },

    nextFact(vehId, markSeen = true) {
      const v = MAP_BY_ID[vehId] || ALL_VEHICLES[0];
      return pickFromPool([v], { markSeen, excludeRecent: true });
    },

    nextRandomFact(preferredIds) {
      const pool = resolveVehiclePool({ preferredIds });
      return pickFromPool(pool, { markSeen: true, excludeRecent: true });
    },

    getSurpriseFact(opts = {}) {
      const o = opts || {};
      const pool = resolveVehiclePool(o);
      return pickFromPool(pool, {
        markSeen: o.markSeen !== false,
        excludeRecent: o.excludeRecent !== false
      });
    },

    getRandomVehicle(filterFn) {
      let pool;
      if (typeof filterFn === 'function') {
        pool = ALL_VEHICLES.filter(filterFn);
      } else if (typeof filterFn === 'string') {
        pool = resolveVehiclePool({ type: filterFn });
      } else {
        pool = ALL_VEHICLES.slice();
      }
      if (pool.length === 0) return null;

      // Avoid immediate back-to-back repeats when pool has multiple vehicles
      const maxAvoid = Math.min(6, Math.max(0, pool.length - 1));
      const recentSlice = _recentVehIds.slice(-maxAvoid);
      const fresh = pool.filter(v => !recentSlice.includes(v.id));
      const candidates = fresh.length > 0 ? fresh : pool;
      const pick = fisherYatesShuffle(candidates)[0];

      _recentVehIds.push(pick.id);
      if (_recentVehIds.length > 12) _recentVehIds.shift();
      return pick;
    },

    getMissionContext(op, a, b, table, factor) {
      return origGetMissionContext(op, a, b, table, factor);
    },

    getRecentDiscovered(limit = 16) {
      return Object.entries(_seenFacts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([k]) => {
          const parts = k.split(':');
          const vid = parts[0];
          const idx = parseInt(parts[1], 10);
          const v = MAP_BY_ID[vid];
          if (!v || !v.facts[idx]) return null;
          return formatFactResult(v, idx, false);
        })
        .filter(Boolean);
    },

    resetSeen() {
      _seenFacts = {};
      _recentKeys = [];
      _recentTexts = [];
      _recentVehIds = [];
      saveSeen();
    },

    classifyFact,
    BADGE_META
  };

  window.FactEngine = UpgradedFactEngine;
})();
