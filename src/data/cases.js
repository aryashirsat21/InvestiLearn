export const CASES = [
  {
    id: '1',
    subject: 'Biology',
    chapter: 'Photosynthesis',
    icon: '🌿',
    difficulty: 'Easy',
    color: '#6BCB77',
    colorLight: '#EFF9F0',
    title: 'The Dying Crops Mystery',
    tagline: 'Chapter: Photosynthesis',
    scenario: `🌾 A farmer in Pune notices something strange — his crops are dying ONLY on the shaded side of the field, near the wall. The sunny side is perfectly healthy.

The local scientists are baffled. The soil is the same. The water is the same. The seeds are the same.

You are the Detective. Find out WHY the shaded crops are dying.`,
    chapterContent: `Photosynthesis is the process by which green plants make food using sunlight, carbon dioxide, and water. Chlorophyll in leaves absorbs sunlight. Without light, plants cannot produce glucose (food). They also need CO2 from air and water from roots. The products are glucose and oxygen. Without sufficient sunlight, plants starve and eventually die. Shade reduces light intensity, slowing or stopping photosynthesis. Plants in deep shade show yellowing (chlorosis) as chlorophyll breaks down.`,
    clues: [
      { trigger: ['sun', 'light', 'sunlight', 'shade', 'shadow', 'dark'], clue: '🔦 Clue unlocked! You checked the light levels — the shaded side receives only 5% of the sunlight the open side gets. Plants need light for a very important process...' },
      { trigger: ['photosynthesis', 'food', 'glucose', 'energy'], clue: '🧪 Clue unlocked! Lab test shows the dying plants have almost NO glucose stored in their cells. They are literally starving. But why can\'t they make their own food?' },
      { trigger: ['chlorophyll', 'green', 'leaves', 'yellow'], clue: '🍃 Clue unlocked! You examine the leaves closely — they are turning pale yellow! This is called chlorosis. The green pigment is breaking down. This pigment is essential for capturing...' },
      { trigger: ['water', 'soil', 'root', 'mineral'], clue: '💧 Clue unlocked! Soil tests are identical on both sides. Water supply is equal. So the only difference is the missing ingredient that drives the food-making process...' },
      { trigger: ['co2', 'carbon', 'dioxide', 'oxygen', 'air'], clue: '🌬️ Clue unlocked! Air composition is same everywhere. CO2 levels are equal. So the shaded plants have water, CO2... but still can\'t make food. One key ingredient is missing!' },
    ],
    solution: `🎉 CASE SOLVED! You cracked it, Detective!

The shaded crops are dying because WITHOUT SUNLIGHT, they cannot perform photosynthesis.

Photosynthesis equation:
CO₂ + H₂O + ☀️ Light → Glucose + O₂

Without sunlight:
• Chlorophyll cannot absorb energy
• No glucose is produced
• Plants literally starve to death
• Leaves turn yellow (chlorosis)

The wall blocks sunlight → No photosynthesis → No food → Plants die. 🌿`,
  },
  {
    id: '2',
    subject: 'Physics',
    chapter: 'Gravity & Motion',
    icon: '🍎',
    difficulty: 'Medium',
    color: '#FF8C69',
    colorLight: '#FFF0EB',
    title: 'The Impossible Apple',
    tagline: 'Chapter: Gravity & Motion',
    scenario: `🍎 A strange video goes viral — an apple thrown horizontally from a cliff seems to travel much farther than expected before hitting the ground.

Physics students everywhere are arguing. Some say the video is fake. Others say there's a real explanation.

You are the Detective. Use the laws of motion to figure out what's really happening.`,
    chapterContent: `Gravity pulls all objects toward Earth with acceleration of 9.8 m/s². Horizontal and vertical motions are independent. When an object is thrown horizontally, it falls at the same rate as a dropped object, but also moves forward. This is projectile motion. The shape traced is called a parabola. A higher cliff or faster throw means it travels farther horizontally before hitting the ground. Air resistance and Earth's curvature can affect very long-distance throws.`,
    clues: [
      { trigger: ['gravity', 'fall', 'drop', 'down'], clue: '⬇️ Clue unlocked! You measure the fall time — it took exactly 3 seconds to hit the ground. The vertical drop follows gravity perfectly: h = ½gt². Nothing unusual there...' },
      { trigger: ['horizontal', 'forward', 'speed', 'throw', 'velocity'], clue: '➡️ Clue unlocked! The horizontal speed was extremely high — almost 200 m/s! That\'s unusual for a thrown apple. Horizontal motion is independent of gravity...' },
      { trigger: ['parabola', 'path', 'curve', 'arc'], clue: '📐 Clue unlocked! The path IS a perfect parabola — exactly as physics predicts. Nothing is breaking any law here. Both motions — vertical and horizontal — are completely normal...' },
      { trigger: ['cliff', 'height', 'distance', 'far'], clue: '🏔️ Clue unlocked! The cliff is 44 meters tall AND the apple was shot from a cannon (not thrown by hand). Distance = horizontal speed × time. With v=200m/s and t=3s...' },
    ],
    solution: `🎉 CASE SOLVED! Elementary, Detective!

The apple traveled 600 meters horizontally — completely VALID physics!

Projectile Motion breakdown:
• Vertical: h = ½ × 9.8 × 3² = 44m ✓
• Horizontal: d = 200 × 3 = 600m ✓

Key insight: Horizontal & vertical motions are INDEPENDENT. A faster throw doesn't affect fall time — it only increases horizontal distance.

The video was real — just filmed from a cannon at high speed! 🚀`,
  },
  {
    id: '3',
    subject: 'Chemistry',
    chapter: 'Acids & Bases',
    icon: '🧪',
    difficulty: 'Medium',
    color: '#7C6FF7',
    colorLight: '#EEF0FF',
    title: 'The Poisoned Lake',
    tagline: 'Chapter: Acids & Bases',
    scenario: `🐟 Thousands of fish are found dead in Lonar Lake overnight. The water looks slightly different — almost too clear. No oil spills. No garbage. No obvious pollution.

A local fisherman says the water "tasted sharp on his tongue" when he accidentally splashed some in his mouth.

You are the Detective. Find the chemical culprit that killed the fish.`,
    chapterContent: `Acids release hydrogen ions (H+) in water and have pH below 7. Bases release hydroxide ions (OH-) and have pH above 7. Neutral substances have pH 7. Strong acids like sulfuric acid are highly corrosive. Acid rain (pH 4-5) can form from industrial pollution reacting with water vapor. Fish and aquatic life need pH between 6.5 and 8.5 to survive. Extreme pH damages fish gills, making it impossible to breathe. Litmus paper turns red in acid, blue in base. Neutralization: acid + base → salt + water.`,
    clues: [
      { trigger: ['ph', 'acid', 'acidic', 'base', 'alkaline', 'neutral'], clue: '🧫 Clue unlocked! You dip litmus paper into the lake — it turns BRIGHT RED instantly. The water is acidic. pH reading shows 3.5 — dangerously low for aquatic life...' },
      { trigger: ['rain', 'pollution', 'factory', 'smoke', 'industrial'], clue: '🏭 Clue unlocked! There\'s a chemical factory 10km away. Witnesses report unusual yellow smoke two days ago. Sulfur dioxide + water vapor in clouds can form a very dangerous type of precipitation...' },
      { trigger: ['sulfur', 'dioxide', 'so2', 'acid rain', 'sulfuric'], clue: '☁️ Clue unlocked! Air samples confirm high SO₂ levels. When SO₂ dissolves in rainwater: SO₂ + H₂O → H₂SO₃ (sulfurous acid). This rained into the lake, drastically dropping pH...' },
      { trigger: ['fish', 'gill', 'breathe', 'oxygen', 'die'], clue: '🐠 Clue unlocked! Autopsy of dead fish shows severely damaged gills. In highly acidic water, fish gills corrode and cannot extract oxygen. They essentially suffocate even in water...' },
      { trigger: ['neutralize', 'fix', 'solution', 'base', 'limestone', 'calcium'], clue: '⚗️ Clue unlocked! The rescue team is adding powdered limestone (CaCO₃) to the lake. This is neutralization: acid + base → salt + water. The pH is slowly rising back to safe levels!' },
    ],
    solution: `🎉 CASE SOLVED! Outstanding detective work!

The fish were killed by ACID RAIN caused by industrial SO₂ pollution!

The chain reaction:
Factory → SO₂ gas → Dissolves in rain → H₂SO₃ (acid rain) → Falls in lake → pH drops to 3.5 → Fish gills corrode → Fish cannot breathe → Mass death 💀

Solution: Neutralization with CaCO₃
H₂SO₃ + CaCO₃ → CaSO₃ + H₂O + CO₂

pH returns to safe range (6.5–8.5) → Lake recovers! 🌊`,
  },
  {
    id: '4',
    subject: 'History',
    chapter: 'Industrial Revolution',
    icon: '⚙️',
    difficulty: 'Hard',
    color: '#FFD93D',
    colorLight: '#FFFBEB',
    title: 'The Silent Village',
    tagline: 'Chapter: Industrial Revolution',
    scenario: `🏘️ The year is 1850. A once-thriving village of skilled weavers in England has become a ghost town in just 10 years.

No war. No plague. No drought. Yet 80% of families have abandoned their homes, most moving to crowded, dangerous cities.

You are the Detective. Uncover the historical forces that destroyed this village.`,
    chapterContent: `The Industrial Revolution (1760-1840) transformed Britain from an agricultural to an industrial society. Steam-powered machines could produce textiles far faster than hand-weavers. Factory owners could hire unskilled workers cheaply. The Spinning Jenny and Power Loom replaced thousands of skilled craftsmen. Enclosure Acts took away common farmland from peasants. Urbanization increased rapidly as people moved to cities for factory work. Child labor was common. Working conditions were dangerous. The Luddites were workers who protested by destroying machines.`,
    clues: [
      { trigger: ['machine', 'factory', 'loom', 'textile', 'weave'], clue: '⚙️ Clue unlocked! Old village records show the last hand-weaver closed shop in 1848. A factory 20 miles away opened in 1839 with 50 Power Looms, each doing the work of 10 weavers...' },
      { trigger: ['steam', 'engine', 'power', 'coal', 'industrial'], clue: '🔥 Clue unlocked! You find steam engine manuals in an abandoned workshop. Steam power made machines run 24 hours a day. Human weavers simply could not compete on speed or cost...' },
      { trigger: ['job', 'work', 'unemployment', 'wage', 'income', 'money'], clue: '💰 Clue unlocked! Factory wages were lower, but so was the skill needed. Village weavers earned 15 shillings/week. Factory unskilled workers earned 8 shillings — but factories hired 10× more people...' },
      { trigger: ['land', 'farm', 'enclosure', 'agriculture', 'field'], clue: '🌾 Clue unlocked! The Enclosure Act of 1801 took away the village\'s common farmland. Families who supplemented weaving with farming lost that income too. They had no choice but to migrate...' },
      { trigger: ['city', 'urban', 'migrate', 'move', 'london', 'manchester'], clue: '🏙️ Clue unlocked! Parish records show all 200 families moved to Manchester and Birmingham. Both cities doubled in population between 1840-1860. Urbanization was a direct result of...' },
    ],
    solution: `🎉 CASE SOLVED! You\'ve uncovered history, Detective!

The Industrial Revolution destroyed this weaving village through THREE forces:

1. ⚙️ Technology: Power Looms replaced skilled hand-weavers
2. 🌾 Land Loss: Enclosure Acts removed farmland safety net  
3. 💰 Economics: Factories offered unskilled urban jobs

This was happening across ALL of England simultaneously — forcing millions into cities. This rapid urbanization created modern industrial society, for better and worse.

This is why historians call it a "Revolution" — it changed everything. 🏭`,
  },
];
