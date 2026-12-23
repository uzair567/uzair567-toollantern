// Blog guides. Each post answers a question people already reach ToolLantern for (from Search Console),
// explains the method with worked numbers, and links to the matching calculator.

export type BlogPost = {
  slug: string;
  title: string; // <title>, ≤60 chars, contains focusKeyword
  metaDescription: string; // 70–155 chars, contains focusKeyword
  focusKeyword: string;
  h1: string;
  published: string;
  updated: string;
  tools: string[]; // tool slugs this guide supports (first = main CTA)
  summary: string; // short answer shown at the top (plain text)
  body: { h2: string; html: string }[];
  faqs: { q: string; a: string }[];
};

const L = (slug: string, text: string) => `<a href="/${slug}/">${text}</a>`;
const table = (head: string[], rows: (string | number)[][]) =>
  `<div class="not-prose overflow-x-auto rounded-2xl border border-line my-4"><table class="w-full text-sm"><thead class="surface-2 text-left"><tr>${head.map((h) => `<th scope="col" class="px-4 py-2.5 font-bold">${h}</th>`).join('')}</tr></thead><tbody class="divide-y divide-[var(--line)]">${rows.map((r) => `<tr>${r.map((c, i) => `<td class="px-4 py-2 tabular-nums${i === 0 ? ' font-semibold' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

export const posts: BlogPost[] = [
  {
    slug: 'how-many-bags-of-mulch-in-a-yard',
    title: 'How Many Bags of Mulch in a Yard? (2 & 3 cu ft)',
    metaDescription: 'How many bags of mulch in a yard: 13.5 bags of 2 cu ft or 9 bags of 3 cu ft. Plus how to work out mulch from square feet and depth.',
    focusKeyword: 'how many bags of mulch in a yard',
    h1: 'How many bags of mulch are in a yard?',
    published: '2026-10-20', updated: '2026-10-27',
    tools: ['mulch-calculator', 'topsoil-calculator', 'gravel-calculator'],
    summary: 'One cubic yard of mulch is 27 cubic feet. That is 13.5 bags of 2 cubic feet, or 9 bags of 3 cubic feet. A yard covers about 108 square feet at 3 inches deep.',
    body: [
      { h2: 'The short answer', html: `<p>Mulch is sold two ways: loose by the <strong>cubic yard</strong> from a landscape yard, or in <strong>bags</strong> measured in cubic feet at garden centres. The link between them is simple — one cubic yard is 3 ft × 3 ft × 3 ft = <strong>27 cubic feet</strong>. Divide 27 by the bag size and you have the number of bags in a yard.</p>
${table(['Bag size', 'Bags in 1 cubic yard', 'Bags in 2 cubic yards', 'Bags in 3 cubic yards'], [['1.5 cu ft', 18, 36, 54], ['2 cu ft', 13.5, 27, 40.5], ['3 cu ft', 9, 18, 27]])}
<p>Going the other way, <strong>bags to yards</strong> = number of bags × bag size ÷ 27. Twenty 2-cubic-foot bags are 40 cubic feet, which is 1.48 cubic yards.</p>` },
      { h2: 'How much mulch do you actually need?', html: `<p>Knowing the bag count per yard only helps once you know how many yards your beds need. The volume is area × depth:</p>
<ol><li>Measure the bed in feet and work out the area in square feet (length × width for a rectangle).</li><li>Choose a depth in inches. Two to three inches is the usual recommendation for garden beds; go thinner over existing mulch and keep it pulled back from tree trunks and stems.</li><li>Cubic feet = square feet × depth in inches ÷ 12.</li><li>Cubic yards = cubic feet ÷ 27. Bags = cubic feet ÷ bag size, rounded up.</li></ol>
<p><strong>Example:</strong> a 20 ft × 10 ft bed is 200 sq ft. At 3 inches: 200 × 3 ÷ 12 = 50 cubic feet = 1.85 cubic yards. That is 25 bags of 2 cu ft or 17 bags of 3 cu ft.</p>
<p>The ${L('mulch-calculator', 'mulch calculator')} does these steps for you — enter length and width, or type the total square footage if you already know it.</p>` },
      { h2: 'Coverage per yard and per bag', html: `<p>This is the table to keep on your phone at the garden centre:</p>
${table(['Depth', '1 cubic yard covers', 'One 2 cu ft bag covers', 'One 3 cu ft bag covers'], [['1 inch', '324 sq ft', '24 sq ft', '36 sq ft'], ['2 inches', '162 sq ft', '12 sq ft', '18 sq ft'], ['3 inches', '108 sq ft', '8 sq ft', '12 sq ft'], ['4 inches', '81 sq ft', '6 sq ft', '9 sq ft']])}` },
      { h2: 'Round beds and odd shapes', html: `<p>For a circle around a tree, area = 3.14 × radius². A ring 6 ft across has a 3 ft radius, so 3.14 × 9 = 28.3 sq ft. At 3 inches deep that is 7.1 cubic feet — four 2-cubic-foot bags.</p>
<p>For L-shaped or curved beds, split them into rectangles and circles, add the areas, then calculate once. Small errors in measuring matter less than people think; adding about 5–10% covers settling and uneven ground.</p>` },
      { h2: 'Bags or bulk: which is cheaper?', html: `<p>Bulk mulch is usually cheaper per cubic yard but often has a delivery fee or a minimum order. Bags cost more per yard but you can carry them in a car and buy exactly what you need. A useful rule: compare the price of 13.5 two-cubic-foot bags (or 9 three-cubic-foot bags) with the delivered price of one yard. Above roughly 2–3 yards, bulk generally wins; for a single bed, bags are simpler.</p>
<p>Doing a full bed refresh? Many people add soil at the same time — the ${L('topsoil-calculator', 'topsoil calculator')} uses the same area and depth method, and the ${L('gravel-calculator', 'gravel calculator')} covers stone paths and borders.</p>` },
    ],
    faqs: [
      { q: 'How many yards are in a bag of mulch?', a: 'A 2 cubic foot bag is 0.074 cubic yards and a 3 cubic foot bag is 0.111 cubic yards (bag size ÷ 27).' },
      { q: 'How many 2 cubic foot bags of mulch make a yard?', a: '13.5 bags. A cubic yard is 27 cubic feet, and 27 ÷ 2 = 13.5, so buy 14 to be safe.' },
      { q: 'How many 3 cubic foot bags of mulch are in a yard?', a: 'Exactly 9, because 27 ÷ 3 = 9.' },
      { q: 'How many square feet does a bag of mulch cover?', a: 'A 2 cubic foot bag covers 12 sq ft at 2 inches deep or 8 sq ft at 3 inches. A 3 cubic foot bag covers 18 sq ft at 2 inches or 12 sq ft at 3 inches.' },
      { q: 'How deep should mulch be?', a: 'Two to three inches is the common recommendation for beds. Keep it a few inches away from trunks and stems.' },
    ],
  },
  {
    slug: 'how-many-tons-of-gravel-in-a-yard',
    title: 'How Many Tons of Gravel in a Yard? Yards to Tons',
    metaDescription: 'How many tons of gravel in a yard: about 1.4 tons per cubic yard for typical gravel. Convert yards to tons and tons to yards with tables.',
    focusKeyword: 'how many tons of gravel in a yard',
    h1: 'How many tons of gravel are in a yard?',
    published: '2026-10-20', updated: '2026-10-20',
    tools: ['gravel-calculator', 'concrete-calculator', 'mulch-calculator'],
    summary: 'A cubic yard of typical gravel weighs about 1.4 US tons (roughly 2,800 lb). Crushed stone is closer to 1.5 tons and river rock about 1.2. So one ton of gravel is about 0.71 cubic yards.',
    body: [
      { h2: 'Why gravel is sold in tons and yards', html: `<p>Quarries weigh trucks, so many suppliers price gravel by the <strong>ton</strong>. Your project, though, is measured in length, width and depth — a <strong>volume</strong>. To order the right amount you need to convert one into the other, and the conversion depends on how heavy the stone is.</p>
<p>The formula is: <strong>tons = cubic yards × tons per cubic yard</strong>. And the reverse: <strong>cubic yards = tons ÷ tons per cubic yard</strong>.</p>` },
      { h2: 'Weight per cubic yard by material', html: `<p>These are typical dry weights in US short tons (2,000 lb). Wet stone is heavier, and every quarry is a little different, so use your supplier’s figure if they give one.</p>
${table(['Material', 'Tons per cubic yard', 'Cubic yards per ton'], [['Pea gravel / crushed gravel', '1.4', '0.71'], ['Crushed stone #57', '1.5', '0.67'], ['River rock', '1.2', '0.83'], ['Sand', '1.35', '0.74']])}` },
      { h2: 'Cubic yards to tons', html: `${table(['Cubic yards', 'Typical gravel (1.4)', '#57 stone (1.5)', 'River rock (1.2)'], [1, 2, 3, 5, 10, 15, 20].map((y) => [y, (y * 1.4).toFixed(1) + ' t', (y * 1.5).toFixed(1) + ' t', (y * 1.2).toFixed(1) + ' t']))}
<p>So 10 cubic yards of typical gravel is about 14 tons — a common size for a tandem dump truck load.</p>` },
      { h2: 'Tons to cubic yards', html: `${table(['Tons', 'Typical gravel', '#57 stone', 'River rock'], [1, 2, 5, 10, 15, 20].map((t) => [t, (t / 1.4).toFixed(2) + ' yd³', (t / 1.5).toFixed(2) + ' yd³', (t / 1.2).toFixed(2) + ' yd³']))}` },
      { h2: 'Worked example: a gravel driveway', html: `<p>A driveway 50 ft long and 10 ft wide, 4 inches deep:</p>
<ol><li>Area: 50 × 10 = 500 sq ft.</li><li>Volume: 500 × 4 ÷ 12 = 166.7 cubic feet.</li><li>Cubic yards: 166.7 ÷ 27 = 6.17 yd³.</li><li>Tons: 6.17 × 1.4 = <strong>8.6 tons</strong> of typical gravel.</li></ol>
<p>Order a little extra — around 5–10% — because gravel compacts and the base is rarely perfectly level. The ${L('gravel-calculator', 'gravel calculator')} does this from area and depth, or converts cubic yards you already know straight to tons.</p>
<p>Pouring a slab next to the drive? Use the ${L('concrete-calculator', 'concrete calculator')}. For planting beds, the ${L('mulch-calculator', 'mulch calculator')} works the same way in cubic yards and bags.</p>` },
    ],
    faqs: [
      { q: 'How many yards are in a ton of gravel?', a: 'About 0.71 cubic yards of typical gravel (1 ÷ 1.4). For #57 crushed stone it is about 0.67, and for river rock about 0.83.' },
      { q: 'How much does a cubic yard of gravel weigh in pounds?', a: 'About 2,800 lb for typical gravel, 3,000 lb for #57 crushed stone and 2,400 lb for river rock, when dry.' },
      { q: 'How many tons is 10 yards of gravel?', a: 'About 14 tons of typical gravel, 15 tons of #57 stone or 12 tons of river rock.' },
    ],
  },
  {
    slug: 'how-much-does-it-cost-to-run-an-air-conditioner',
    title: 'How Much Does It Cost to Run an Air Conditioner?',
    metaDescription: 'How much does it cost to run an air conditioner per hour, day and month? Formula, real examples for window, split and central AC, and savings tips.',
    focusKeyword: 'cost to run an air conditioner',
    h1: 'How much does it cost to run an air conditioner?',
    published: '2026-10-20', updated: '2026-10-20',
    tools: ['electricity-cost-calculator/ac', 'electricity-cost-calculator/ceiling-fan', 'electricity-cost-calculator'],
    summary: 'Cost = watts ÷ 1,000 × hours × electricity rate. A 1,200 W split AC running 8 hours a day with the compressor on 70% of the time uses 6.7 kWh — about $1.14 a day or $34 a month at $0.17/kWh.',
    body: [
      { h2: 'The formula', html: `<p>Every electricity cost calculation comes down to energy used (kilowatt-hours) times what you pay per kilowatt-hour:</p>
<p class="formula">Cost = watts ÷ 1,000 × hours used × duty cycle × price per kWh</p>
<p>The <strong>duty cycle</strong> is the share of time the compressor actually runs. An air conditioner cycles on and off to hold the temperature, so on a mild day it might run 40% of the time and on a very hot day close to 100%. Ignoring this is the most common reason estimates come out too high.</p>
<p>Your price per kWh is on your electricity bill. The examples below use $0.17/kWh — swap in your own rate.</p>` },
      { h2: 'How many watts does an AC use?', html: `<p>Look on the unit’s label or manual for the rated input power in watts. If you only know the size in BTU or tons, a rough estimate is cooling capacity ÷ efficiency ratio (EER). One “ton” is 12,000 BTU/h; at an EER of 10 that is about 1,200 W. Inverter units draw much less once the room has cooled.</p>
${table(['Type', 'Typical running power'], [['Small window unit', '500–900 W'], ['1–1.5 ton split / mini-split', '1,000–1,800 W'], ['Central air (whole house)', '3,000–5,000 W']])}` },
      { h2: 'Real examples', html: `<p>All at 8 hours a day, 70% duty cycle, $0.17/kWh, 30 days:</p>
${table(['AC', 'kWh per day', 'Cost per day', 'Cost per month'], [['700 W window unit', '3.9', '$0.67', '$20'], ['1,200 W split unit', '6.7', '$1.14', '$34'], ['3,500 W central air', '19.6', '$3.33', '$100']])}
<p>Per hour of actual running, a 1,200 W unit costs 1.2 × $0.17 = about 20¢. Plug your own wattage, hours and rate into the ${L('electricity-cost-calculator/ac', 'AC electricity cost calculator')} for a figure that matches your bill.</p>` },
      { h2: 'How to cut AC running costs', html: `<ul><li><strong>Raise the set point.</strong> The US Department of Energy says setting the thermostat back 7–10°F for 8 hours a day can save up to 10% a year on heating and cooling.</li><li><strong>Use a fan with the AC.</strong> A ceiling fan uses around 50–75 W, a fraction of an AC, and lets you feel comfortable at a higher temperature. Check it with the ${L('electricity-cost-calculator/ceiling-fan', 'ceiling fan cost calculator')}.</li><li><strong>Clean or replace filters.</strong> A clogged filter makes the compressor work longer.</li><li><strong>Block afternoon sun.</strong> Closing blinds on south and west windows reduces the heat the AC has to remove.</li><li><strong>Size matters.</strong> An oversized unit short-cycles; an undersized one runs flat out. An inverter unit sized for the room is usually the cheapest to run.</li></ul>
<p>Want to compare other appliances? The main ${L('electricity-cost-calculator', 'electricity cost calculator')} works for anything with a watt rating.</p>` },
    ],
    faqs: [
      { q: 'How much does it cost to run an AC for 1 hour?', a: 'Watts ÷ 1,000 × your rate. A 1,200 W unit at $0.17/kWh costs about 20¢ per hour while the compressor runs; less on average because it cycles.' },
      { q: 'Is it cheaper to leave the AC on all day?', a: 'Usually not. Turning the set point up while you are out means the AC removes less heat overall, which is why the Department of Energy recommends setting it back.' },
      { q: 'How many kWh does an AC use per month?', a: 'A 1,200 W split unit running 8 hours a day at a 70% duty cycle uses about 200 kWh a month. A central system can use 500–600 kWh or more.' },
    ],
  },
  {
    slug: 'electric-water-heater-cost-per-month',
    title: 'Electric Water Heater Cost per Month (and vs Propane)',
    metaDescription: 'Electric water heater cost per month, worked out from daily hot water use, plus how it compares with propane and heat pump water heaters.',
    focusKeyword: 'electric water heater cost per month',
    h1: 'How much does an electric water heater cost per month?',
    published: '2026-10-20', updated: '2026-10-20',
    tools: ['electricity-cost-calculator/water-heater', 'electricity-cost-calculator/washing-machine', 'electricity-cost-calculator/dishwasher'],
    summary: 'A household using about 64 gallons of hot water a day needs roughly 11 kWh a day to heat it, which is about 357 kWh and $61 a month at $0.17/kWh for a standard electric tank. A heat pump water heater can do the same job for around $16.',
    body: [
      { h2: 'Two ways to estimate it', html: `<p><strong>1. From element wattage and hours.</strong> A standard 40–50 gallon electric tank has elements rated around 4,500–5,500 W. If the element runs about 3 hours a day in total: 4,500 W × 3 h = 13.5 kWh a day, or about $2.30 a day and $69 a month at $0.17/kWh. The ${L('electricity-cost-calculator/water-heater', 'water heater cost calculator')} uses this method.</p>
<p><strong>2. From how much hot water you use.</strong> This is more accurate if you know your usage. Heating one gallon of water by 1°F takes 8.34 BTU, and 3,412 BTU equals 1 kWh.</p>` },
      { h2: 'Worked example from hot water use', html: `<p>The US Department of Energy puts typical household hot water use at up to 64 gallons a day. Heating that from 50°F to 120°F (a 70°F rise):</p>
<ol><li>64 × 8.34 × 70 = 37,363 BTU a day.</li><li>37,363 ÷ 3,412 = 11 kWh a day of heat.</li><li>A standard electric tank is roughly 92% efficient once standby losses are counted, so it draws about 11.9 kWh a day, or 357 kWh a month.</li><li>357 kWh × $0.17 = <strong>about $61 a month</strong>.</li></ol>
<p>Smaller households, lower thermostat settings and warmer incoming water all bring this down.</p>` },
      { h2: 'Electric vs propane vs heat pump', html: `<p>To compare fuels fairly, start from the same heat need (about 1.12 million BTU a month in the example) and divide by each heater’s efficiency. Fuel prices vary a lot by region, so treat the prices below as examples and use your own.</p>
${table(['Water heater', 'Efficiency used', 'Fuel per month', 'Example price', 'Cost per month'], [['Standard electric tank', '0.92', '357 kWh', '$0.17/kWh', '$61'], ['Propane tank', '0.62', '19.8 gallons', '$2.50/gallon', '$49'], ['Heat pump (hybrid) electric', '3.5', '94 kWh', '$0.17/kWh', '$16']])}
<p>One gallon of propane contains about 91,500 BTU. Whether propane beats standard electric depends entirely on the two prices you pay — at $3.10 a gallon the propane figure above would roughly match electric. A heat pump water heater moves heat from the air rather than creating it, which is why it uses a fraction of the electricity.</p>` },
      { h2: 'Ways to lower the bill', html: `<ul><li>Set the tank to 120°F — hotter settings increase standby losses.</li><li>Fix dripping hot taps and fit low-flow shower heads.</li><li>Wash clothes in cold water: most of a ${L('electricity-cost-calculator/washing-machine', 'washing machine’s running cost')} is heating water.</li><li>Run the ${L('electricity-cost-calculator/dishwasher', 'dishwasher')} only when full.</li><li>Insulate the first few feet of hot water pipe from the tank.</li></ul>` },
    ],
    faqs: [
      { q: 'How many kWh does an electric water heater use per day?', a: 'Commonly 10–15 kWh for a family household. The exact figure depends on how much hot water you use and the tank temperature.' },
      { q: 'Is propane or electric cheaper for a water heater?', a: 'It depends on local prices. Divide each fuel’s price by its heat content and the heater’s efficiency; a heat pump electric model is usually cheapest to run.' },
      { q: 'How much does it cost to run a 4,500 watt water heater?', a: '4.5 kW × hours of heating × your rate. At 3 hours a day and $0.17/kWh, about $2.30 a day or $69 a month.' },
    ],
  },
  {
    slug: 'how-much-does-it-cost-to-run-a-dryer',
    title: 'How Much Does It Cost to Run a Dryer per Load?',
    metaDescription: 'How much does it cost to run a dryer? The per-load formula, worked examples (including a 5 kW dryer for 90 minutes) and ways to cut the cost.',
    focusKeyword: 'cost to run a dryer',
    h1: 'How much does it cost to run a dryer?',
    published: '2026-10-20', updated: '2026-10-20',
    tools: ['electricity-cost-calculator/dryer', 'electricity-cost-calculator/washing-machine', 'electricity-cost-calculator'],
    summary: 'Cost per load = kW × hours × electricity rate. A 3,000 W dryer with its heater on about 75% of a one-hour cycle uses 2.25 kWh — about 38¢ a load at $0.17/kWh, or roughly $99 a year at five loads a week.',
    body: [
      { h2: 'The per-load formula', html: `<p class="formula">Cost per load = watts ÷ 1,000 × cycle hours × share of time heating × price per kWh</p>
<p>Electric dryers are rated anywhere from about 1,800 to 5,000 W, and almost all of that is the heating element. The element switches on and off to hold the drum temperature, and towards the end of a sensor-dry cycle it barely runs, so the real average draw is lower than the label.</p>` },
      { h2: 'Worked examples', html: `${table(['Dryer and cycle', 'Energy', 'Rate', 'Cost'], [['3,000 W, 60 min, heater on 75%', '2.25 kWh', '$0.17', '$0.38'], ['5,000 W, 45 min, heater on 80%', '3.0 kWh', '$0.17', '$0.51'], ['5 kW, 90 min, heater on throughout', '7.5 kWh', '$0.18', '$1.35']])}
<p>The last row is a common textbook question: “at 18 cents per kilowatt-hour, a 5 kW clothes dryer runs for 90 minutes — what does it cost?” The working is 5 kW × 1.5 h = 7.5 kWh, then 7.5 × $0.18 = <strong>$1.35</strong>. It assumes the heater runs the whole time; a real dryer cycling its element would cost somewhat less.</p>
<p>Put your own dryer’s wattage and your rate into the ${L('electricity-cost-calculator/dryer', 'dryer cost calculator')} to get cost per load, month and year.</p>` },
      { h2: 'Cost per month and per year', html: `<p>Multiply the per-load cost by how often you dry. At 38¢ a load:</p>
${table(['Loads per week', 'Per month', 'Per year'], [[3, '$5.00', '$60'], [5, '$8.30', '$99'], [8, '$13.30', '$159']])}` },
      { h2: 'How to dry for less', html: `<ul><li><strong>Spin faster in the washer.</strong> Water removed by spinning is far cheaper to remove than water evaporated by heat.</li><li><strong>Clean the lint filter every load</strong> and check the vent for blockages; restricted airflow lengthens cycles.</li><li><strong>Use the moisture sensor</strong> instead of a fixed timer so the dryer stops when clothes are dry.</li><li><strong>Dry full loads back to back</strong> so the drum is already warm.</li><li>Pair with cold washes — see what the wash itself costs with the ${L('electricity-cost-calculator/washing-machine', 'washing machine cost calculator')}.</li></ul>` },
    ],
    faqs: [
      { q: 'How much does it cost to run a dryer for an hour?', a: 'Rated kW × your rate, times the share of time the heater is on. A 3 kW dryer at $0.17/kWh costs up to 51¢ an hour, typically closer to 38¢.' },
      { q: 'How many kWh does a dryer use per load?', a: 'Usually 2–4 kWh for a normal electric dryer load. Heat pump dryers use roughly half that or less.' },
      { q: 'A 5 kW dryer runs 90 minutes at 18¢/kWh — what is the cost?', a: '5 × 1.5 = 7.5 kWh, and 7.5 × $0.18 = $1.35.' },
    ],
  },
  {
    slug: 'how-to-calculate-percentage-increase',
    title: 'How to Calculate Percentage Increase (With Examples)',
    metaDescription: 'How to calculate percentage increase and decrease: the formula, step-by-step examples, percent vs percentage points, and common mistakes.',
    focusKeyword: 'how to calculate percentage increase',
    h1: 'How to calculate percentage increase',
    published: '2026-10-20', updated: '2026-10-20',
    tools: ['percentage-change-calculator', 'percentage-calculator', 'discount-calculator'],
    summary: 'Percentage increase = (new value − old value) ÷ old value × 100. A price going from $80 to $100 is a (100 − 80) ÷ 80 × 100 = 25% increase. If the result is negative, it is a percentage decrease.',
    body: [
      { h2: 'The formula', html: `<p class="formula">Percentage change = (new − old) ÷ old × 100</p>
<ol><li>Subtract the old value from the new value to get the change.</li><li>Divide the change by the <strong>old</strong> (starting) value.</li><li>Multiply by 100 to turn it into a percentage.</li></ol>
<p>A positive answer is an increase; a negative answer is a decrease. The ${L('percentage-change-calculator', 'percentage increase calculator')} does this instantly and shows the working.</p>` },
      { h2: 'Examples', html: `${table(['Old', 'New', 'Working', 'Result'], [['80', '100', '20 ÷ 80 × 100', '+25%'], ['100', '80', '−20 ÷ 100 × 100', '−20%'], ['1,250', '1,500', '250 ÷ 1,250 × 100', '+20%'], ['40,000', '43,000', '3,000 ÷ 40,000 × 100', '+7.5%'], ['0.50', '2.00', '1.50 ÷ 0.50 × 100', '+300%']])}
<p>Notice the first two rows: going from 80 to 100 is +25%, but going back from 100 to 80 is only −20%. The percentage always uses the starting value as its base, so increases and decreases between the same two numbers are not equal.</p>` },
      { h2: 'Reverse it: find the original value', html: `<p>If you know the final value and the percentage increase, divide instead of subtracting: <strong>original = new ÷ (1 + percent ÷ 100)</strong>. A salary of $43,000 after a 7.5% raise was $43,000 ÷ 1.075 = $40,000. A common mistake is taking 7.5% off $43,000, which gives $39,775.</p>
<p>For a discount it works the other way: the sale price is original × (1 − percent ÷ 100). The ${L('discount-calculator', 'discount calculator')} handles that, and the ${L('percentage-calculator', 'percentage calculator')} covers “what is X% of Y”.</p>` },
      { h2: 'Percent vs percentage points', html: `<p>If an interest rate goes from 4% to 5%, it rose by <strong>1 percentage point</strong> but by <strong>25 percent</strong> (1 ÷ 4 × 100). News reports and dashboards mix these up all the time; say which one you mean.</p>` },
      { h2: 'Percentage change vs percentage difference', html: `<p>Percentage change has a direction — from old to new. <strong>Percentage difference</strong> compares two values with no “before” and “after”, using their average as the base: |a − b| ÷ ((a + b) ÷ 2) × 100. For 80 and 100 that is 20 ÷ 90 × 100 = 22.2%. Use it when comparing two prices from different shops, not a price over time.</p>` },
    ],
    faqs: [
      { q: 'What is the formula for percentage increase?', a: '(New value − old value) ÷ old value × 100.' },
      { q: 'How do I calculate a percentage decrease?', a: 'Use the same formula. The result is negative: from 100 to 80 is (80 − 100) ÷ 100 × 100 = −20%.' },
      { q: 'Can a percentage increase be more than 100%?', a: 'Yes. Doubling is a 100% increase and tripling is 200%. From 0.50 to 2.00 is a 300% increase.' },
    ],
  },
  {
    slug: 'how-much-electricity-does-a-gaming-pc-use',
    title: 'How Much Electricity Does a Gaming PC Use? (Cost)',
    metaDescription: 'How much electricity does a gaming PC use? Typical watts while gaming and idle, cost per hour and month, and how to measure and cut your PC’s power draw.',
    focusKeyword: 'how much electricity does a gaming pc use',
    h1: 'How much electricity does a gaming PC use?',
    published: '2026-10-21', updated: '2026-10-27',
    tools: ['electricity-cost-calculator/gaming-pc', 'electricity-cost-calculator/tv', 'electricity-cost-calculator'],
    summary: 'A mid-range gaming PC typically draws 300–500 W while gaming and 50–100 W at idle. At 400 W for 4 hours a day (averaging 80% of that), it uses 1.28 kWh — about 22¢ a day or $6.50 a month at $0.17/kWh.',
    body: [
      { h2: 'Gaming PC power consumption: gaming, idle and sleep', html: `<p>A PC’s power use changes constantly. The graphics card does most of the work in games, so total draw depends mainly on the GPU, then the CPU, with the rest (motherboard, memory, drives, fans) adding a smaller, steadier load.</p>
${table(['Build', 'While gaming', 'Idle / desktop', 'Sleep'], [['Entry-level (budget GPU)', '150–250 W', '40–60 W', 'under 5 W'], ['Mid-range', '300–500 W', '50–100 W', 'under 5 W'], ['High-end (top GPU)', '550–800 W', '80–150 W', 'under 5 W']])}
<p>These are typical ranges, not specs — two PCs with the same parts can differ by 100 W depending on settings, frame rate and the game itself. Your monitor adds roughly 20–60 W on top.</p>` },
      { h2: 'Your power supply rating is not your usage', html: `<p>A 750 W or 850 W power supply is the <strong>maximum</strong> it can deliver, not what the PC draws. Builders leave headroom for spikes and efficiency, so a PC with an 850 W supply often uses 350–500 W in games. Using the PSU rating in a cost calculation can overstate the cost by half or more.</p>
<p>The most accurate number comes from a plug-in power meter between the wall and the PC. Software readings (GPU and CPU package power) are useful too, but leave out the rest of the system and power-supply losses.</p>` },
      { h2: 'What it costs: worked examples', html: `<p class="formula">Cost = watts ÷ 1,000 × hours × average load × price per kWh</p>
<p>All at 4 hours of gaming a day, an 80% average load, and $0.17/kWh:</p>
${table(['PC while gaming', 'kWh per day', 'Per day', 'Per month (30 days)'], [['150 W', '0.48', '$0.08', '$2.45'], ['400 W', '1.28', '$0.22', '$6.50'], ['700 W', '2.24', '$0.38', '$11.40']])}
<p>Per hour, a 400 W PC costs about 7¢ at that rate. Heavy weekend sessions or leaving the PC on overnight change the total more than the parts do — enter your own numbers in the ${L('electricity-cost-calculator/gaming-pc', 'gaming PC electricity cost calculator')}.</p>` },
      { h2: 'How to lower your PC’s power use', html: `<ul><li><strong>Cap the frame rate</strong> at your monitor’s refresh rate (or use V-Sync/adaptive sync). Rendering frames you can’t see wastes power.</li><li><strong>Set a GPU power limit or undervolt.</strong> Many cards lose only a few percent of performance at 80–90% of their stock power.</li><li><strong>Let it sleep.</strong> Sleep uses a few watts; idling on the desktop overnight can use 50–100 W for hours.</li><li><strong>Use a balanced power plan</strong> rather than maximum performance when you are not gaming.</li></ul>
<p>Gaming on a TV? Add the screen with the ${L('electricity-cost-calculator/tv', 'TV electricity cost calculator')}.</p>` },
    ],
    faqs: [
      { q: 'How much power does a gaming PC use per hour?', a: 'Its wattage ÷ 1,000 in kWh. A PC drawing 400 W while gaming uses 0.4 kWh an hour — about 7¢ at $0.17/kWh, or about 10p at 25p/kWh in the UK.' },
      { q: 'Does a gaming PC use a lot of electricity?', a: 'More than a laptop or console, but usually less than people expect: a mid-range PC gaming 4 hours a day costs around $5–8 a month at $0.17/kWh.' },
      { q: 'Does a 750 W power supply use 750 W?', a: 'No. That is the maximum it can supply. The PC only draws what its parts need, often 300–500 W while gaming.' },
      { q: 'Is it expensive to leave a gaming PC on 24/7?', a: 'At 80 W idle, 24 hours a day is about 1.9 kWh — roughly 33¢ a day or $10 a month at $0.17/kWh. Sleep mode cuts that to almost nothing.' },
    ],
  },
  {
    slug: 'navy-tape-test-body-fat',
    title: 'Navy Tape Test: How the Navy Body Fat Method Works',
    metaDescription: 'The Navy tape test explained: where to measure your neck, waist and hips, the US Navy body fat formula, a worked example and how accurate it is.',
    focusKeyword: 'navy tape test',
    h1: 'The Navy tape test: how the Navy body fat method works',
    published: '2026-10-21', updated: '2026-10-27',
    tools: ['body-fat-calculator', 'bmi-calculator', 'ideal-weight-calculator'],
    summary: 'The Navy tape test estimates body fat from height and a few tape measurements: neck and waist for men, plus hips for women. A man 178 cm tall with a 38 cm neck and 86 cm waist comes out at about 17% body fat.',
    body: [
      { h2: 'What the Navy tape test is', html: `<p>The US Navy method (sometimes called the circumference or “tape” method) estimates body fat percentage without scales, calipers or a scan. The idea is simple: fat tends to collect around the waist and hips, while the neck mostly reflects frame size, so the difference between them — scaled for height — tracks body fat reasonably well.</p>
<p>It is used by the US military for body composition screening, and widely by people tracking progress at home because it only needs a flexible tape measure.</p>` },
      { h2: 'How to take the measurements', html: `<ol><li><strong>Height:</strong> barefoot, standing straight against a wall.</li><li><strong>Neck:</strong> just below the larynx (Adam’s apple), with the tape sloping slightly downward to the front. Don’t flare the neck.</li><li><strong>Waist — men:</strong> horizontally around the abdomen at the level of the navel, relaxed, at the end of a normal breath out.</li><li><strong>Waist — women:</strong> at the narrowest point of the natural waist.</li><li><strong>Hips — women only:</strong> around the widest part of the buttocks.</li></ol>
<p>Keep the tape snug but not compressing the skin, take each measurement twice, and use the average. Measuring at the same time of day each time makes changes easier to trust.</p>` },
      { h2: 'The Navy body fat formula', html: `<p>With measurements in inches:</p>
<p class="formula">Men: 86.010 × log10(waist − neck) − 70.041 × log10(height) + 36.76</p>
<p class="formula">Women: 163.205 × log10(waist + hip − neck) − 97.684 × log10(height) − 78.387</p>
<p>The metric version, used by the ${L('body-fat-calculator', 'Navy body fat calculator')}, gives the same results from centimetres. You don’t need to do the logarithms by hand — enter your measurements and the calculator shows the working, plus fat mass and lean mass if you add your weight.</p>` },
      { h2: 'Worked example', html: `<p>A man 178 cm (70.1 in) tall with a 38 cm (15.0 in) neck and an 86 cm (33.9 in) waist:</p>
<ol><li>Waist − neck = 18.9 in; log10(18.9) = 1.277.</li><li>log10(70.1) = 1.846.</li><li>86.010 × 1.277 − 70.041 × 1.846 + 36.76 ≈ <strong>17.3% body fat</strong>.</li></ol>
<p>A one-inch error in the waist measurement shifts this by roughly 2 percentage points, which is why careful, repeated measuring matters more than anything else.</p>` },
      { h2: 'How accurate is it?', html: `<p>For most people the tape method lands within about 3–4 percentage points of lab methods such as DEXA. It tends to be less accurate for very muscular people (a thick neck lowers the estimate) and for people who carry fat mainly outside the waist. Its real strength is <strong>consistency</strong>: the same person measuring the same way every few weeks gets a reliable trend.</p>
<p>For a second view, compare with your ${L('bmi-calculator', 'BMI')}, which ignores body composition, or a target from the ${L('ideal-weight-calculator', 'ideal weight calculator')}. Military standards and allowable limits vary by service, age and sex and are revised from time to time, so check the current official guidance if you are preparing for an assessment.</p>
<p class="text-sm text-muted">This is an estimate for healthy adults, not medical advice.</p>` },
    ],
    faqs: [
      { q: 'What does it mean to get taped in the Navy?', a: 'Being “taped” means a body composition assessment with a tape measure: if a sailor is over the screening limit, neck and waist (plus hips for women) are measured and run through the Navy formula to estimate body fat percentage against the standard for their age and sex.' },
      { q: 'What do they measure in the Navy tape test?', a: 'Height and neck circumference for everyone, waist at the navel for men, and waist at its narrowest plus hips at their widest for women.' },
      { q: 'Is the Navy method accurate?', a: 'It is usually within about 3–4 percentage points of DEXA and is most useful for tracking change over time.' },
      { q: 'Can I do the Navy tape test at home?', a: 'Yes — you only need a flexible tape measure. Enter your measurements in a Navy body fat calculator to get the result.' },
    ],
  },
  {
    slug: 'how-much-does-it-cost-to-run-a-dehumidifier',
    title: 'How Much Does It Cost to Run a Dehumidifier?',
    metaDescription: 'How much does it cost to run a dehumidifier per hour, day and month? Typical watts, worked examples, running it 24/7 and how to spend less.',
    focusKeyword: 'cost to run a dehumidifier',
    h1: 'How much does it cost to run a dehumidifier?',
    published: '2026-10-21', updated: '2026-10-21',
    tools: ['electricity-cost-calculator/dehumidifier', 'electricity-cost-calculator/ac', 'electricity-cost-calculator'],
    summary: 'A 500 W dehumidifier running 8 hours a day with the compressor on 70% of the time uses 2.8 kWh — about 48¢ a day or $14 a month at $0.17/kWh. Run around the clock at a 50% duty cycle, it is about $31 a month.',
    body: [
      { h2: 'How many watts does a dehumidifier use?', html: `<p>Most home dehumidifiers are compressor models that work like a small air conditioner. Power draw rises with capacity (pints of water removed per day):</p>
${table(['Type', 'Typical power'], [['Small compressor unit (20–35 pint)', '250–400 W'], ['Large compressor unit (50–70 pint)', '450–700 W'], ['Desiccant unit', '300–650 W']])}
<p>The exact figure is on the label or in the manual. Like an AC, a compressor dehumidifier switches off when it reaches the humidity you set, so it rarely draws full power all day.</p>` },
      { h2: 'Cost formula and examples', html: `<p class="formula">Cost = watts ÷ 1,000 × hours × duty cycle × price per kWh</p>
${table(['Scenario', 'kWh per day', 'Per day', 'Per month'], [['300 W, 8 h, 70% on', '1.7', '$0.29', '$8.60'], ['500 W, 8 h, 70% on', '2.8', '$0.48', '$14.30'], ['500 W, 24 h, 50% on', '6.0', '$1.02', '$30.60']])}
<p>All at $0.17/kWh. Swap in your own wattage, hours and rate with the ${L('electricity-cost-calculator/dehumidifier', 'dehumidifier electricity cost calculator')}.</p>` },
      { h2: 'Is it expensive to run a dehumidifier all day?', html: `<p>Running 24 hours a day doesn’t mean the compressor runs 24 hours. In a damp basement in summer it may run most of the time; in a dry spell it may cycle on only occasionally. That is why the duty cycle matters — a reasonable starting point is 50–70%, then adjust once you see how often yours actually runs.</p>
<p>Desiccant models are different: they use a heater to dry their absorbent wheel, keep running more steadily, and work better in cold spaces such as unheated garages, where compressor units lose efficiency.</p>` },
      { h2: 'How to spend less', html: `<ul><li><strong>Set a sensible target.</strong> The US EPA recommends keeping indoor humidity below 60%, ideally 30–50%. Setting 35% instead of 50% makes the unit run far longer.</li><li><strong>Close doors and windows</strong> in the room you are drying.</li><li><strong>Clean the filter</strong> regularly so air moves freely over the coils.</li><li><strong>Use a drain hose</strong> so the unit doesn’t stop when the bucket fills and then work extra hard later.</li><li><strong>Choose an efficient model</strong> — look for the energy factor (litres per kWh) when buying.</li></ul>
<p>In summer, an air conditioner also removes moisture; compare with the ${L('electricity-cost-calculator/ac', 'AC electricity cost calculator')}.</p>` },
    ],
    faqs: [
      { q: 'How much does a dehumidifier cost to run per hour?', a: 'Watts ÷ 1,000 × your rate while the compressor runs. A 500 W unit at $0.17/kWh costs about 8.5¢ an hour, less on average because it cycles.' },
      { q: 'Do dehumidifiers use a lot of electricity?', a: 'Moderately. A typical unit uses 1.5–6 kWh a day depending on size and how damp the room is — roughly $8–31 a month at $0.17/kWh.' },
      { q: 'What humidity should I set a dehumidifier to?', a: 'Between 30% and 50% is the usual target. Lower settings make it run longer without much benefit.' },
    ],
  },
  {
    slug: 'how-much-gravel-for-a-driveway',
    title: 'How Much Gravel for a Driveway? Tons & Yards',
    metaDescription: 'How much gravel for a driveway: a step-by-step method, tons and cubic yards for common driveway sizes at 4 and 6 inches, and how to layer it.',
    focusKeyword: 'how much gravel for a driveway',
    h1: 'How much gravel do you need for a driveway?',
    published: '2026-10-21', updated: '2026-10-21',
    tools: ['gravel-calculator', 'concrete-calculator', 'mulch-calculator'],
    summary: 'Multiply length × width in feet by depth in inches, divide by 12 for cubic feet and by 27 for cubic yards, then × 1.4 for tons. A 60 × 12 ft driveway at 4 inches needs about 8.9 cubic yards — roughly 12.4 tons of gravel.',
    body: [
      { h2: 'The method in four steps', html: `<ol><li><strong>Measure</strong> the length and width in feet. Split curves or a turnaround into rectangles.</li><li><strong>Pick a depth.</strong> Most gravel driveways are 4–8 inches built in layers; resurfacing an existing drive usually needs 2–3 inches.</li><li><strong>Volume:</strong> length × width × depth (in) ÷ 12 = cubic feet; ÷ 27 = cubic yards.</li><li><strong>Weight:</strong> cubic yards × about 1.4 = US tons for typical gravel (crushed stone is nearer 1.5).</li></ol>
<p>Add around 10% for compaction and uneven ground. The ${L('gravel-calculator', 'gravel calculator')} does all four steps and lets you pick the material.</p>` },
      { h2: 'Gravel for common driveway sizes', html: `<p>Typical gravel at 1.4 tons per cubic yard, before the extra 10%:</p>
${table(['Driveway', '4 inches deep', '6 inches deep'], [[10, 40], [12, 50], [12, 60], [12, 100], [20, 50]].map(([w, l]) => { const y4 = (l * w * 4) / 12 / 27, y6 = (l * w * 6) / 12 / 27; return [`${w} × ${l} ft`, `${y4.toFixed(1)} yd³ · ${(y4 * 1.4).toFixed(1)} t`, `${y6.toFixed(1)} yd³ · ${(y6 * 1.4).toFixed(1)} t`]; }))}
<p>A standard dump truck carries roughly 10–15 tons, so most single driveways are one delivery.</p>` },
      { h2: 'How to layer a gravel driveway', html: `<p>A driveway lasts longer when it is built in layers rather than one deep pile of the same stone:</p>
<ul><li><strong>Base:</strong> larger crushed stone, compacted, to spread the load and drain water.</li><li><strong>Middle (optional):</strong> medium crushed stone on soft ground.</li><li><strong>Top:</strong> a finer, angular gravel 2–3 inches deep. Angular stone locks together; round pea gravel rolls and ruts under tyres.</li></ul>
<p>On soft or clay soil, geotextile fabric under the base stops stone sinking into the mud. Calculate each layer separately with its own depth, then add the tons.</p>` },
      { h2: 'Worked example', html: `<p>A 12 × 60 ft driveway with a 4-inch base and a 2-inch top layer:</p>
<ol><li>Base: 12 × 60 × 4 ÷ 12 ÷ 27 = 8.9 yd³ × 1.5 = 13.3 tons of crushed stone.</li><li>Top: 12 × 60 × 2 ÷ 12 ÷ 27 = 4.4 yd³ × 1.4 = 6.2 tons of gravel.</li><li>Plus 10%: about <strong>14.7 + 6.8 tons</strong>.</li></ol>
<p>Pouring a concrete apron at the road end? Size it with the ${L('concrete-calculator', 'concrete calculator')}. For the beds along the edge, the ${L('mulch-calculator', 'mulch calculator')} uses the same area-and-depth method.</p>` },
    ],
    faqs: [
      { q: 'How many tons of gravel do I need for a 100 ft driveway?', a: 'For a 12 ft wide, 100 ft driveway at 4 inches: about 14.8 cubic yards, or roughly 20.7 tons of typical gravel before adding 10% extra.' },
      { q: 'How deep should gravel be for a driveway?', a: 'Usually 4–8 inches in total, in layers. Resurfacing a sound existing driveway often needs only 2–3 inches.' },
      { q: 'What is the best gravel for a driveway?', a: 'Angular crushed stone that locks together, with a coarser base layer underneath. Avoid round pea gravel as the top surface on slopes.' },
    ],
  },
  {
    slug: 'how-much-does-it-cost-to-run-a-space-heater',
    title: 'How Much Does It Cost to Run a Space Heater?',
    metaDescription: 'How much does it cost to run a space heater per hour, night and month? Real examples for 750 W and 1,500 W heaters, and ways to heat for less.',
    focusKeyword: 'cost to run a space heater',
    h1: 'How much does it cost to run a space heater?',
    published: '2026-10-21', updated: '2026-10-21',
    tools: ['electricity-cost-calculator/space-heater', 'electricity-cost-calculator/ac', 'electricity-cost-calculator'],
    summary: 'A 1,500 W space heater at full power costs about 26¢ an hour at $0.17/kWh. With the thermostat cycling it 80% of the time, 5 hours a day is about $1.02 a day or $31 a month.',
    body: [
      { h2: 'The formula', html: `<p class="formula">Cost = watts ÷ 1,000 × hours × share of time heating × price per kWh</p>
<p>Almost every plug-in electric heater — fan, ceramic, oil-filled radiator or infrared — turns electricity into heat at close to 100% efficiency. So for the same wattage and running time they cost the same; the difference is how they spread the heat and how often the thermostat cuts in.</p>` },
      { h2: 'What a space heater costs', html: `${table(['Heater and use', 'kWh', 'Cost'], [['1,500 W, 1 hour at full power', '1.5', '$0.26'], ['1,500 W, 1 hour, cycling 80%', '1.2', '$0.20'], ['1,500 W, 8 hours overnight (80%)', '9.6', '$1.63'], ['750 W low setting, 8 hours (80%)', '4.8', '$0.82'], ['1,500 W, 5 h/day for 30 days (80%)', '180', '$30.60']])}
<p>All at $0.17/kWh. Plug in your own heater, hours and rate with the ${L('electricity-cost-calculator/space-heater', 'space heater cost calculator')}.</p>` },
      { h2: 'Is a space heater cheaper than central heating?', html: `<p>It can be, when you heat <strong>one room</strong> and turn the central thermostat down for the rest of the house. Heating a whole home with plug-in heaters is usually more expensive than a gas furnace or a heat pump.</p>
<p>A heat pump moves heat instead of making it, so it typically delivers 2–4 units of heat per unit of electricity. In mild weather, running a heat pump or a reverse-cycle ${L('electricity-cost-calculator/ac', 'air conditioner')} on heat mode can cost a third to half as much as a resistance heater for the same warmth.</p>` },
      { h2: 'How to spend less (and stay safe)', html: `<ul><li>Use the <strong>thermostat</strong>, not just high/low: it switches the heater off once the room is warm.</li><li>Close the door of the room you are heating and block draughts.</li><li>Use the 750 W setting once the room is up to temperature.</li><li>Plug the heater directly into a wall outlet, not an extension lead, and keep it about 3 feet from bedding, curtains and furniture.</li><li>Pick a model with tip-over and overheat shut-off.</li></ul>` },
    ],
    faqs: [
      { q: 'How much does a 1,500 watt heater cost per hour?', a: '1.5 kWh × your rate. At $0.17/kWh that is about 26¢ an hour at full power, and around 20¢ on average when the thermostat cycles.' },
      { q: 'Do oil-filled heaters use less electricity?', a: 'Not per hour at the same wattage. They hold heat longer and feel gentler, which can mean the thermostat cycles less.' },
      { q: 'Is it cheaper to leave a space heater on low all night?', a: 'A 750 W setting for 8 hours at 80% uses about 4.8 kWh — around 82¢ at $0.17/kWh, half the cost of 1,500 W.' },
    ],
  },
  {
    slug: 'how-much-topsoil-do-i-need',
    title: 'How Much Topsoil Do I Need? Yards, Bags & Tons',
    metaDescription: 'How much topsoil do I need: the formula, depths for lawns and raised beds, cubic yards to bags and tons, and worked examples you can copy.',
    focusKeyword: 'how much topsoil do i need',
    h1: 'How much topsoil do I need?',
    published: '2026-10-21', updated: '2026-10-27',
    tools: ['topsoil-calculator', 'mulch-calculator', 'gravel-calculator'],
    summary: 'Square feet × depth in inches ÷ 12 = cubic feet; ÷ 27 = cubic yards. A 300 sq ft lawn area at 4 inches needs 100 cubic feet — about 3.7 cubic yards, which weighs roughly 3.7–4.8 tons.',
    body: [
      { h2: 'The topsoil formula', html: `<p class="formula">Cubic yards = length (ft) × width (ft) × depth (in) ÷ 12 ÷ 27</p>
<p>Bulk topsoil is sold by the cubic yard (sometimes by the ton), and bagged topsoil usually comes in 0.75 or 1 cubic foot bags. One cubic yard is 27 cubic feet — 27 one-cubic-foot bags or 36 bags of 0.75 cu ft.</p>
<p>The ${L('topsoil-calculator', 'topsoil calculator')} works out yards, bags and approximate tons from your measurements.</p>` },
      { h2: 'How deep should topsoil be?', html: `${table(['Project', 'Typical depth', 'One cubic yard covers'], [['Top-dressing an existing lawn', '¼–½ inch', '650–1,300 sq ft'], ['Levelling low spots', '1–2 inches', '160–325 sq ft'], ['New lawn from seed or turf', '4–6 inches', '54–81 sq ft'], ['Flower and vegetable beds', '8–12 inches', '27–40 sq ft']])}
<p>Less than about 2 inches for a new lawn tends to dry out quickly; deeper is better on poor or compacted subsoil.</p>` },
      { h2: 'Worked examples', html: `<p><strong>New lawn:</strong> 15 × 20 ft = 300 sq ft at 4 inches → 300 × 4 ÷ 12 = 100 cu ft → 3.7 cubic yards. At roughly 1–1.3 tons per yard, that is 3.7–4.8 tons.</p>
<p><strong>Raised bed:</strong> 4 × 8 ft, 12 inches deep → 4 × 8 × 1 = 32 cubic feet → 1.19 cubic yards, or 32 one-cubic-foot bags (43 bags of 0.75 cu ft). Many gardeners fill raised beds with a mix of about 60% topsoil and 40% compost — calculate the total, then split it.</p>` },
      { h2: 'Bulk or bags, and how much it weighs', html: `<p>Dry screened topsoil is often around 1 ton per cubic yard, but wet soil can weigh far more, so suppliers that sell by the ton may deliver less volume after rain. Ask whether the price is per yard or per ton.</p>
<p>For more than about one cubic yard, bulk delivery is usually cheaper than bags. Finishing the beds afterwards? Work out the top layer with the ${L('mulch-calculator', 'mulch calculator')}, and paths with the ${L('gravel-calculator', 'gravel calculator')}.</p>` },
    ],
    faqs: [
      { q: 'How many cubic yards are in a ton of topsoil?', a: 'Roughly 0.75–1 cubic yard, because a yard of topsoil weighs about 1–1.3 tons dry. Wet soil is heavier, so a ton covers less volume.' },
      { q: 'How much topsoil do I need for a lawn?', a: 'For a new lawn, plan on 4–6 inches: about 1.2–1.9 cubic yards per 100 sq ft. Top-dressing an existing lawn needs only ¼–½ inch.' },
      { q: 'How many bags of topsoil make a yard?', a: '27 bags of 1 cubic foot, or 36 bags of 0.75 cubic foot.' },
      { q: 'How much does a yard of topsoil cover?', a: 'About 81 sq ft at 4 inches, 54 sq ft at 6 inches, or 324 sq ft at 1 inch.' },
      { q: 'How many tons is a yard of topsoil?', a: 'Roughly 1 to 1.3 tons when dry, more when wet.' },
    ],
  },
  {
    slug: 'how-to-calculate-tdee',
    title: 'How to Calculate TDEE (Maintenance Calories)',
    metaDescription: 'How to calculate TDEE step by step: BMR with the Mifflin-St Jeor equation, activity multipliers, worked examples and how to adjust the result.',
    focusKeyword: 'how to calculate tdee',
    h1: 'How to calculate your TDEE (maintenance calories)',
    published: '2026-10-21', updated: '2026-10-21',
    tools: ['tdee-calculator', 'bmr-calculator', 'macro-calculator'],
    summary: 'TDEE = BMR × activity factor. For a 35-year-old man, 80 kg and 178 cm: BMR (Mifflin-St Jeor) ≈ 1,743 kcal, and at a moderate activity factor of 1.55 his TDEE is about 2,700 kcal a day.',
    body: [
      { h2: 'What TDEE means', html: `<p><strong>Total daily energy expenditure</strong> is an estimate of the calories you burn in a day: your basal metabolic rate (BMR — energy to keep you alive at rest), plus everything you do on top. Eating around your TDEE keeps weight roughly stable, which is why it is also called maintenance calories.</p>` },
      { h2: 'Step 1: work out your BMR', html: `<p>The Mifflin-St Jeor equation is the most widely used today:</p>
<p class="formula">Men: 10 × weight (kg) + 6.25 × height (cm) − 5 × age + 5</p>
<p class="formula">Women: 10 × weight (kg) + 6.25 × height (cm) − 5 × age − 161</p>
<p>Example: a 35-year-old man, 80 kg, 178 cm → 800 + 1,112.5 − 175 + 5 = <strong>1,743 kcal</strong>. A 35-year-old woman, 65 kg, 165 cm → 650 + 1,031 − 175 − 161 = <strong>1,345 kcal</strong>. The ${L('bmr-calculator', 'BMR calculator')} does this in pounds and inches too.</p>` },
      { h2: 'Step 2: multiply by your activity level', html: `${table(['Activity level', 'Factor', 'Man in example', 'Woman in example'], [['Sedentary (desk job, little exercise)', '1.2', '2,091', '1,614'], ['Light (exercise 1–3 days/week)', '1.375', '2,396', '1,850'], ['Moderate (3–5 days/week)', '1.55', '2,701', '2,085'], ['Very active (6–7 days/week)', '1.725', '3,006', '2,321']])}
<p>Most people overestimate their activity. If you are unsure between two levels, start with the lower one. The ${L('tdee-calculator', 'TDEE calculator')} shows your number and the working.</p>` },
      { h2: 'Step 3: check it against real life', html: `<p>Any formula is an estimate — individual metabolism can differ by a few hundred calories. Track your intake and weight for two to three weeks: if your weight is stable, that intake is your real maintenance. Adjust from there rather than trusting the formula to the last calorie.</p>
<p>For a goal, many guidelines suggest a modest adjustment of a few hundred calories a day and slow, steady change. The ${L('macro-calculator', 'macro calculator')} splits a calorie target into protein, carbs and fat.</p>
<p class="text-sm text-muted">Estimates for healthy adults, not medical advice. Talk to a doctor or registered dietitian before major diet changes, especially if you are pregnant or have a health condition.</p>` },
    ],
    faqs: [
      { q: 'What is the formula for TDEE?', a: 'TDEE = BMR × activity factor, where the factor ranges from 1.2 (sedentary) to about 1.9 (very physical job plus training).' },
      { q: 'Is TDEE the same as BMR?', a: 'No. BMR is energy at complete rest; TDEE adds daily movement and exercise, so it is always higher.' },
      { q: 'How accurate is a TDEE calculator?', a: 'It is a starting estimate, often within about 10% for most people. Your weight trend over a few weeks is the real test.' },
    ],
  },
  {
    slug: 'how-much-electricity-does-a-dishwasher-use',
    title: 'How Much Electricity Does a Dishwasher Use?',
    metaDescription: 'How much electricity does a dishwasher use per cycle, month and year? Typical kWh, what each load costs, and how eco mode and air-dry cut the bill.',
    focusKeyword: 'how much electricity does a dishwasher use',
    h1: 'How much electricity does a dishwasher use?',
    published: '2026-10-22', updated: '2026-10-22',
    tools: ['electricity-cost-calculator/dishwasher', 'electricity-cost-calculator/water-heater', 'electricity-cost-calculator/washing-machine'],
    summary: 'A typical dishwasher uses about 1–1.5 kWh per normal cycle. At $0.17/kWh that is roughly 17–26¢ a load — about $4 a month if you run it five times a week.',
    body: [
      { h2: 'kWh per cycle', html: `<p>A dishwasher’s heating element is rated around 1,200–2,400 W, but it only runs for part of the cycle: to heat the wash water and, if you choose it, to dry the dishes. The motor and pump use far less. That is why a full one- to two-hour programme usually adds up to about <strong>1–1.5 kWh</strong>.</p>
<p>In the US, the yellow EnergyGuide label lists estimated yearly kWh, based on a standard number of loads a year (215 in the test). Divide the yearly figure by 215 for a per-cycle estimate — 270 kWh a year works out to about 1.26 kWh per load.</p>` },
      { h2: 'What each load costs', html: `<p class="formula">Cost per load = kWh per cycle × price per kWh</p>
${table(['Energy per cycle', 'Per load', 'Per month (30 loads)', 'Per year (365 loads)'], [['1.0 kWh', '$0.17', '$5.10', '$62'], ['1.3 kWh', '$0.22', '$6.63', '$81'], ['1.5 kWh', '$0.26', '$7.65', '$93']])}
<p>All at $0.17/kWh. If you know the wattage and cycle length instead, the ${L('electricity-cost-calculator/dishwasher', 'dishwasher electricity cost calculator')} estimates cost per cycle, month and year — the default 1,800 W, one-hour cycle at a 60% average load comes to about 1.1 kWh, or 18¢.</p>` },
      { h2: 'Where the energy goes', html: `<ul><li><strong>Heating water</strong> is the biggest share. Most dishwashers heat their own water internally; if yours fills with hot water from the tap, part of the cost moves to your ${L('electricity-cost-calculator/water-heater', 'water heater')}.</li><li><strong>Heated dry</strong> runs the element again at the end of the cycle. Air-dry or “no heat” options skip it.</li><li><strong>Pump and motor</strong> use a small, steady amount for the whole cycle.</li></ul>` },
      { h2: 'How to use less', html: `<ul><li><strong>Run full loads.</strong> A half-empty machine uses nearly the same energy.</li><li><strong>Use eco mode.</strong> It runs longer but at a lower temperature, which usually uses less energy overall.</li><li><strong>Turn off heated dry</strong> or open the door at the end and let the dishes air-dry.</li><li><strong>Skip the pre-rinse</strong> under hot water — scrape plates instead. Modern detergents handle the rest.</li><li><strong>Run it off-peak</strong> if your tariff is cheaper at night.</li></ul>
<p>The same habits apply to laundry: most of a ${L('electricity-cost-calculator/washing-machine', 'washing machine’s running cost')} is heating water too.</p>` },
    ],
    faqs: [
      { q: 'How many kWh does a dishwasher use per load?', a: 'Usually about 1–1.5 kWh for a normal cycle, less on eco programmes and without heated dry.' },
      { q: 'Does a dishwasher use a lot of electricity?', a: 'Not much: at five loads a week and 1.08 kWh per cycle, it is about $4 a month at $0.17/kWh.' },
      { q: 'Is it cheaper to run a dishwasher at night?', a: 'Only if your electricity tariff is cheaper at night. The energy used is the same; the price per kWh changes.' },
    ],
  },
  {
    slug: 'how-to-calculate-days-between-two-dates',
    title: 'How to Calculate Days Between Two Dates (+ Excel)',
    metaDescription: 'How to calculate days between two dates by hand or in Excel and Google Sheets: inclusive vs exclusive counts, weekdays, leap years and DATEDIF.',
    focusKeyword: 'calculate days between two dates',
    h1: 'How to calculate the days between two dates',
    published: '2026-10-29', updated: '2026-10-29',
    tools: ['date-difference-calculator', 'age-calculator', 'unix-timestamp-converter'],
    summary: 'Subtract the start date from the end date. That standard count leaves out the end date, so 1 June to 5 June is 4 days; add 1 if both the first and last day should count (5 days). In Excel or Google Sheets, =B2-A2 or =DAYS(B2,A2) gives the same standard count.',
    body: [
      { h2: 'The basic method', html: `<p>The number of days between two dates is simply the <strong>end date minus the start date</strong>. Doing that by hand is easiest in three pieces:</p>
<ol><li>Count the days left in the start month after the start date.</li><li>Add the full lengths of every month in between.</li><li>Add the day number of the end date.</li></ol>
<p><strong>Example: 14 March to 2 June 2026.</strong> March has 31 days, so 31 − 14 = 17 days remain after the 14th. April adds 30 and May adds 31. Then 2 days of June. Total: 17 + 30 + 31 + 2 = <strong>80 days</strong> — or 11 weeks and 3 days.</p>
<p>The month lengths are the part people get wrong. The knuckle trick still works: make two fists, and every knuckle is a 31-day month, every dip between knuckles a shorter one (January on the first knuckle, February in the first dip, and so on, with July and August both landing on knuckles).</p>
${table(['Days in the month', 'Months'], [['31', 'January, March, May, July, August, October, December'], ['30', 'April, June, September, November'], ['28 or 29', 'February (29 in a leap year)']])}
<p>The ${L('date-difference-calculator', 'days between dates calculator')} does this from the real calendar, so you never have to count months yourself.</p>` },
      { h2: 'Inclusive or exclusive: should you count the end date?', html: `<p>This is the question behind most “off by one” mistakes. Subtraction gives the <strong>exclusive</strong> count — the time that passes from one date to the other. From Monday to Friday, four days pass, so the answer is 4.</p>
<p>Sometimes both the first and the last day are part of what you are counting: a festival that runs 1–5 June, a five-day course, or leave that starts and ends on given days. Then you want the <strong>inclusive</strong> count, which is the exclusive count + 1.</p>
${table(['Situation', 'Example', 'Count', 'Days'], [['Time between two dates', '1 Jun → 5 Jun', 'Exclusive', '4'], ['An event on every day of a range', 'Festival 1–5 Jun', 'Inclusive', '5'], ['Hotel stay', 'Check in 1 Jun, out 5 Jun', 'Nights (exclusive)', '4'], ['Whole calendar year', '1 Jan → 31 Dec 2026', 'Inclusive', '365'], ['Countdown', 'Today → 25 Dec', 'Exclusive', 'Days still to go']])}
<p>A useful test: if the start and end were the same day, would you say 0 days or 1 day? Zero means exclusive; one means inclusive. Contracts and official deadlines can define this precisely, so for anything legal or financial check the wording rather than assuming.</p>` },
      { h2: 'Counting weekdays and working days', html: `<p>Weekdays are harder to do in your head, because they depend on which day of the week the range starts on. A reliable shortcut: every full 7-day week contains exactly 5 weekdays. Count the full weeks, multiply by 5, then count the leftover days one by one.</p>
<p><strong>Example: Monday 2 November to Friday 27 November 2026, both days included.</strong> That is 26 calendar days: 3 full weeks (15 weekdays) plus 5 leftover days, Monday 23 to Friday 27, which are all weekdays. Total: <strong>20 weekdays</strong>. US Thanksgiving falls on Thursday 26 November in 2026, so a US office would have <strong>19 working days</strong> in that period.</p>
<p>Public holidays differ by country and region, which is why most calculators — including ours — count Monday to Friday and leave holidays for you to subtract. With “include end date” switched on, the ${L('date-difference-calculator', 'date difference calculator')} counts weekdays the same way as Excel’s NETWORKDAYS.</p>` },
      { h2: 'Days between dates in Excel and Google Sheets', html: `<p>Spreadsheets store dates as serial numbers (whole days counted from a fixed starting date), so the difference between two dates is just a subtraction. With the start date in A2 and the end date in B2:</p>
${table(['Formula', 'What it returns', '14 Mar → 2 Jun 2026'], [['=B2-A2', 'Days, end date excluded', '80'], ['=DAYS(B2,A2)', 'Same, end date first', '80'], ['=B2-A2+1', 'Days, both dates included', '81'], ['=DATEDIF(A2,B2,"m")', 'Complete months', '2'], ['=DATEDIF(A2,B2,"md")', 'Days left over after whole months', '19'], ['=NETWORKDAYS(A2,B2)', 'Mon–Fri, both dates included', '57'], ['=NETWORKDAYS(A2,B2,H2:H10)', 'Same, minus holidays listed in H2:H10', '—']])}
<p>A few things to watch:</p>
<ul><li>If =B2-A2 shows a date instead of a number, change the cell format to <em>Number</em> or <em>General</em>.</li><li>DATEDIF needs the earlier date first, otherwise it returns an error. Microsoft also notes that the "md" unit can give wrong results in some cases, so double-check month-and-day answers that look odd.</li><li>NETWORKDAYS.INTL lets you choose a different weekend, such as Friday–Saturday.</li><li>Dates typed as text (for example pasted from another system) will not subtract. Convert them with DATEVALUE first.</li></ul>` },
      { h2: 'Leap years and longer ranges', html: `<p>A leap year has 366 days because February gets a 29th day. The rule: a year divisible by 4 is a leap year, except century years, which must also be divisible by 400. So 2028 is a leap year, 2100 will not be, and 2000 was.</p>
<p>For ranges that cross a February, this matters: 1 February to 1 March is 28 days in 2027 but 29 days in 2028. Counting by hand across several years, the safest approach is to count whole years first (365 or 366 each), then handle the remaining part with the month method above.</p>
<p>If you need someone’s exact age rather than a raw day count, the ${L('age-calculator', 'age calculator')} gives years, months and days. For time stamps from software and logs, the ${L('unix-timestamp-converter', 'Unix timestamp converter')} turns seconds since 1970 into dates you can compare.</p>` },
      { h2: 'Adding days to a date', html: `<p>The reverse question — “what date is 90 days from now?” — uses the same arithmetic. Add the days month by month: from 29 October 2026, 90 days later is <strong>Wednesday 27 January 2027</strong> (2 days to the end of October, 30 in November, 31 in December, 27 into January).</p>
<p>In a spreadsheet, =A2+90 does it, and =WORKDAY(A2,10) gives the date 10 working days later. To express how far through a period you are, divide the days passed by the total length: 29 October is 301 days after 1 January in a 365-day year, which is 82.5% of the year — the same method as any ${L('blog/how-to-calculate-percentage-increase', 'percentage calculation')}.</p>` },
    ],
    faqs: [
      { q: 'How do I calculate the number of days between two dates?', a: 'Subtract the start date from the end date. By hand, count the days left in the first month, add the full months in between, then add the day number of the end date. Add 1 if both dates should be counted.' },
      { q: 'Does “days between” include the start and end date?', a: 'The standard count includes the start but not the end, so Monday to Friday is 4 days. If both days count, as with an event running Monday to Friday, add 1 for 5 days.' },
      { q: 'What is the Excel formula for days between two dates?', a: 'Use =B2-A2 or =DAYS(B2,A2) for calendar days, and =NETWORKDAYS(A2,B2) for weekdays with both dates included. Add a range of holiday dates as a third argument to exclude them.' },
    ],
  },
  {
    slug: 'how-much-flooring-do-i-need',
    title: 'How Much Flooring Do I Need? Square Feet, Boxes & Cost',
    metaDescription: 'How much flooring do I need: measure the area, add 5–15% waste for your layout, round up to whole boxes and price it. Worked examples and tables.',
    focusKeyword: 'how much flooring do i need',
    h1: 'How much flooring do I need?',
    published: '2026-10-30', updated: '2026-10-30',
    tools: ['flooring-calculator', 'tile-calculator', 'paint-calculator'],
    summary: 'Multiply the length by the width of each room to get square feet, add the areas together, then add about 10% for cuts and waste (5–7% for a plain rectangle, 15% or more for diagonal or herringbone). Divide by the coverage on the box and round up. A 15 × 12 ft room needs 198 sq ft with 10% waste — 10 boxes of 20 sq ft.',
    body: [
      { h2: 'The four-step method', html: `<p>Flooring is sold by the <strong>box</strong>, but every box is labelled with the area it covers, so the whole job comes down to square footage. Work through it in this order:</p>
<ol><li><strong>Measure</strong> each room (length × width) in feet, at the widest points, and add the areas together.</li><li><strong>Add waste</strong> for cutting, offcuts that are too short to reuse, and the odd damaged board — usually 10%.</li><li><strong>Divide by the box coverage</strong> printed on the packaging and <strong>round up</strong> to a whole box.</li><li><strong>Price it</strong> using the area you actually buy (boxes × coverage), not the room area.</li></ol>
<p><strong>Example:</strong> a 15 ft × 12 ft living room is 180 sq ft. With 10% waste that is 180 × 1.10 = 198 sq ft. At 20 sq ft per box, 198 ÷ 20 = 9.9, so you buy <strong>10 boxes</strong> (200 sq ft).</p>
<p>The ${L('flooring-calculator', 'flooring calculator')} runs these four steps at once and works in square feet or square metres.</p>` },
      { h2: 'Measuring rooms that are not rectangles', html: `<p>Very few floors are a single neat rectangle. Split the floor into rectangles, work out each one and add them up. Include every area that will get the same floor: closets, the space under a built-in desk if it is open, and the doorway up to the middle of the door when the closed door sits over the new floor.</p>
<p><strong>Example: an L-shaped room.</strong> The main part is 15 × 12 ft = 180 sq ft, and an alcove off one side is 6 × 5 ft = 30 sq ft. Total: <strong>210 sq ft</strong>.</p>
<p>A few habits that save a second trip to the store:</p>
<ul><li>Measure to the wall, not to the skirting board — the gap at the edge is hidden by trim, but the boards still run under where you measured.</li><li>Round each measurement up to the next half foot rather than down.</li><li>Do not subtract kitchen islands or fitted cabinets unless you are sure the floor will stop at them; many floating floors cannot go under heavy fixed units, but it is easier to have a spare box than to be one short.</li><li>Sketch the room with the measurements on paper — it makes the rectangles obvious and gives you something to check against at the store.</li></ul>` },
      { h2: 'How much extra flooring to buy', html: `<p>The waste allowance depends mostly on the <strong>layout</strong> and how many corners and doorways the room has. Every row ends in a cut, and the offcut from one row can only start the next row if it is long enough for the stagger the manufacturer asks for.</p>
${table(['Layout or room', 'Typical waste', '210 sq ft room becomes'], [['Simple rectangle, straight boards', '5–7%', '221–225 sq ft'], ['Most rooms (a few corners, a doorway or two)', '10%', '231 sq ft'], ['Diagonal layout or many angles', '15%', '242 sq ft'], ['Herringbone or chevron', '15–20%', '242–252 sq ft']])}
<p>Two more reasons to stay at 10% or above for most jobs:</p>
<ul><li><strong>Batches differ.</strong> Colour and texture can vary between production runs, so buying a matching box later is not always possible.</li><li><strong>Spare boards are useful.</strong> A box left over after the job lets you replace a damaged plank years later with an exact match.</li></ul>
<p>Waste is just a percentage increase on the area, so the same arithmetic as any ${L('blog/how-to-calculate-percentage-increase', 'percentage increase')} applies: multiply by 1.10 for 10%, 1.15 for 15%.</p>` },
      { h2: 'From square feet to boxes', html: `<p>Box coverage varies a lot between products, even of the same type, because board width, length and thickness all change how many fit in a box. Always use the number on the label of the floor you are buying. Here is the same 210 sq ft room with 10% waste (231 sq ft) and different box sizes:</p>
${table(['Coverage per box', 'Boxes needed', 'Area you actually buy'], [['18.5 sq ft', 13, '240.5 sq ft'], ['20 sq ft', 12, '240 sq ft'], ['22.5 sq ft', 11, '247.5 sq ft'], ['25 sq ft', 10, '250 sq ft']])}
<p>Notice that rounding up to whole boxes already adds a little extra. With 20 sq ft boxes, the 210 sq ft room needs 12 boxes at both 5% and 10% waste, because 220.5 and 231 sq ft both round up to 240. So do not add an extra box on top “just in case” until you have checked what the rounding has already given you.</p>
<p>Some stores sell flooring by the square foot and let you buy part boxes; most do not. Many accept unopened boxes back, so check the return policy before deciding how tight to cut it.</p>` },
      { h2: 'What it will cost', html: `<p>Price your order on the boxes you buy. For the 210 sq ft room, 12 boxes of 20 sq ft is 240 sq ft, so the material cost at a few example prices per square foot is:</p>
${table(['Price per sq ft', 'Cost for 240 sq ft (12 boxes)'], [['$2.00', '$480'], ['$3.50', '$840'], ['$5.00', '$1,200'], ['$8.00', '$1,920']])}
<p>The floor itself is rarely the whole bill. Add:</p>
<ul><li><strong>Underlayment</strong>, if it is not pre-attached — buy it for the room area (210 sq ft), not the area with waste. At 100 sq ft per roll that is 3 rolls.</li><li><strong>Trim</strong>: skirting or quarter-round, and a transition strip at each doorway where the floor meets a different one.</li><li><strong>Installation</strong>, if you are not fitting it yourself — usually quoted per square foot, and often with extra for removing the old floor.</li></ul>
<p>Prices change by region and store, so treat the table as a way to set up your own sum rather than a guide to what flooring costs where you live.</p>` },
      { h2: 'Working in square metres', html: `<p>The method is identical in metric. A 4.5 m × 3.6 m bedroom is 16.2 m². With 10% waste that is 17.82 m². At 2.2 m² per pack, 17.82 ÷ 2.2 = 8.1, so you need <strong>9 packs</strong> (19.8 m²). At 25 per m², the packs cost 19.8 × 25 = <strong>495</strong> in your local currency.</p>
<p>If you have measured in feet and the product is labelled in metres (or the other way round), convert the area, not the lengths separately in your head: 1 m² = 10.764 sq ft. For individual lengths, the ${L('cm-to-inches', 'cm to inches converter')} helps.</p>
<p>Doing the bathroom or kitchen in tile instead? The ${L('tile-calculator', 'tile calculator')} uses the same area-plus-waste idea, counted in tiles. Repainting while the room is empty is the usual next job — the ${L('paint-calculator', 'paint calculator')} works out the gallons.</p>` },
    ],
    faqs: [
      { q: 'How do I calculate how much flooring I need?', a: 'Multiply the length by the width of each area in feet and add them up. Add 10% for waste (5–7% for simple rooms, 15% or more for diagonal or herringbone), then divide by the coverage per box and round up.' },
      { q: 'How much extra flooring should I buy for waste?', a: 'About 10% for most rooms. A plain rectangle with straight boards can manage 5–7%; diagonal, herringbone and rooms with many angles need 15–20%.' },
      { q: 'How many boxes of flooring do I need for 200 square feet?', a: 'With 10% waste you need 220 sq ft. That is 11 boxes at 20 sq ft per box, or 9 boxes at 25 sq ft per box (220 ÷ 25 = 8.8, rounded up).' },
    ],
  },
  {
    slug: 'how-many-tiles-do-i-need',
    title: 'How Many Tiles Do I Need? Floors, Walls, Boxes & Waste',
    metaDescription: 'How many tiles do I need: area ÷ tile size including the grout joint, plus 10–15% waste, rounded up to boxes. Tables for common tile sizes and examples.',
    focusKeyword: 'how many tiles do i need',
    h1: 'How many tiles do I need?',
    published: '2026-11-24', updated: '2026-11-24',
    tools: ['tile-calculator', 'flooring-calculator', 'paint-calculator'],
    summary: 'Work out the area in square feet, divide by the area one tile covers (including its grout joint), add 10% for cuts and breakage (15% for diagonal or herringbone) and round up to whole boxes. A 12 × 10 ft floor in 12 × 12 in tiles with a 1/8 in joint needs about 118 tiles, or 130 with 10% waste.',
    body: [
      { h2: 'The five-step method', html: `<p>Tiles are counted one by one but sold by the box, so the sum has five short steps:</p>
<ol><li><strong>Measure the area</strong> in feet (length × width). Split L-shaped floors and walls into rectangles and add them up.</li><li><strong>Find the area of one tile</strong>, adding the grout joint to each side: (tile length + joint) × (tile width + joint), in inches, then divide by 144 to get square feet.</li><li><strong>Divide</strong> the area by the tile area.</li><li><strong>Add waste</strong> — usually 10% — and round up to a whole tile.</li><li><strong>Divide by the tiles per box</strong> and round up again.</li></ol>
<p><strong>Example:</strong> a 12 × 10 ft kitchen is 120 sq ft. A 12 × 12 in tile with a 1/8 in joint covers 12.125 × 12.125 ÷ 144 = 1.021 sq ft. 120 ÷ 1.021 = 117.5 tiles. With 10% waste: 117.5 × 1.10 = 129.3, so you need <strong>130 tiles</strong>.</p>
<p>The ${L('tile-calculator', 'tile calculator')} does these steps for you in feet and inches or metres and centimetres, and adds boxes and cost if you enter them.</p>` },
      { h2: 'Tiles per square foot for common sizes', html: `<p>Once you know how many tiles one square foot takes, any area is a single multiplication. The figures below include the grout joint shown, before waste:</p>
${table(['Tile size', 'Joint', 'Tiles per sq ft', 'Tiles per 100 sq ft'], [['3 × 6 in (subway)', '1/16 in', '7.76', 776], ['4 × 4 in', '1/8 in', '8.46', 846], ['6 × 6 in', '1/8 in', '3.84', 384], ['12 × 12 in', '1/8 in', '0.98', 98], ['6 × 24 in (plank)', '1/8 in', '0.97', 98], ['12 × 24 in', '1/8 in', '0.49', 49], ['18 × 18 in', '1/8 in', '0.44', 44], ['24 × 24 in', '1/8 in', '0.25', 25]])}
<p>The joint makes the biggest difference with small tiles. A 4 × 4 in tile with no gap would be exactly 9 per square foot; with a 1/8 in joint it is 8.46, about 6% fewer. For a 12 × 12 in tile the joint saves only about 2%, so in the kitchen example ignoring it gives 132 tiles instead of 130 — harmless, just a couple of spares.</p>
<p>Tile sizes are nominal. A “12 × 12” tile may measure 11.8 in, so check the actual size on the box when you want an exact count, especially for large orders of small tiles.</p>` },
      { h2: 'How much extra tile to buy', html: `<p>Every row that meets a wall, a doorway or a toilet flange ends in a cut, and some offcuts are too small to use. Tiles also crack when cut or dropped. The waste allowance covers both, and it depends mostly on the pattern:</p>
${table(['Layout', 'Waste', '120 sq ft in 12 × 24 in tiles'], [['Straight lay, simple room', '5–10%', '63–65 tiles'], ['Brick or offset pattern', '10%', '65 tiles'], ['Diagonal (45°) or herringbone', '15%', '68 tiles'], ['Large tiles in a small, busy room', '20%', '71 tiles']])}
<p>Without waste the same floor needs 59.1 tiles, so the difference between 5% and 20% is eight tiles — often a single box. Adding waste is a simple percentage increase: multiply by 1.10 for 10% or 1.15 for 15%, the same arithmetic as in our guide to ${L('blog/how-to-calculate-percentage-increase', 'calculating a percentage increase')}.</p>
<p>Keep the leftover tiles. Tiles from a later production run often differ slightly in shade, so a few spares from the original lot are the easiest way to repair a cracked tile years later.</p>` },
      { h2: 'Wall tiles: backsplashes and showers', html: `<p>Walls work exactly like floors: measure each wall as width × height of the tiled part only.</p>
<p><strong>Kitchen backsplash.</strong> A run of counter 15 ft long, tiled 18 in (1.5 ft) up to the wall cabinets, is 15 × 1.5 = 22.5 sq ft. In 3 × 6 in subway tile with a 1/16 in joint, each tile covers 0.129 sq ft, so 22.5 ÷ 0.129 = 174.5 tiles, and <strong>192 tiles</strong> with 10% waste. Leave the outlets in the count — the cut-outs produce waste, not savings.</p>
<p><strong>Tub surround.</strong> A standard 5 ft tub has a back wall 5 ft wide and two end walls about 2.5 ft wide. Tiled 6 ft high, that is (5 + 2.5 + 2.5) × 6 = 60 sq ft. In 12 × 24 in tiles: 60 ÷ 2.03 = 29.5 tiles, and with 15% waste for the cuts around the valve, niche and corners, <strong>34 tiles</strong>.</p>
<p>Subtract a window or a doorway only if it is large; small openings create as many cuts as they save. Trim pieces such as bullnose or edge profiles are sold by the linear foot, so measure the edges separately.</p>` },
      { h2: 'From tiles to boxes and cost', html: `<p>Box sizes vary by product, so use the count on the label. For the kitchen floor (130 tiles of 12 × 12 in), with 15 tiles in a box: 130 ÷ 15 = 8.7, so you buy <strong>9 boxes</strong>, which is 135 tiles or 135 sq ft.</p>
<p>Price the order on what you actually buy, not on the room area:</p>
${table(['Tile price per sq ft', 'Cost of 9 boxes (135 sq ft)'], [['$1.50', '$202.50'], ['$3.00', '$405'], ['$5.00', '$675'], ['$8.00', '$1,080']])}
<p>The tile is only part of the bill. Thinset mortar, grout, spacers, backer board or an uncoupling membrane, and edge trim are all extra, and each product lists its own coverage on the bag or roll. Installation is usually quoted per square foot. Prices vary by store and region, so use the table to set up your own sum.</p>
<p>Laying planks or vinyl in the next room instead? Our guide to ${L('blog/how-much-flooring-do-i-need', 'how much flooring you need')} uses the same area-plus-waste method, counted in boxes of square feet.</p>` },
      { h2: 'Working in square metres', html: `<p>In metric, measure in metres and the tile in centimetres. A 2.4 × 1.8 m bathroom floor is 4.32 m². A 30 × 30 cm tile with a 3 mm joint covers 0.303 × 0.303 = 0.0918 m², so 4.32 ÷ 0.0918 = 47.1 tiles and <strong>52 tiles</strong> with 10% waste. In packs of 11 that is 5 packs.</p>
<p>The same floor in 60 × 60 cm tiles needs 4.32 ÷ 0.364 = 11.9 tiles, or <strong>14</strong> with waste — 4 packs of 4. Large tiles cut the count but not the waste: each cut piece is bigger, so add 15% in a small room.</p>
<p>As a quick check, a square metre takes about 10.9 tiles of 30 × 30 cm or 2.75 tiles of 60 × 60 cm with a 3 mm joint. Mixing units? The ${L('cm-to-inches', 'cm to inches converter')} helps with tile sizes. Repainting the walls once the tiling is done? The ${L('paint-calculator', 'paint calculator')} works out the gallons or litres.</p>` },
    ],
    faqs: [
      { q: 'How do I calculate how many tiles I need?', a: 'Multiply the length by the width of the area, divide by the area of one tile including the grout joint, then add 10% for waste (15% for diagonal or herringbone). Round up to whole tiles and then to whole boxes.' },
      { q: 'How many 12 × 12 tiles do I need for 100 square feet?', a: 'About 98 tiles with a 1/8 in grout joint, or 100 if you ignore the joint. With 10% waste, buy 108 tiles.' },
      { q: 'How much extra tile should I buy?', a: 'Add 10% for a straight or offset layout, 15% for diagonal or herringbone, and up to 20% for large tiles in a small room with many cuts. Keep the spare tiles for future repairs.' },
    ],
  },
  {
    slug: 'how-much-paint-do-i-need',
    title: 'How Much Paint Do I Need? Gallons for Walls & Ceilings',
    metaDescription: 'How much paint do I need: wall area minus doors and windows, times coats, divided by coverage. Gallons for common room sizes, ceilings, trim and litres.',
    focusKeyword: 'how much paint do i need',
    h1: 'How much paint do I need?',
    published: '2026-11-25', updated: '2026-11-25',
    tools: ['paint-calculator', 'flooring-calculator', 'tile-calculator'],
    summary: 'Add up the wall lengths, multiply by the wall height, subtract about 21 sq ft per door and 15 sq ft per window, multiply by the number of coats and divide by the coverage on the can (about 350 sq ft per gallon). A 12 × 12 ft room with 8 ft walls, one door and one window needs about 2 gallons for two coats.',
    body: [
      { h2: 'The four-step method', html: `<p>Paint is bought by the can, but every can tells you how much area it covers per coat, so the job comes down to working out the area you are painting:</p>
<ol><li><strong>Measure the walls.</strong> Add the lengths of all the walls (the perimeter of the room) and multiply by the wall height, in feet.</li><li><strong>Subtract the openings.</strong> Take off about 21 sq ft for each standard door and 15 sq ft for each window.</li><li><strong>Multiply by the number of coats</strong> — two for a colour change or fresh walls.</li><li><strong>Divide by the coverage</strong> printed on the can. About 350 sq ft per US gallon is a fair figure for smooth, sound walls.</li></ol>
<p><strong>Example:</strong> a 12 × 12 ft bedroom with 8 ft walls has a perimeter of 48 ft, so the walls are 48 × 8 = 384 sq ft. Take off one door and one window: 384 − 21 − 15 = 348 sq ft. Two coats is 696 sq ft of painting, and 696 ÷ 350 = 1.99, so <strong>2 gallons</strong> does the walls.</p>
<p>The ${L('paint-calculator', 'paint calculator')} runs the same steps in feet or metres, and adds the ceiling if you tick it.</p>` },
      { h2: 'Paint for common room sizes', html: `<p>Here is the same sum for a few typical rooms, with 8 ft walls, two coats and 350 sq ft per gallon. “To buy” rounds up to the cans you can actually get, using a quart (a quarter gallon) where it is enough to close the gap:</p>
${table(['Room', 'Doors / windows', 'Wall area to paint', 'Gallons (2 coats)', 'To buy'], [['10 × 10 ft', '1 / 1', '284 sq ft', '1.62', '2 gallons'], ['12 × 12 ft', '1 / 1', '348 sq ft', '1.99', '2 gallons'], ['14 × 12 ft', '1 / 2', '365 sq ft', '2.09', '2 gallons + 1 quart'], ['16 × 12 ft', '1 / 2', '397 sq ft', '2.27', '3 gallons'], ['20 × 15 ft', '2 / 3', '473 sq ft', '2.70', '3 gallons']])}
<p>Ceiling height matters more than most people expect. The 12 × 12 ft room with 9 ft walls has 396 sq ft to paint instead of 348 and needs 2.26 gallons — one extra foot of height adds 48 sq ft, the same as the perimeter.</p>
<p>The figures assume one colour on every wall. For an accent wall, work it out on its own: a 12 ft wall at 8 ft high is 96 sq ft, or 192 sq ft for two coats, so a single gallon is plenty and a quart (about 87 sq ft per coat) is not.</p>` },
      { h2: 'How far a gallon really goes', html: `<p>The coverage on the label is measured on smooth, primed, non-porous surfaces. Real walls are often rougher or thirstier, and the coverage you get can drop by a quarter or more. This is how the 348 sq ft bedroom changes with the surface:</p>
${table(['Surface', 'Coverage per gallon', 'Gallons for 348 sq ft, 2 coats'], [['Smooth, previously painted', '400 sq ft', '1.74'], ['Typical walls (label figure)', '350 sq ft', '1.99'], ['Light texture, patched areas', '300 sq ft', '2.32'], ['Heavy texture, bare plaster, rough wood', '250 sq ft', '2.78']])}
<p>Rollers with a thicker nap hold more paint for textured walls, which also lowers the coverage. If you are unsure, use 300 sq ft per gallon for planning; any paint you do not open can usually be returned, and a part-used can is useful for touch-ups.</p>
<p>In metric, the label usually gives 10–12 m² per litre per coat. Use the lower number unless the walls are smooth and already painted.</p>` },
      { h2: 'Ceilings, trim and doors', html: `<p><strong>Ceilings</strong> are just length × width. The 12 × 12 ft room has a 144 sq ft ceiling, which is 288 sq ft for two coats, or 0.82 gallons — buy one gallon. Ceiling paint often lists slightly lower coverage than wall paint because it is thicker, so check the can.</p>
<p><strong>Trim</strong> is usually painted in a different sheen, so it needs its own can. Estimate it as length × height in feet:</p>
<ul><li>Baseboard: 48 ft of 5 in board is 48 × 5 ÷ 12 = 20 sq ft.</li><li>Door casing: about 17 ft of 3.5 in casing, roughly 5 sq ft per side.</li><li>Window casing: about 14 ft of 3.5 in casing, roughly 4 sq ft.</li></ul>
<p>That is about 29 sq ft, or 58 sq ft for two coats, so <strong>one quart</strong> covers the trim of a typical bedroom. Painting the door itself as well adds about 21 sq ft per side per coat; doing both sides with two coats is 84 sq ft, which takes the total to about 142 sq ft — more than one quart covers — so buy two quarts, or a gallon if you are doing several doors.</p>` },
      { h2: 'Primer and the number of coats', html: `<p><strong>One coat</strong> is enough only when you are refreshing the same colour with a good paint over sound walls. <strong>Two coats</strong> is the normal plan for any colour change and gives the even finish the manufacturer’s colour card shows. Plan on <strong>three</strong> when going from a dark colour to a light one without primer, or when using some bright reds and yellows that cover poorly.</p>
<p>Use a <strong>primer</strong> on new drywall, fresh plaster, bare wood, water stains, or when making a big jump in colour. Count primer as its own coat with its own coverage figure from its label, and then usually two coats of paint on top. For the 348 sq ft bedroom, one coat of primer at 300 sq ft per gallon is 1.16 gallons, so you would buy primer separately — two gallons, or one gallon and a quart.</p>
<p>“Paint and primer in one” products still need two coats on bare surfaces; they save a step on previously painted walls, not on new drywall.</p>` },
      { h2: 'Buying the right cans, and working in litres', html: `<p>Paint usually comes in quarts, gallons and 5-gallon buckets. A quart costs more per gallon than a gallon can, so it only makes sense to close a small gap. If you need more than about four gallons of one colour, a 5-gallon bucket is normally cheaper, and it also avoids small colour differences between cans. If you do buy several gallons, mix them together in a bucket before you start (painters call this “boxing” the paint) so every wall matches.</p>
<p><strong>In metric</strong>, measure in metres. A 4 × 3.5 m room with 2.5 m walls has a perimeter of 15 m, so the walls are 37.5 m². Subtract a door (about 1.9 m²) and a window (about 1.4 m²) to get 34.2 m². Two coats at 10 m² per litre is 6.84 litres — <strong>a 5 litre and a 2.5 litre tin</strong> (7.5 litres). The ceiling is 14 m², which is 2.8 litres for two coats, so a 2.5 litre tin is not quite enough and a second small tin or a 5 litre tin is needed.</p>
<p>Painting is often one part of a bigger refresh. If the floor is next, our guide to ${L('blog/how-much-flooring-do-i-need', 'how much flooring you need')} uses the same measure-and-round-up approach, and so does the guide to ${L('blog/how-many-tiles-do-i-need', 'how many tiles you need')} for a kitchen or bathroom.</p>` },
    ],
    faqs: [
      { q: 'How much paint do I need for a 12 × 12 room?', a: 'With 8 ft walls, one door and one window, the walls are about 348 sq ft. Two coats at 350 sq ft per gallon is 1.99 gallons, so buy 2 gallons. Add one more gallon if you are painting the ceiling.' },
      { q: 'How many square feet does a gallon of paint cover?', a: 'Most interior paint covers 350–400 sq ft per gallon per coat on smooth, primed walls. Textured, patched or porous walls can bring that down to 250–300 sq ft.' },
      { q: 'How many gallons of paint do I need for 1,000 square feet?', a: 'For 1,000 sq ft of wall with two coats, you are painting 2,000 sq ft. At 350 sq ft per gallon that is 5.7 gallons, so buy 6 gallons, or a 5-gallon bucket plus one gallon.' },
    ],
  },
  {
    slug: 'how-much-concrete-do-i-need',
    title: 'How Much Concrete Do I Need? Slab Bags vs Cubic Yards',
    metaDescription: 'How much concrete do I need for a slab: length × width × thickness in cubic yards, plus 80 lb and 60 lb bag counts for common slab sizes and thicknesses.',
    focusKeyword: 'how much concrete do i need',
    h1: 'How much concrete do I need for a slab?',
    published: '2026-11-26', updated: '2026-11-26',
    tools: ['concrete-calculator', 'gravel-calculator'],
    summary: 'Multiply length × width in feet by the thickness in inches ÷ 12 to get cubic feet, then divide by 27 for cubic yards and add 10% extra. A 10 × 10 ft slab 4 inches thick is 33.3 cu ft, or 1.23 cubic yards — about 1.36 yards with extra, which is 62 bags of 80 lb premix or 82 bags of 60 lb.',
    body: [
      { h2: 'The slab formula', html: `<p>Concrete is ordered by volume, so every slab, patio or shed base comes down to one sum:</p>
<ol><li><strong>Volume in cubic feet</strong> = length (ft) × width (ft) × thickness (in) ÷ 12.</li><li><strong>Cubic yards</strong> = cubic feet ÷ 27, because a cubic yard is 3 × 3 × 3 ft.</li><li><strong>Add extra</strong> — 10% is a safe default — for an uneven base, forms that bow slightly and what stays in the mixer or wheelbarrow.</li><li><strong>Bags</strong> = cubic feet (with the extra) ÷ the yield printed on the bag, rounded up.</li></ol>
<p><strong>Example:</strong> a 10 × 10 ft patio, 4 inches thick, is 10 × 10 × 4 ÷ 12 = 33.3 cu ft. That is 33.3 ÷ 27 = 1.23 cubic yards. With 10% extra it is 36.7 cu ft, or 1.36 cubic yards. At 0.60 cu ft per 80 lb bag, 36.7 ÷ 0.60 = 61.1, so you need <strong>62 bags</strong>.</p>
<p>The ${L('concrete-calculator', 'concrete calculator')} does the same steps in feet or metres and gives cubic yards, cubic metres and 80 lb, 60 lb and 25 kg bag counts at once.</p>` },
      { h2: 'How many bags make a cubic yard', html: `<p>Premix bags are sold by weight, but what matters is the volume of concrete each bag makes once mixed with water. The yields below are the typical figures printed on standard concrete mix; check your bag, as high-strength and fast-setting mixes can differ slightly.</p>
${table(['Bag size', 'Yield per bag', 'Bags per cubic yard', 'Bags per cubic metre'], [['40 lb', '0.30 cu ft', '90', 'about 118'], ['60 lb', '0.45 cu ft', '60', 'about 79'], ['80 lb', '0.60 cu ft', '45', 'about 59'], ['25 kg', 'about 0.012 m³', 'about 64', 'about 84']])}
<p>A cubic yard made from 80 lb bags means lifting 45 × 80 = 3,600 lb of dry mix. That is why most people stop using bags at around one cubic yard: beyond that, the mixing becomes the hardest part of the job, and each batch needs to join the last one before it starts to set.</p>` },
      { h2: 'Concrete for common slab sizes', html: `<p>Here is the sum for typical projects, with 10% extra included in the cubic yards to order and in the bag counts:</p>
${table(['Slab', 'Thickness', 'Exact volume', 'Order (with 10%)', '80 lb bags', '60 lb bags'], [['4 × 4 ft pad', '4 in', '5.3 cu ft', '0.22 yd³', 10, 14], ['10 × 10 ft patio', '4 in', '33.3 cu ft', '1.36 yd³', 62, 82], ['12 × 12 ft shed base', '4 in', '48 cu ft', '1.96 yd³', 89, 118], ['10 × 20 ft patio', '4 in', '66.7 cu ft', '2.72 yd³', 123, 163], ['12 × 24 ft parking pad', '5 in', '120 cu ft', '4.89 yd³', 220, 294], ['24 × 24 ft garage', '6 in', '288 cu ft', '11.73 yd³', 528, 704]])}
<p>A useful shortcut: at 4 inches thick, <strong>one cubic yard covers 81 sq ft</strong>. Divide the slab area by 81 and you have the cubic yards before the extra — 100 sq ft ÷ 81 = 1.23, matching the example above.</p>` },
      { h2: 'How thickness changes the amount', html: `<p>Thickness has a bigger effect than most people expect, because every extra inch adds the full area again. For the same 10 × 10 ft slab:</p>
${table(['Thickness', 'Typical use', 'Cubic yards (exact)', 'Area per cubic yard', '80 lb bags (with 10%)'], [['3.5 in', 'Light paths (the actual depth of a 2×4 form)', '1.08', '92.6 sq ft', 54], ['4 in', 'Patios, walkways, shed bases', '1.23', '81 sq ft', 62], ['5 in', 'Car parking pads', '1.54', '64.8 sq ft', 77], ['6 in', 'Driveways, garages, hot tub pads', '1.85', '54 sq ft', 92], ['8 in', 'Heavy vehicles, some footings', '2.47', '40.5 sq ft', 123]])}
<p>Going from 4 to 6 inches uses 50% more concrete. Follow local code or the shed, hot tub or garage maker’s instructions for thickness and reinforcement rather than thinning the slab to save bags.</p>
<p>Also measure the real depth of your forms. A 2×4 laid on edge is 3.5 inches, not 4, and a base that dips in the middle can add a quarter-inch or more across the whole slab — one more reason to keep the 10% extra.</p>` },
      { h2: 'Bags or ready-mix?', html: `<p>There is no single crossover point, but these rules of thumb hold for most jobs:</p>
<ul><li><strong>Under about 1 cubic yard</strong> (fence posts, small pads, steps): bags, mixed in a wheelbarrow or a rented drum mixer.</li><li><strong>About 1–2 cubic yards</strong>: either works. Bags mean 45–90 lifts of 80 lb and steady mixing; some suppliers rent a towable mixer trailer, and many ready-mix plants will deliver a small load for an extra short-load fee.</li><li><strong>More than about 2 cubic yards</strong>: order ready-mix. The whole slab is poured at once, so there are no weak joints between batches.</li></ul>
<p>Prices vary a lot by region, so compare the bag count × your local bag price with a delivered quote that includes any short-load and delivery fees. When ordering ready-mix, round up to the supplier’s increment (often a quarter or half yard) and tell them the slab size and thickness so they can check your number.</p>` },
      { h2: 'Metric, post holes and the gravel base', html: `<p><strong>In metric</strong>, work in metres: length × width × thickness in cm ÷ 100. A 3 × 3 m patio at 10 cm is 0.9 m³; with 10% extra it is 0.99 m³, or <strong>83 bags of 25 kg</strong> at about 0.012 m³ each. Ready-mix is ordered in cubic metres, usually in steps of 0.5 m³ or less.</p>
<p><strong>Post holes</strong> are cylinders: π × radius² × depth. A 10 in wide hole 3 ft deep is 3.14 × (5 ÷ 12)² × 3 = 1.64 cu ft. A 4×4 post (3.5 × 3.5 in) takes up about 0.26 cu ft, leaving 1.38 cu ft, which is 2.3 bags of 80 lb — so allow <strong>3 bags per post</strong>.</p>
<p><strong>The base:</strong> most slabs sit on about 4 inches of compacted gravel. For the 10 × 10 ft patio that is another 1.23 cubic yards of stone, or about 1.7 tons at 1.4 tons per yard — the ${L('gravel-calculator', 'gravel calculator')} converts it for you. Our guides to ${L('blog/how-many-tons-of-gravel-in-a-yard', 'how many tons of gravel are in a yard')} and ${L('blog/how-much-gravel-for-a-driveway', 'how much gravel a driveway needs')} explain the base layer in more detail.</p>` },
    ],
    faqs: [
      { q: 'How many bags of concrete do I need for a 10 × 10 slab?', a: 'At 4 inches thick, a 10 × 10 ft slab is 33.3 cu ft. With 10% extra that is 36.7 cu ft, so you need 62 bags of 80 lb (0.60 cu ft each) or 82 bags of 60 lb (0.45 cu ft each).' },
      { q: 'How many square feet does a yard of concrete cover?', a: 'One cubic yard covers 81 sq ft at 4 inches thick, 64.8 sq ft at 5 inches and 54 sq ft at 6 inches. Divide 324 by the thickness in inches to get the area for any depth.' },
      { q: 'How many 80 lb bags of concrete are in a yard?', a: 'About 45, because a cubic yard is 27 cu ft and each 80 lb bag makes about 0.60 cu ft. You need about 60 bags of 60 lb or 90 bags of 40 lb for the same yard.' },
    ],
  },
  {
    slug: 'how-much-does-it-cost-to-run-a-refrigerator',
    title: 'How Much Does It Cost to Run a Refrigerator?',
    metaDescription: 'How much does it cost to run a refrigerator per day, month and year? kWh by fridge type, the label method, old vs new fridges and easy savings.',
    focusKeyword: 'cost to run a refrigerator',
    h1: 'How much does it cost to run a refrigerator?',
    published: '2026-11-27', updated: '2026-11-27',
    tools: ['electricity-cost-calculator/refrigerator', 'electricity-cost-calculator/freezer', 'electricity-cost-calculator'],
    summary: 'A typical modern fridge-freezer uses about 400–650 kWh a year, which is $68–111 a year or roughly $6–9 a month at $0.17/kWh. A 150 W fridge whose compressor runs 35% of the time uses 1.26 kWh a day — about 21¢ a day, $6.50 a month and $78 a year.',
    body: [
      { h2: 'The quickest method: read the energy label', html: `<p>A fridge is the one appliance that never switches off, so its cost is easiest to work out per year. Most fridges sold in the US carry a yellow EnergyGuide label (other countries have similar energy labels) that states the estimated <strong>kWh per year</strong> under standard test conditions. Turn that into money with one sum:</p>
<p class="formula">Yearly cost = kWh per year × price per kWh</p>
<p><strong>Example:</strong> a label of 450 kWh/year at $0.17/kWh is 450 × 0.17 = <strong>$76.50 a year</strong>. Divide by 12 for about $6.38 a month, or by 365 for about 21¢ a day.</p>
<p>If the label is gone, look up the model number (usually on a sticker inside the fridge compartment) on the maker’s website or in an energy database. The label figure is a test-lab estimate; a fridge in a hot kitchen or one that is opened constantly will use somewhat more.</p>` },
      { h2: 'The watts method: compressor duty cycle', html: `<p>Without a label, start from the running wattage on the rating plate. The catch is that the compressor does not run all day — it switches on when the inside warms up and off when it reaches the set temperature. The share of time it runs is the <strong>duty cycle</strong>, commonly 30–40% in a room-temperature kitchen.</p>
<p class="formula">kWh per day = watts × 24 × duty cycle ÷ 1,000</p>
<p><strong>Example:</strong> a 150 W fridge running 35% of the time uses 150 × 24 × 0.35 ÷ 1,000 = 1.26 kWh a day. That is 1.26 × 365 = 460 kWh a year, and 460 × $0.17 = <strong>about $78 a year</strong>.</p>
${table(['Duty cycle', 'Where you might see it', 'kWh per year', 'Cost per year'], [['30%', 'Cool kitchen, door rarely opened', '394', '$67'], ['35%', 'Typical kitchen', '460', '$78'], ['40%', 'Warm kitchen, busy family', '526', '$89'], ['50%', 'Hot room or worn door seal', '657', '$112'], ['60%', 'Summer garage', '788', '$134']])}
<p>All for a 150 W fridge at $0.17/kWh. Don’t multiply the wattage by 24 hours at full power: that gives 1,314 kWh a year and overstates the cost almost threefold. The ${L('electricity-cost-calculator/refrigerator', 'refrigerator electricity cost calculator')} includes the duty cycle so the answer matches real use.</p>` },
      { h2: 'What different fridges cost to run', html: `<p>Size and layout matter more than brand. Freezer compartments, through-the-door ice and water dispensers and side-by-side designs all add to the yearly kWh. These are typical label figures for current models; yours may be higher or lower, so check its own label where you can.</p>
${table(['Fridge type', 'Typical kWh per year', 'kWh per day', 'Per month', 'Per year'], [['Mini fridge (3–4 cu ft)', '250', '0.68', '$3.54', '$42.50'], ['Top-freezer (18 cu ft)', '400', '1.10', '$5.67', '$68.00'], ['Top-freezer (21 cu ft)', '450', '1.23', '$6.38', '$76.50'], ['Bottom-freezer (22 cu ft)', '550', '1.51', '$7.79', '$93.50'], ['Side-by-side or French door (25–26 cu ft)', '650', '1.78', '$9.21', '$110.50'], ['20-year-old full-size fridge', 'about 1,100', '3.01', '$15.58', '$187.00']])}
<p>All at $0.17/kWh. Small mini fridges are not always the bargain they look: per cubic foot of space they often use more energy than a full-size model, because cheaper units have thinner insulation.</p>` },
      { h2: 'How your electricity rate changes the answer', html: `<p>Because a fridge runs every day of the year, your price per kWh has a big effect. For a 450 kWh/year fridge:</p>
${table(['Price per kWh', 'Per month', 'Per year'], [['$0.12', '$4.50', '$54.00'], ['$0.17', '$6.38', '$76.50'], ['$0.25', '$9.38', '$112.50'], ['$0.35', '$13.13', '$157.50']])}
<p>Find your rate on your bill: divide the energy charge by the kWh used, or use the all-in figure (total bill ÷ total kWh) if you want taxes and delivery charges included. On a time-of-use tariff, a fridge’s use is spread fairly evenly across the day, so a 24-hour average rate is a fair estimate.</p>` },
      { h2: 'Is it worth replacing an old fridge?', html: `<p>Fridges have become much more efficient, so a very old one can cost noticeably more. Swapping a 20-year-old fridge using about 1,100 kWh a year for a new 450 kWh model saves 650 kWh — about <strong>$110 a year</strong> at $0.17/kWh. A new fridge costing $900 would take around eight years to pay for itself on energy alone, so replacement usually makes sense when the old fridge is failing anyway, not just to save power.</p>
<p>The worst case is the old fridge moved to the garage as a “beer fridge”. It keeps using its full share of electricity — more in summer heat — on top of the new one in the kitchen. Unplugging a spare fridge you don’t really need is often the single biggest fridge saving.</p>
<p>To know rather than guess, plug the fridge into an inexpensive plug-in energy meter for a full week, then multiply the kWh by 52 for a yearly total. A week captures defrost cycles and busy days that a few hours would miss.</p>` },
      { h2: 'How to make a fridge cost less to run', html: `<ul><li><strong>Set sensible temperatures:</strong> about 37–40 °F (3–4 °C) for the fridge and 0 °F (−18 °C) for the freezer.</li><li><strong>Check the door seal:</strong> close the door on a sheet of paper; if it slides out easily, the gasket may need cleaning or replacing.</li><li><strong>Give it room to breathe:</strong> leave a gap behind and above so the coils can shed heat, and keep it away from the oven and direct sun.</li><li><strong>Vacuum the condenser coils</strong> (behind or under the fridge) once or twice a year.</li><li><strong>Let hot food cool</strong> a little before putting it in, and cover liquids to reduce frost.</li><li><strong>Defrost manual freezers</strong> before the ice builds up past about a quarter of an inch.</li></ul>
<p>A separate chest or upright freezer adds its own cost — size it with the ${L('electricity-cost-calculator/freezer', 'freezer electricity cost calculator')}. To see how the fridge compares with the rest of the kitchen, our guide to ${L('blog/how-much-electricity-does-a-dishwasher-use', 'how much electricity a dishwasher uses')} works through the same per-kWh method, and the ${L('blog/how-much-does-it-cost-to-run-an-air-conditioner', 'air conditioner running cost guide')} shows a much bigger seasonal load. Any other appliance can be checked with the ${L('electricity-cost-calculator', 'electricity cost calculator')}.</p>` },
    ],
    faqs: [
      { q: 'How much does it cost to run a fridge per day?', a: 'Most modern fridge-freezers use about 1.1–1.8 kWh a day, which is roughly 19–31¢ a day at $0.17/kWh. A mini fridge is nearer 12¢ a day.' },
      { q: 'How many watts does a refrigerator use?', a: 'Usually about 100–250 W while the compressor runs, with a short spike when it starts. Because the compressor cycles on and off, the average draw over a day is closer to 45–75 W.' },
      { q: 'Does a fridge use more electricity in summer?', a: 'Yes. A warmer room makes the compressor run longer, so the duty cycle rises. A fridge in a hot garage can use 50% or more extra compared with the same fridge in a cool kitchen.' },
    ],
  },
  {
    slug: 'how-much-does-it-cost-to-run-a-tv',
    title: 'How Much Does It Cost to Run a TV? (By Screen Size)',
    metaDescription: 'How much does it cost to run a TV per hour, month and year? Watts by screen size, LED vs OLED, picture modes, standby and gaming consoles.',
    focusKeyword: 'cost to run a TV',
    h1: 'How much does it cost to run a TV?',
    published: '2026-11-28', updated: '2026-11-28',
    tools: ['electricity-cost-calculator/tv', 'electricity-cost-calculator'],
    summary: 'A typical 55-inch LED TV draws about 90 W, so 5 hours a day uses 0.45 kWh — about 8¢ a day, $2.33 a month and $28 a year at $0.17/kWh. Most TVs cost $10–65 a year to run, depending mainly on screen size, brightness and how many hours they are on.',
    body: [
      { h2: 'The formula for TV running cost', html: `<p>A TV’s cost depends on three numbers: how many watts it draws while on, how many hours a day it is on, and what you pay per kilowatt-hour (kWh). Unlike a fridge, a TV draws roughly steady power whenever it is switched on, so there is no duty cycle to account for.</p>
<p class="formula">Cost per day = watts × hours ÷ 1,000 × price per kWh</p>
<p><strong>Example:</strong> a 90 W TV watched 5 hours a day uses 90 × 5 = 450 Wh, which is 0.45 kWh. At $0.17/kWh that is 0.45 × 0.17 = <strong>7.7¢ a day</strong>. Over a year it is 0.45 × 365 = 164 kWh, or <strong>about $28</strong> — roughly $2.33 a month.</p>
<p>Per hour, the same TV costs 0.09 kWh × $0.17 = about 1.5¢. Put your own wattage, hours and rate into the ${L('electricity-cost-calculator/tv', 'TV electricity cost calculator')} to get daily, monthly and yearly figures in one go.</p>` },
      { h2: 'How many watts does a TV use by screen size?', html: `<p>Power rises roughly with screen area, so a bigger set costs more even at the same brightness. These are typical on-mode figures for current LED-LCD TVs in a standard picture mode; check your own model’s label or spec sheet, because two TVs of the same size can differ by 50% or more.</p>
${table(['Screen size', 'Typical watts', 'kWh per year', 'Per month', 'Per year'], [['32 inch', '30', '55', '$0.78', '$9.31'], ['43 inch', '55', '100', '$1.42', '$17.06'], ['50 inch', '70', '128', '$1.81', '$21.72'], ['55 inch', '90', '164', '$2.33', '$27.92'], ['65 inch', '120', '219', '$3.10', '$37.23'], ['75 inch', '160', '292', '$4.14', '$49.64'], ['85 inch', '210', '383', '$5.43', '$65.15']])}
<p>All at 5 hours a day and $0.17/kWh. Even the largest set in the table costs less to run than a typical fridge, but a big TV that is on all evening in a busy household can still add up to a noticeable share of a monthly bill.</p>` },
      { h2: 'LED, OLED, QLED and old plasma TVs', html: `<p>The panel type changes how the power is used rather than following a simple ranking:</p>
<ul><li><strong>LED-LCD and QLED:</strong> a backlight shines through the whole screen, so power depends mostly on the backlight setting. Mini-LED sets can get very bright and draw more in HDR.</li>
<li><strong>OLED:</strong> each pixel makes its own light, so dark scenes use little power and bright, mostly white scenes use more. Over mixed viewing, a 55–65 inch OLED usually lands in a similar range to an LED set of the same size.</li>
<li><strong>Plasma (pre-2015):</strong> much hungrier — often 300–400 W for a 50–60 inch screen. A 350 W plasma on 5 hours a day uses 639 kWh a year, about <strong>$109</strong> at $0.17/kWh, roughly four times a modern 55 inch LED.</li></ul>
<p>If you still use an old plasma or a first-generation LCD as the main TV, replacing it is one of the few cases where a new TV noticeably lowers the electricity bill.</p>` },
      { h2: 'Picture mode, HDR and hours watched', html: `<p>Brightness is the setting that moves the cost most. “Vivid”, “Dynamic” or store-demo modes push the backlight near maximum, and HDR content raises peak brightness further. A 55 inch TV that uses 90 W in standard mode can easily draw 150 W in vivid mode; at 5 hours a day that is about <strong>$47 a year</strong> instead of $28.</p>
<p>Viewing time scales the cost in a straight line. For the same 90 W TV at $0.17/kWh:</p>
${table(['Hours a day', 'kWh per year', 'Per month', 'Per year'], [['2', '66', '$0.93', '$11.17'], ['4', '131', '$1.86', '$22.34'], ['5', '164', '$2.33', '$27.92'], ['6', '197', '$2.79', '$33.51'], ['8', '263', '$3.72', '$44.68']])}
<p>A TV left on as background noise all day is the most common reason a TV costs more than expected.</p>` },
      { h2: 'Standby, consoles and soundbars', html: `<p><strong>Standby</strong> is small on modern sets — usually 0.5 W or less. Even if a TV sat in standby all year (8,760 hours) at 0.5 W, that is 4.4 kWh, or about <strong>74¢ a year</strong>. Features like “quick start” or always-listening voice assistants can raise standby a little, so check the settings if you want to trim it.</p>
<p><strong>Games consoles</strong> often cost more than the TV. A current console drawing about 200 W while gaming, used 2 hours a day, uses 0.4 kWh a day — about <strong>$25 a year</strong>. A gaming PC can draw far more; our guide to ${L('blog/how-much-electricity-does-a-gaming-pc-use', 'how much electricity a gaming PC uses')} works through those numbers.</p>
<p><strong>Soundbars and streaming boxes</strong> are lighter: a 30 W soundbar on for the same 5 hours a day adds about $9 a year. Add every device in your setup together for the true cost of your TV corner.</p>` },
      { h2: 'How your electricity rate changes the answer', html: `<p>Rates vary widely between regions and tariffs. For a 90 W TV on 5 hours a day:</p>
${table(['Price per kWh', 'Per month', 'Per year'], [['$0.12', '$1.64', '$19.71'], ['$0.17', '$2.33', '$27.92'], ['$0.25', '$3.42', '$41.06'], ['$0.35', '$4.79', '$57.49']])}
<p>Find your rate by dividing the energy charge on your bill by the kWh used. On a time-of-use plan, most TV watching happens in the evening peak, so use the peak rate rather than a 24-hour average for a more accurate estimate.</p>` },
      { h2: 'How to make your TV cheaper to run', html: `<ul><li><strong>Switch to a standard, eco or calibrated picture mode</strong> instead of vivid or dynamic.</li><li><strong>Turn on the ambient light sensor</strong> so the screen dims in a dark room.</li><li><strong>Lower the backlight</strong> (or OLED light) a few steps — most people barely notice the change.</li><li><strong>Use the sleep timer or auto power-off</strong> so the TV doesn’t run for hours after everyone has left the room.</li><li><strong>Turn off the console’s rest mode</strong> if it keeps downloading in the background and you don’t need that.</li></ul>
<p>To check a real number instead of a typical one, plug the TV into an inexpensive plug-in energy meter for a week and multiply the kWh by 52. For comparison with other always-on appliances, see our guide to ${L('blog/how-much-does-it-cost-to-run-a-refrigerator', 'what a refrigerator costs to run')}, and check anything else in the house with the ${L('electricity-cost-calculator', 'electricity cost calculator')}.</p>` },
    ],
    faqs: [
      { q: 'How much does it cost to run a TV for an hour?', a: 'Usually 0.5–3.5¢ at $0.17/kWh. A 90 W 55-inch LED TV uses 0.09 kWh an hour, which is about 1.5¢; an 85-inch set at 210 W is about 3.6¢.' },
      { q: 'Does a TV use a lot of electricity?', a: 'Not compared with heating, cooling or a fridge. Most modern TVs cost about $10–65 a year to run at 5 hours a day. Old plasma sets, very bright picture modes and long viewing hours are what push the cost up.' },
      { q: 'Is it cheaper to leave a TV on standby or turn it off at the wall?', a: 'Turning it off at the wall saves only the standby power, usually under 0.5 W — less than $1 a year. It is fine to do, but the bigger savings come from the picture mode and switching the TV off when nobody is watching.' },
    ],
  },
  {
    slug: 'how-much-does-it-cost-to-run-a-ceiling-fan',
    title: 'How Much Does It Cost to Run a Ceiling Fan?',
    metaDescription: 'How much does it cost to run a ceiling fan per hour, day and year? Watts by fan type and speed, BLDC vs AC motors, light kits and fan vs AC.',
    focusKeyword: 'cost to run a ceiling fan',
    h1: 'How much does it cost to run a ceiling fan?',
    published: '2026-11-29', updated: '2026-11-29',
    tools: ['electricity-cost-calculator/ceiling-fan', 'electricity-cost-calculator/ac', 'electricity-cost-calculator'],
    summary: 'A typical 60 W ceiling fan costs about 1¢ an hour at $0.17/kWh. Running it 10 hours a day uses 0.6 kWh — about 10¢ a day, $3.06 a month and $37 a year if it runs every day. An energy-saving BLDC fan at 30 W costs half that.',
    body: [
      { h2: 'The formula for ceiling fan running cost', html: `<p>A ceiling fan’s motor runs at a steady power for as long as it is switched on, so — unlike a fridge or an air conditioner — there is no compressor cycling on and off to allow for. You only need three numbers: the fan’s watts at the speed you use, the hours a day it runs, and your price per kilowatt-hour (kWh).</p>
<p class="formula">Cost per day = watts × hours ÷ 1,000 × price per kWh</p>
<p><strong>Example:</strong> a 60 W fan running 10 hours a day uses 60 × 10 = 600 Wh, which is 0.6 kWh. At $0.17/kWh that is 0.6 × 0.17 = <strong>10.2¢ a day</strong>. Over a 30-day month it is 18 kWh, or <strong>$3.06</strong>, and if it ran every day of the year it would use 219 kWh, or <strong>about $37</strong>.</p>
<p>Per hour, the same fan uses 0.06 kWh, which is about 1¢. The ${L('electricity-cost-calculator/ceiling-fan', 'ceiling fan electricity cost calculator')} does the same sum and lets you multiply by the number of fans in the house.</p>` },
      { h2: 'How many watts does a ceiling fan use?', html: `<p>The wattage is printed on the motor housing label or in the manual, and many fan boxes list it for each speed. Typical figures on high speed:</p>
${table(['Fan type', 'Typical watts', 'kWh per year', 'Per month', 'Per year'], [['Small table fan', '25', '91', '$1.28', '$15.51'], ['BLDC (DC motor) ceiling fan', '30', '110', '$1.53', '$18.62'], ['Pedestal fan', '45', '164', '$2.30', '$27.92'], ['Standard 52 in ceiling fan (AC motor)', '60', '219', '$3.06', '$37.23'], ['Older or large AC-motor ceiling fan', '75', '274', '$3.83', '$46.54']])}
<p>All at 10 hours a day, every day, and $0.17/kWh. Most people only run fans for part of the year: the same 60 W fan used 10 hours a day for a five-month summer (150 days) uses 90 kWh, or <strong>about $15</strong> for the season.</p>
<p>Blade size matters less than motor type. A large fan turning slowly often moves more air for the same power than a small fan spinning fast, which is why ENERGY STAR rates ceiling fans by airflow per watt rather than by watts alone.</p>` },
      { h2: 'Fan speed changes the cost', html: `<p>A fan on low uses far less than its rated top-speed wattage — often a quarter to a half. These are typical readings for a standard 52 inch AC-motor fan, run 8 hours a day:</p>
${table(['Speed', 'Typical watts', 'Per month', 'Per year'], [['Low', '15', '$0.61', '$7.45'], ['Medium', '35', '$1.43', '$17.37'], ['High', '65', '$2.65', '$32.27']])}
<p>At $0.17/kWh. If you leave the fan on low overnight and only use high on hot afternoons, your real cost will be well under the figure on the box. A plug-in energy meter works for pedestal and table fans; for a hard-wired ceiling fan, use the per-speed figures in the manual.</p>` },
      { h2: 'BLDC fans vs older AC-motor fans', html: `<p>Brushless DC (BLDC) fans use a more efficient motor and electronic speed control. They usually draw 25–35 W on high for airflow similar to a 60–75 W AC-motor fan, and even less on the lower speeds.</p>
<p>Swapping a 60 W fan for a 30 W BLDC fan saves 30 W. At 10 hours a day all year that is 30 × 10 × 365 ÷ 1,000 = 109.5 kWh, or <strong>about $18.60 a year per fan</strong> at $0.17/kWh. For a fan used only in summer the saving is closer to $8. That makes BLDC worth choosing when you are buying a fan anyway, or in a hot climate where fans run most of the year, but replacing a working fan purely to save power can take many years to pay back.</p>` },
      { h2: 'Don’t forget the light kit', html: `<p>Many ceiling fans have built-in lights, and with old bulbs the light can cost far more than the fan. A light kit with three 60 W incandescent bulbs uses 180 W. On for 4 hours a day, that is 0.72 kWh a day — <strong>about $44.68 a year</strong> at $0.17/kWh, more than the fan motor itself.</p>
<p>Replacing those bulbs with three 9 W LEDs cuts the light to 27 W and <strong>about $6.70 a year</strong>, a saving of roughly $38 for the price of three bulbs. It is the easiest ceiling fan saving there is. Check the fitting’s maximum wattage and whether it needs dimmable bulbs before you buy.</p>` },
      { h2: 'Ceiling fan vs air conditioner', html: `<p>A fan does not lower the room’s temperature. It moves air across your skin so sweat evaporates faster, which makes you feel cooler. That is why it only helps while someone is in the room — a fan left spinning in an empty room is just using power.</p>
<p>Compared with an AC the difference is large. A 1,200 W window AC running 8 hours a day with the compressor on 70% of the time uses 6.72 kWh a day, about <strong>$34 a month</strong> at $0.17/kWh. Four 60 W ceiling fans running the same 8 hours cost about <strong>$9.80 a month</strong> between them.</p>
<p>The best saving usually comes from using both. The US Department of Energy says a ceiling fan lets you raise the thermostat about 4 °F with no loss of comfort, so the AC runs less while the fan costs only a cent or so an hour. Our guide to ${L('blog/how-much-does-it-cost-to-run-an-air-conditioner', 'what an air conditioner costs to run')} shows how raising the thermostat cuts the AC’s cost, and you can compare your own AC with the ${L('electricity-cost-calculator/ac', 'AC electricity cost calculator')}.</p>` },
      { h2: 'How your electricity rate changes the answer', html: `<p>For a 60 W fan running 10 hours a day:</p>
${table(['Price per kWh', 'Per month', 'Per year (every day)'], [['$0.12', '$2.16', '$26.28'], ['$0.17', '$3.06', '$37.23'], ['$0.25', '$4.50', '$54.75'], ['$0.35', '$6.30', '$76.65']])}
<p>Find your rate by dividing the energy charge on your bill by the kWh used. And longer hours scale the cost in a straight line: the same fan costs $14.89 a year at 4 hours a day, $29.78 at 8 hours and $89.35 if it never switches off.</p>` },
      { h2: 'Ways to make a fan cost less', html: `<ul><li><strong>Switch it off when you leave the room</strong> — it cools people, not rooms.</li><li><strong>Use a lower speed</strong> overnight; it can use half the power or less.</li><li><strong>Change light-kit bulbs to LED.</strong></li><li><strong>Run it in reverse (clockwise, on low) in winter</strong> to push warm air down from the ceiling, so the heating can be set a little lower. If you heat with a portable heater, our ${L('blog/how-much-does-it-cost-to-run-a-space-heater', 'space heater running cost guide')} shows what each hour costs.</li><li><strong>Keep the blades clean and balanced</strong> so the motor isn’t working against drag and wobble.</li></ul>
<p>Check anything else in the house with the ${L('electricity-cost-calculator', 'electricity cost calculator')}.</p>` },
    ],
    faqs: [
      { q: 'How much does it cost to run a ceiling fan all night?', a: 'A 60 W fan on high for 8 hours uses 0.48 kWh, about 8¢ at $0.17/kWh. On low speed at around 15 W, the same night costs about 2¢.' },
      { q: 'Is it cheaper to run a ceiling fan or an AC?', a: 'A ceiling fan, by a wide margin. A fan costs about 1¢ an hour, while a 1,200 W window AC with its compressor on 70% of the time averages about 14¢ an hour at $0.17/kWh. Using a fan lets you set the AC a few degrees higher.' },
      { q: 'Does a ceiling fan use a lot of electricity?', a: 'No. Most ceiling fans use 30–75 W on high, similar to one or two light bulbs. Even running 10 hours every day, a 60 W fan costs about $37 a year. A light kit with old incandescent bulbs can cost more than the fan itself.' },
    ],
  },
  {
    slug: 'how-much-does-it-cost-to-run-a-washing-machine',
    title: 'How Much Does It Cost to Run a Washing Machine?',
    metaDescription: 'How much does it cost to run a washing machine per load and per year? kWh by wash temperature, hot water costs, top vs front loaders and rates.',
    focusKeyword: 'cost to run a washing machine',
    h1: 'How much does it cost to run a washing machine?',
    published: '2026-11-30', updated: '2026-11-30',
    tools: ['electricity-cost-calculator/washing-machine', 'electricity-cost-calculator/water-heater', 'electricity-cost-calculator/dryer'],
    summary: 'A typical 40 °C (warm) wash uses about 0.65 kWh, which costs about 11¢ a load at $0.17/kWh — roughly $29 a year at five loads a week. A cold wash costs about 3–5¢. Hot washes cost the most because heating water takes most of the energy, not the motor.',
    body: [
      { h2: 'The formula for washing machine running cost', html: `<p>A washing machine doesn’t draw a steady power like a fan or a TV. It heats water for a few minutes, then turns the drum slowly, then spins fast. The easiest way to get its cost is to work per load:</p>
<p class="formula">Cost per load = kWh per load × price per kWh</p>
<p>If you only know the average watts and the cycle length, kWh per load = watts × hours ÷ 1,000. A machine averaging 500 W over a one-hour cycle uses 0.5 kWh.</p>
<p><strong>Example:</strong> 0.5 kWh × $0.17 = <strong>8.5¢ a load</strong>. At five loads a week that is 260 loads and 130 kWh a year — about <strong>$22 a year</strong>, or $1.84 a month. The ${L('electricity-cost-calculator/washing-machine', 'washing machine cost calculator')} does the same sum: enter kWh per load × 1,000 as the watts and 1 as the hours.</p>
<p>The kWh figure is the one that matters, and it depends far more on the wash temperature than on the brand or size of the machine.</p>` },
      { h2: 'How many kWh does a wash use?', html: `<p>Most front-loading machines outside North America heat their own water with an element of around 2,000 W. The motor only uses a few hundred watts, so the temperature you choose sets the cost. Typical figures for a 7–8 kg load:</p>
${table(['Programme', 'Typical kWh per load', 'Cost per load', 'Per year (5 loads a week)'], [['Cold / 20 °C', '0.30', '5.1¢', '$13.26'], ['30 °C', '0.45', '7.7¢', '$19.89'], ['40 °C', '0.65', '11.1¢', '$28.73'], ['60 °C', '1.20', '20.4¢', '$53.04'], ['90 °C', '2.20', '37.4¢', '$97.24']])}
<p>At $0.17/kWh. A 90 °C wash costs about seven times as much as a cold one for the same load. Your machine’s manual or energy label usually lists kWh for each programme; the eco 40–60 programme often uses less than the plain 40 °C cycle because it soaks longer at a lower temperature.</p>` },
      { h2: 'Machines that use hot water from your water heater', html: `<p>Most US top-loaders and many US front-loaders have no heater of their own. They take hot water from the house supply, so the washer itself only uses about 0.1–0.2 kWh per load for the motor and controls. The real cost of a warm or hot wash shows up on your ${L('electricity-cost-calculator/water-heater', 'water heater')} instead.</p>
<p>Heating water takes 8.34 BTU per gallon for every 1 °F, and 1 kWh is 3,412 BTU. Raising 20 gallons from 50 °F to 120 °F therefore needs 20 × 8.34 × 70 ÷ 3,412 = 3.42 kWh with an electric water heater. Adding 0.15 kWh for the machine gives these typical costs:</p>
${table(['Washer and setting', 'Hot water used', 'kWh per load', 'Cost per load', 'Per year (260 loads)'], [['Top-loader with agitator, hot', '~20 gal', '3.57', '60.7¢', '$157.88'], ['Top-loader with agitator, warm', '~10 gal', '1.86', '31.6¢', '$82.26'], ['HE front-loader, hot', '~7 gal', '1.35', '22.9¢', '$59.57'], ['HE front-loader, warm', '~3.5 gal', '0.75', '12.7¢', '$33.10'], ['Any washer, cold', '0 gal', '0.15', '2.6¢', '$6.63']])}
<p>Electric water heater, $0.17/kWh, ignoring tank standby losses. A gas water heater costs less per gallon heated, but the pattern is the same: the motor is cheap, hot water is not. This is why ENERGY STAR says most of the energy a washer uses goes to heating water.</p>` },
      { h2: 'Top-loader vs front-loader', html: `<p>An old top-loader with a central agitator fills the tub so the clothes float, which can mean 30–40 gallons of water a load. A high-efficiency (HE) front-loader tumbles the clothes through a shallow pool and typically uses 10–15 gallons. On a cold wash the electricity difference is tiny, but on warm and hot washes the front-loader heats far less water.</p>
<p>Using the table above, switching from warm washes in an agitator top-loader to warm washes in an HE front-loader saves about 1.1 kWh a load — <strong>about $49 a year</strong> at five loads a week. Front-loaders also spin faster, which leaves less water in the clothes for the dryer to remove.</p>` },
      { h2: 'How your electricity rate changes the answer', html: `<p>For a 40 °C wash using 0.65 kWh, five times a week:</p>
${table(['Price per kWh', 'Cost per load', 'Per year'], [['$0.12', '7.8¢', '$20.28'], ['$0.17', '11.1¢', '$28.73'], ['$0.25', '16.2¢', '$42.25'], ['$0.35', '22.7¢', '$59.15']])}
<p>Find your rate by dividing the energy charge on your bill by the kWh you used. If you are on a time-of-use plan, a delay-start timer that runs the wash overnight can cut the cost of each load without changing anything else.</p>` },
      { h2: 'Don’t forget the dryer', html: `<p>For many homes the dryer costs more than the wash. A 3,000 W electric dryer with its heater on for about 75% of a one-hour cycle uses 2.25 kWh — around <strong>38¢ a load</strong> at $0.17/kWh. Add an 11¢ warm wash and one load of laundry costs about 49¢, with three quarters of that in drying.</p>
<p>The cheapest fix happens in the washer: choose the highest spin speed the fabric allows. Water spun out mechanically costs a fraction of what it costs to evaporate with heat. Our guide to ${L('blog/how-much-does-it-cost-to-run-a-dryer', 'what a dryer costs to run')} covers the rest, and you can check your own model with the ${L('electricity-cost-calculator/dryer', 'dryer cost calculator')}.</p>` },
      { h2: 'Ways to make each wash cost less', html: `<ul><li><strong>Wash cold or at 30 °C</strong> for everyday loads; modern detergents are made for it. Moving from 40 °C to 30 °C saves about 0.2 kWh a load, or roughly $9 a year at five loads a week.</li><li><strong>Run full loads.</strong> A half load uses nearly the same heat and power as a full one.</li><li><strong>Use the eco programme</strong> when you are not in a hurry — longer, but cooler.</li><li><strong>Keep hot washes for towels, bedding and heavily soiled items</strong>, where the higher temperature actually helps.</li><li><strong>Set the water heater to about 120 °F</strong> if your washer uses house hot water; the ${L('blog/electric-water-heater-cost-per-month', 'water heater cost guide')} explains why a lower setting saves money every day.</li><li><strong>Spin faster</strong> before drying, or line-dry when you can.</li></ul>
<p>Compare the washer with everything else in the house using the ${L('electricity-cost-calculator', 'electricity cost calculator')}.</p>` },
    ],
    faqs: [
      { q: 'How much does one load of washing cost?', a: 'A 40 °C wash using about 0.65 kWh costs about 11¢ at $0.17/kWh. A cold wash costs about 3–5¢ and a 90 °C wash about 37¢. If your washer uses hot water from an electric water heater, a hot wash in an older top-loader can cost 60¢ or more.' },
      { q: 'Does a washing machine use a lot of electricity?', a: 'Not much on cold washes: the motor uses only about 0.1–0.3 kWh a load. Most of the energy goes into heating water, so warm and hot washes use several times more. At five loads a week a typical 40 °C wash adds up to about $29 a year at $0.17/kWh.' },
      { q: 'Is it cheaper to wash at night?', a: 'Only if you pay a lower price per kWh at night, as on a time-of-use or economy plan. On a flat rate, each load costs the same whenever it runs; the temperature and load size matter much more.' },
    ],
  },
  {
    slug: 'how-much-does-it-cost-to-run-a-freezer',
    title: 'How Much Does It Cost to Run a Freezer?',
    metaDescription: 'How much does it cost to run a freezer per day, month and year? kWh for chest and upright freezers, garage use, old models and rates.',
    focusKeyword: 'cost to run a freezer',
    h1: 'How much does it cost to run a freezer?',
    published: '2026-12-01', updated: '2026-12-01',
    tools: ['electricity-cost-calculator/freezer', 'electricity-cost-calculator/refrigerator', 'electricity-cost-calculator'],
    summary: 'A modern 15 cu ft chest freezer uses about 330 kWh a year, which is about $56 a year or $4.67 a month at $0.17/kWh. A 120 W freezer whose compressor runs 35% of the time uses about 1 kWh a day — roughly 17¢ a day and $63 a year. Large frost-free uprights and old freezers can cost $100–120 a year.',
    body: [
      { h2: 'The formula for freezer running cost', html: `<p>A freezer is plugged in all day, every day, but its compressor switches on and off to hold the temperature. So the cost depends on the running watts and on how much of the time the compressor is actually on (its duty cycle):</p>
<p class="formula">kWh per day = watts × 24 × duty cycle ÷ 1,000<br>Cost per year = kWh per day × 365 × price per kWh</p>
<p><strong>Example:</strong> a chest freezer drawing 120 W while running, with the compressor on 35% of the time: 120 × 24 × 0.35 ÷ 1,000 = <strong>1.01 kWh a day</strong>. That is about 368 kWh a year. At $0.17/kWh it costs about <strong>17¢ a day, $5.21 a month and $62.55 a year</strong>.</p>
<p>If your freezer has an energy label, it is easier and usually more accurate to start from the label’s kWh per year: multiply it by your price per kWh. The ${L('electricity-cost-calculator/freezer', 'freezer electricity cost calculator')} handles either method — enter the watts and a duty cycle, or enter the label kWh ÷ 365 × 1,000 ÷ 24 as the watts with 100% load.</p>` },
      { h2: 'What different freezers cost to run', html: `<p>Size, layout and age matter far more than brand. These are typical label figures for current models in a room around 70 °F (21 °C); check your own label where you can.</p>
${table(['Freezer type', 'Typical kWh per year', 'kWh per day', 'Per month', 'Per year'], [['Small chest (5 cu ft)', '200', '0.55', '$2.83', '$34.00'], ['Chest (7 cu ft)', '220', '0.60', '$3.12', '$37.40'], ['Chest (15 cu ft)', '330', '0.90', '$4.67', '$56.10'], ['Upright, manual defrost (14 cu ft)', '400', '1.10', '$5.67', '$68.00'], ['Upright, frost-free (20 cu ft)', '600', '1.64', '$8.50', '$102.00'], ['20-year-old chest (15 cu ft)', 'about 700', '1.92', '$9.92', '$119.00']])}
<p>At $0.17/kWh. Even the biggest modern freezer costs well under 30¢ a day. An old one is the main exception: seals harden, insulation loses some of its effect and older compressors were less efficient, so a freezer from the early 2000s can use twice what a new one of the same size does.</p>` },
      { h2: 'Chest vs upright, manual vs frost-free', html: `<p><strong>Chest freezers</strong> usually cost less to run than uprights of the same capacity. Cold air is heavier than warm air, so when you lift a chest lid most of the cold stays inside. Open an upright door and the cold air spills out at the bottom, and the compressor has to replace it. Chest freezers also tend to have thicker walls.</p>
<p><strong>Frost-free (auto-defrost) freezers</strong> have a small heater that melts frost off the evaporator several times a day, plus a fan. That convenience typically adds a fifth to two fifths to the yearly kWh compared with a manual-defrost model of the same size. A manual freezer stays efficient only if you defrost it, though: ice more than about a quarter of an inch thick acts as insulation on the cooling surfaces and makes the compressor run longer.</p>` },
      { h2: 'Freezers in a garage or a hot room', html: `<p>The warmer the room, the more heat leaks in and the longer the compressor runs. The same 120 W freezer at different duty cycles:</p>
${table(['Where it sits', 'Duty cycle', 'kWh per day', 'kWh per year', 'Per year'], [['Cool basement', '30%', '0.86', '315', '$53.61'], ['Kitchen or utility room', '35%', '1.01', '368', '$62.55'], ['Warm room or summer garage', '45%', '1.30', '473', '$80.42'], ['Hot garage in summer', '60%', '1.73', '631', '$107.22']])}
<p>At $0.17/kWh. A freezer in a hot garage can cost 70% more than the same unit indoors. Very cold garages cause a different problem: some models are only rated down to about 50–55 °F, and below that the thermostat may not run the compressor enough to keep food frozen. Look for a “garage ready” rating in the manual if the freezer lives in an unheated space.</p>` },
      { h2: 'How your electricity rate changes the answer', html: `<p>For a 15 cu ft chest freezer using 330 kWh a year:</p>
${table(['Price per kWh', 'Per month', 'Per year'], [['$0.12', '$3.30', '$39.60'], ['$0.17', '$4.67', '$56.10'], ['$0.25', '$6.88', '$82.50'], ['$0.35', '$9.62', '$115.50']])}
<p>To find your rate, divide the energy charge on your bill by the kWh used that month. A time-of-use plan makes little difference for a freezer, because it runs around the clock and you can’t shift its load.</p>` },
      { h2: 'Is it worth replacing an old freezer?', html: `<p>Work out the yearly saving, then divide the price of a new freezer by it:</p>
<p class="formula">Payback in years = price of new freezer ÷ (old kWh − new kWh) × price per kWh</p>
<p>Replacing a 20-year-old chest freezer using about 700 kWh a year with a new one using 330 kWh saves 370 kWh — about <strong>$62.90 a year</strong> at $0.17/kWh. A $350 freezer would pay for itself in about 5.6 years, sooner at higher rates. If the old one is a half-empty second freezer, unplugging it saves the whole $119 a year.</p>
<p>To measure an old freezer rather than guess, plug it into a plug-in energy meter for a full week and divide the kWh by 7. Then enter the result in the ${L('electricity-cost-calculator', 'electricity cost calculator')}.</p>` },
      { h2: 'How to make a freezer cost less to run', html: `<ul><li><strong>Set it to 0 °F (−18 °C).</strong> Colder than that uses more power without making food safer.</li><li><strong>Keep it reasonably full.</strong> Frozen food holds the cold when the lid opens; fill large gaps with bottles of water.</li><li><strong>Check the seal</strong> by closing the lid on a sheet of paper. If it slides out easily, clean or replace the gasket.</li><li><strong>Defrost manual freezers</strong> before the ice reaches a quarter of an inch.</li><li><strong>Leave space around it</strong> and keep it out of direct sun and away from the oven or boiler.</li><li><strong>Let hot food cool</strong> before freezing it, and open the lid only as long as needed.</li></ul>
<p>Your fridge-freezer adds its own cost on top; our guide to ${L('blog/how-much-does-it-cost-to-run-a-refrigerator', 'what a fridge costs to run')} uses the same method, and the ${L('blog/how-much-does-it-cost-to-run-an-air-conditioner', 'air conditioner running cost guide')} shows why a hot room or garage costs more to keep cool.</p>` },
    ],
    faqs: [
      { q: 'How much does it cost to run a chest freezer per month?', a: 'A modern 7 cu ft chest freezer uses about 220 kWh a year, which is about $3.12 a month at $0.17/kWh. A 15 cu ft chest freezer is about $4.67 a month. Multiply your label’s kWh per year by your price per kWh and divide by 12 for your own figure.' },
      { q: 'Does a freezer use more electricity than a fridge?', a: 'A standalone chest freezer usually uses less than a fridge-freezer: about 200–330 kWh a year against 400–650 kWh. A large frost-free upright freezer can use as much as a fridge. Per cubic foot, freezers work harder, but chest models lose less cold when opened.' },
      { q: 'Is it cheaper to run an empty or a full freezer?', a: 'A full freezer is slightly cheaper to run per item and keeps its temperature better when opened, because frozen food holds the cold. An empty freezer still uses most of its normal energy, so if you rarely use a second freezer, unplugging it saves more than filling it.' },
    ],
  },
  {
    slug: 'how-to-calculate-bmr',
    title: 'How to Calculate BMR: Mifflin-St Jeor vs Harris-Benedict',
    metaDescription: 'How to calculate BMR step by step with the Mifflin-St Jeor and Harris-Benedict equations, worked examples in kg and lb, and which one to trust.',
    focusKeyword: 'how to calculate bmr',
    h1: 'How to calculate BMR (Mifflin-St Jeor vs Harris-Benedict)',
    published: '2026-12-02', updated: '2026-12-02',
    tools: ['bmr-calculator', 'tdee-calculator', 'body-fat-calculator'],
    summary: 'BMR (Mifflin-St Jeor) = 10 × weight in kg + 6.25 × height in cm − 5 × age, then + 5 for men or − 161 for women. A 30-year-old man of 80 kg and 180 cm has a BMR of about 1,780 kcal a day; the Harris-Benedict equation gives about 1,854 kcal for the same man.',
    body: [
      { h2: 'What BMR is (and what it is not)', html: `<p><strong>Basal metabolic rate</strong> is the energy your body uses in a day at complete rest: lying still, awake, in a warm room, hours after your last meal. It pays for breathing, circulation, keeping your body temperature steady and repairing cells. For most adults it is the largest part of daily energy use, often 60–70% of the total.</p>
<p>BMR is <em>not</em> what you burn on a normal day. Walking, working, exercise and digesting food all come on top, and that bigger number is your total daily energy expenditure (TDEE). You will also see <strong>RMR</strong> (resting metabolic rate). It is measured under slightly looser conditions and runs a little higher than BMR, but the equations below are used for both and the difference is small for everyday planning.</p>
<p>Only a lab can measure BMR directly, using a mask that measures oxygen use. Everyone else uses an equation based on weight, height, age and sex. The two you will meet most often are Mifflin-St Jeor and Harris-Benedict.</p>` },
      { h2: 'The Mifflin-St Jeor equation, step by step', html: `<p>Published in 1990, this is the equation most dietitians and calculators use today:</p>
<p class="formula">Men: BMR = 10 × weight (kg) + 6.25 × height (cm) − 5 × age + 5</p>
<p class="formula">Women: BMR = 10 × weight (kg) + 6.25 × height (cm) − 5 × age − 161</p>
<p><strong>Example 1 — a 30-year-old man, 80 kg, 180 cm:</strong></p>
<ol><li>10 × 80 = 800</li><li>6.25 × 180 = 1,125</li><li>5 × 30 = 150</li><li>800 + 1,125 − 150 + 5 = <strong>1,780 kcal a day</strong></li></ol>
<p>That is about 74 kcal an hour, around the clock, just to stay alive.</p>
<p><strong>Example 2 — a 45-year-old woman, 68 kg, 163 cm:</strong> 680 + 1,018.75 − 225 − 161 = <strong>1,313 kcal a day</strong>.</p>
<p>The ${L('bmr-calculator', 'BMR calculator')} runs these steps for you and shows the working, in metric or in pounds and feet.</p>` },
      { h2: 'The Harris-Benedict equation', html: `<p>Harris-Benedict is much older. The original version dates from 1919 and was revised in 1984 using newer data. Both versions use separate equations for men and women with different weights on each measurement:</p>
${table(['Version', 'Men', 'Women'], [['Original (1919)', '66.473 + 13.7516 × kg + 5.0033 × cm − 6.755 × age', '655.0955 + 9.5634 × kg + 1.8496 × cm − 4.6756 × age'], ['Revised (1984)', '88.362 + 13.397 × kg + 4.799 × cm − 5.677 × age', '447.593 + 9.247 × kg + 3.098 × cm − 4.330 × age']])}
<p>For the same man (30, 80 kg, 180 cm), the revised equation gives 88.362 + 1,071.76 + 863.82 − 170.31 = <strong>1,854 kcal</strong>, and the original gives <strong>1,865 kcal</strong>. For the 45-year-old woman, the revised version gives <strong>1,387 kcal</strong> and the original <strong>1,396 kcal</strong>.</p>` },
      { h2: 'Mifflin-St Jeor vs Harris-Benedict', html: `<p>Put the two side by side and a pattern appears: Harris-Benedict comes out higher, here by about 70–85 kcal a day.</p>
${table(['Person', 'Mifflin-St Jeor', 'Revised Harris-Benedict', 'Original Harris-Benedict'], [['Man, 30, 80 kg, 180 cm', '1,780', '1,854', '1,865'], ['Woman, 45, 68 kg, 163 cm', '1,313', '1,387', '1,396'], ['Woman, 28, 150 lb, 5 ft 5 in', '1,411', '1,467', '—']])}
<p>When researchers have compared the equations against measured resting metabolism, Mifflin-St Jeor has usually come out as the most reliable for healthy adults, with more people landing within 10% of their measured value. Harris-Benedict was built on a smaller group of mostly young, lean volunteers a century ago and tends to overestimate for many people today. That is why the ${L('bmr-calculator', 'BMR calculator')} leads with Mifflin-St Jeor and shows the revised Harris-Benedict figure underneath for comparison.</p>
<p>Keep the size of the gap in proportion. Both equations estimate an average for people like you, and any one person can sit 10% or more above or below it. A 75 kcal difference between formulas is smaller than that natural spread.</p>` },
      { h2: 'Katch-McArdle: if you know your body fat', html: `<p>Weight-based equations cannot tell muscle from fat, and lean tissue uses more energy at rest. If you have a reasonable body fat estimate, the Katch-McArdle equation uses lean mass instead of weight, height, age and sex:</p>
<p class="formula">BMR = 370 + 21.6 × lean body mass (kg)</p>
<p>For our 80 kg man at 18% body fat, lean mass is 80 × 0.82 = 65.6 kg, so BMR = 370 + 21.6 × 65.6 = <strong>1,787 kcal</strong>, almost the same as Mifflin-St Jeor. The answer changes more for very muscular people, who may sit above the weight-based estimate. It is only as good as the body fat figure behind it. The ${L('body-fat-calculator', 'body fat calculator')} estimates it from tape measurements, and our ${L('blog/navy-tape-test-body-fat', 'Navy tape test guide')} explains how to measure.</p>` },
      { h2: 'Calculating BMR in pounds and inches', html: `<p>If you think in pounds and inches, you can convert first (1 lb = 0.4536 kg, 1 in = 2.54 cm) or use the imperial form of Mifflin-St Jeor directly:</p>
<p class="formula">BMR = 4.536 × weight (lb) + 15.875 × height (in) − 5 × age + 5 (men) or − 161 (women)</p>
<p><strong>Example — a 28-year-old woman, 150 lb, 5 ft 5 in (65 in):</strong> 4.536 × 150 = 680.4; 15.875 × 65 = 1,031.9; 5 × 28 = 140. So 680.4 + 1,031.9 − 140 − 161 = <strong>1,411 kcal a day</strong>.</p>` },
      { h2: 'How BMR changes with age', html: `<p>In Mifflin-St Jeor, every extra year takes 5 kcal off, so each decade lowers BMR by 50 kcal if weight and height stay the same. Harris-Benedict takes off a little more per year for men and a little less for women.</p>
${table(['Age', 'Man, 80 kg, 180 cm (MSJ)', 'Man (revised HB)', 'Woman, 68 kg, 163 cm (MSJ)', 'Woman (revised HB)'], [[20, '1,830', '1,910', '1,438', '1,495'], [30, '1,780', '1,854', '1,388', '1,451'], [40, '1,730', '1,797', '1,338', '1,408'], [50, '1,680', '1,740', '1,288', '1,365'], [60, '1,630', '1,683', '1,238', '1,322'], [70, '1,580', '1,627', '1,188', '1,278']])}
<p>Part of the real-life drop comes from losing muscle with age, which is one reason strength training is often recommended for older adults.</p>` },
      { h2: 'What to do with your BMR', html: `<p>BMR on its own is a floor, not an eating target. To estimate the calories you actually burn, multiply it by an activity factor, from 1.2 if you sit most of the day to about 1.9 for a physical job plus training. For the 30-year-old man, a sedentary day comes to 1,780 × 1.2 = 2,136 kcal.</p>
<p>The ${L('tdee-calculator', 'TDEE calculator')} does that step, and our guide on ${L('blog/how-to-calculate-tdee', 'how to calculate TDEE')} explains the activity levels and how to check the result against your weight over a few weeks.</p>
<p class="text-sm text-muted">Estimates for healthy adults, not medical advice. Talk to a doctor or registered dietitian before major diet changes, especially if you are pregnant, under 18 or have a health condition.</p>` },
    ],
    faqs: [
      { q: 'What is the most accurate way to calculate BMR?', a: 'Measuring it in a clinic with indirect calorimetry is the only exact method. Of the equations, Mifflin-St Jeor is usually the most accurate for healthy adults; Katch-McArdle can be better if you have a reliable body fat percentage.' },
      { q: 'Why is my Harris-Benedict BMR higher than Mifflin-St Jeor?', a: 'Harris-Benedict was built on older data from mostly young, lean adults and tends to overestimate for many people today. The gap is often 50–100 kcal a day, which is smaller than the normal person-to-person variation.' },
      { q: 'Is it bad to eat less than my BMR?', a: 'Eating at or below BMR is a very low intake for most adults, because it leaves nothing for daily activity. Plan from your TDEE instead, and get medical advice before any very-low-calorie diet.' },
    ],
  },
  {
    slug: 'how-to-calculate-macros',
    title: 'How to Calculate Macros: Protein, Carbs and Fat',
    metaDescription: 'How to calculate macros in four steps: set calories, protein from body weight, fat, then carbs. Worked examples, split tables and grams per meal.',
    focusKeyword: 'how to calculate macros',
    h1: 'How to calculate macros (protein, carbs and fat in grams)',
    published: '2026-12-03', updated: '2026-12-03',
    tools: ['macro-calculator', 'tdee-calculator', 'protein-calculator'],
    summary: 'Set a daily calorie target, give protein 1.6–2.2 g per kg of body weight, give fat 20–35% of calories, and let carbs fill the rest. Protein and carbs have 4 kcal per gram and fat has 9. On 2,250 kcal, an 80 kg man would eat about 144 g protein, 63 g fat and 278 g carbs.',
    body: [
      { h2: 'What macros are, in calories per gram', html: `<p>“Macros” is short for macronutrients, the three parts of food that supply calories: <strong>protein</strong>, <strong>carbohydrate</strong> and <strong>fat</strong>. Calculating your macros means turning one daily calorie number into a gram target for each of them, which is what a food label or tracking app shows you.</p>
<p>Everything rests on how many calories each gram provides:</p>
${table(['Nutrient', 'kcal per gram', '100 kcal is about'], [['Protein', 4, '25 g'], ['Carbohydrate', 4, '25 g'], ['Fat', 9, '11 g'], ['Alcohol (not a macro you need)', 7, '14 g']])}
<p>So the core conversion is always the same: <strong>grams = calories for that macro ÷ kcal per gram</strong>, and the other way round, <strong>calories = grams × kcal per gram</strong>. There are two ways to decide how many calories each macro gets: by body weight (more precise) or by percentage (quicker). Both are below.</p>` },
      { h2: 'Step 1: set your daily calorie target', html: `<p>Macros only split a total, so you need the total first. Most people start from their total daily energy expenditure (TDEE): their basal metabolic rate multiplied by an activity factor. Eat at TDEE to maintain your weight, roughly 300–500 kcal below it to lose weight, or 200–300 kcal above it to gain slowly.</p>
<p>For a 30-year-old man who weighs 80 kg, is 180 cm tall and is moderately active, the Mifflin-St Jeor BMR is 1,780 kcal and TDEE is 1,780 × 1.55 = <strong>2,759 kcal</strong>. Taking 500 kcal off for fat loss gives about <strong>2,250 kcal a day</strong>, the number we split in the worked example. The ${L('tdee-calculator', 'TDEE calculator')} gives you this number, and our guide on ${L('blog/how-to-calculate-tdee', 'how to calculate TDEE')} explains the activity levels.</p>` },
      { h2: 'Step 2: set protein from your body weight', html: `<p>Protein is the macro most tied to body size, so set it in grams per kilogram rather than as a percentage:</p>
${table(['Situation', 'Protein per kg', 'Per lb', 'For an 80 kg (176 lb) person'], [['Minimum for healthy, inactive adults (RDA)', '0.8 g', '0.36 g', '64 g'], ['Regular exercise', '1.2–1.6 g', '0.55–0.73 g', '96–128 g'], ['Building muscle or losing fat while training', '1.6–2.2 g', '0.73–1.0 g', '128–176 g']])}
<p>Our man lifts weights and wants to keep muscle while he loses fat, so he picks 1.8 g/kg: 1.8 × 80 = <strong>144 g of protein</strong>, which is 144 × 4 = <strong>576 kcal</strong>. If you carry a lot of body fat, base protein on a goal weight or lean mass rather than total weight, or the number gets unrealistically high. The ${L('protein-calculator', 'protein calculator')} shows the range for your weight and goal.</p>` },
      { h2: 'Step 3: set fat as a share of calories', html: `<p>Fat is needed for hormones and for absorbing vitamins A, D, E and K, so it should not drop too low. US dietary guidance puts the acceptable range for adults at <strong>20–35% of calories</strong>. Pick a point in that range that suits how you like to eat: around 25% leaves more room for carbs, 30–35% suits people who prefer eggs, nuts, cheese and oils.</p>
<p>At 25% of 2,250 kcal, fat gets 562.5 kcal. Divide by 9: <strong>62.5 g, rounded to 63 g of fat</strong>.</p>` },
      { h2: 'Step 4: give the rest to carbohydrates', html: `<p>Carbohydrate is the flexible macro. Whatever calories are left after protein and fat go here:</p>
<p class="formula">Carbs (g) = (calorie target − protein kcal − fat kcal) ÷ 4</p>
<p>2,250 − 576 − 562.5 = 1,111.5 kcal, and 1,111.5 ÷ 4 = <strong>278 g of carbs</strong>. That is 49% of calories, inside the 45–65% range in US guidance. If you train hard or do endurance sport, more carbs usually help; if you prefer lower-carb eating, move calories from carbs to fat and keep protein where it is.</p>` },
      { h2: 'Worked example: a 2,250 kcal plan', html: `<p>Putting the four steps together for the 80 kg man, and a second example for a 35-year-old woman of 65 kg and 165 cm who is lightly active and wants to maintain her weight (BMR 1,345 kcal × 1.375 ≈ 1,850 kcal), with protein at 1.6 g/kg and fat at 30%:</p>
${table(['', 'Man, 2,250 kcal (cut)', 'Woman, 1,850 kcal (maintain)'], [['Protein', '144 g · 576 kcal · 26%', '104 g · 416 kcal · 22%'], ['Fat', '63 g · 563 kcal · 25%', '62 g · 555 kcal · 30%'], ['Carbs', '278 g · 1,112 kcal · 49%', '220 g · 879 kcal · 48%'], ['Check: grams back to kcal', '144×4 + 63×9 + 278×4 = 2,255', '104×4 + 62×9 + 220×4 = 1,854']])}
<p>The check row adds up a few calories over the target only because the grams are rounded, which is fine. To spread the day out, divide by your number of meals. On four meals, the man eats about 36 g protein, 16 g fat and 70 g carbs per meal; on three, about 48 g, 21 g and 93 g.</p>` },
      { h2: 'The quicker way: macros by percentage', html: `<p>If you would rather not work in grams per kilo, pick a percentage split and convert each share with the same rule: <strong>calories × percentage ÷ kcal per gram</strong>. These are the four splits in the ${L('macro-calculator', 'macro calculator')}, worked out at 2,000 and 2,200 kcal:</p>
${table(['Split (protein / carbs / fat)', '2,000 kcal', '2,200 kcal'], [['Balanced 30 / 40 / 30', '150 g · 200 g · 67 g', '165 g · 220 g · 73 g'], ['High protein 40 / 30 / 30', '200 g · 150 g · 67 g', '220 g · 165 g · 73 g'], ['Higher carb 25 / 50 / 25', '125 g · 250 g · 56 g', '138 g · 275 g · 61 g'], ['Lower carb 30 / 20 / 50', '150 g · 100 g · 111 g', '165 g · 110 g · 122 g']])}
<p>The drawback is that percentages ignore body size. 40% protein on a 3,000 kcal plan is 300 g, far more than anyone needs, while 25% on a 1,500 kcal plan is only 94 g. A good habit is to use the percentage result as a starting point, then check the protein grams against the per-kilogram table above and adjust.</p>` },
      { h2: 'Tracking and adjusting your macros', html: `<p>Hitting your targets exactly every day is not necessary. Being within about 5–10 g of each, averaged over the week, is close enough for most goals, and the calorie total matters more than the exact split for weight change. Protein is the one worth being consistent with.</p>
<ul><li><strong>Weigh for a week or two.</strong> A kitchen scale shows how far “a portion” is from the label’s serving size.</li><li><strong>Watch the trend, not single days.</strong> If your weekly average weight is not moving as planned after 2–3 weeks, change calories by 100–200 kcal, mostly from carbs or fat.</li><li><strong>Recalculate after a big change</strong> in weight (around 5 kg) or activity.</li><li><strong>Remember alcohol.</strong> At 7 kcal per gram it is usually counted against your carb or fat allowance.</li></ul>
<p>Not sure where your calorie number came from? Our guide on ${L('blog/how-to-calculate-bmr', 'how to calculate BMR')} explains the first step.</p>
<p class="text-sm text-muted">Estimates for healthy adults, not medical advice. Talk to a doctor or registered dietitian before major diet changes, especially if you are pregnant, under 18 or have a health condition such as kidney disease or diabetes.</p>` },
    ],
    faqs: [
      { q: 'What is the easiest way to calculate macros?', a: 'Start from your daily calories, choose a split such as 30% protein, 40% carbs and 30% fat, then divide each share by 4 for protein and carbs or 9 for fat. On 2,000 kcal that gives 150 g protein, 200 g carbs and 67 g fat.' },
      { q: 'Should I calculate macros by percentage or by body weight?', a: 'Body weight is more precise for protein: 1.6–2.2 g per kg suits most people who train. Percentages are quicker but can give too much protein on high-calorie plans and too little on low ones. Many people set protein by weight, fat as a percentage and carbs as the remainder.' },
      { q: 'How do I convert macros in grams back to calories?', a: 'Multiply protein and carb grams by 4 and fat grams by 9, then add them up. For example, 144 g protein, 63 g fat and 278 g carbs is 576 + 567 + 1,112 = 2,255 kcal.' },
    ],
  },
  {
    slug: 'how-to-calculate-one-rep-max',
    title: 'How to Calculate One Rep Max: Epley vs Brzycki',
    metaDescription: 'How to calculate one rep max from a set of reps with the Epley and Brzycki formulas, worked examples in kg and lb, and a training-weight table.',
    focusKeyword: 'how to calculate one rep max',
    h1: 'How to calculate your one rep max (Epley vs Brzycki)',
    published: '2026-12-04', updated: '2026-12-04',
    tools: ['one-rep-max-calculator', 'protein-calculator', 'macro-calculator'],
    summary: 'Lift a weight for as many clean reps as you can (ideally 3–10), then use a formula. Epley: 1RM = weight × (1 + reps ÷ 30). Brzycki: 1RM = weight × 36 ÷ (37 − reps). 100 kg for 5 reps gives 116.7 kg with Epley and 112.5 kg with Brzycki, so a one-rep max of about 115 kg.',
    body: [
      { h2: 'What a one-rep max is', html: `<p>Your <strong>one-rep max (1RM)</strong> is the heaviest weight you can lift once, with good form, in a given exercise. Many strength programmes are written as percentages of it (“3 sets of 5 at 80%”), so knowing your 1RM turns a programme into actual numbers on the bar.</p>
<p>You can find it two ways. A <strong>true max test</strong> means working up to a single heavy lift, which is tiring, needs a spotter or safety bars, and is not a good idea for beginners. An <strong>estimated max</strong> takes a set you already do, say 5 or 8 hard reps, and uses a formula to predict what you could lift once. For most people, most of the time, the estimate is the better choice.</p>
<p>All you need is two numbers: the weight on the bar and the number of clean reps you completed. The ${L('one-rep-max-calculator', 'one rep max calculator')} takes those and shows both formulas below.</p>` },
      { h2: 'The Epley formula, step by step', html: `<p>Boyd Epley’s formula, from 1985, adds one-thirtieth of the weight for every rep:</p>
<p class="formula">1RM = weight × (1 + reps ÷ 30)</p>
<p><strong>Example — 100 kg squatted for 5 reps:</strong></p>
<ol><li>5 ÷ 30 = 0.1667</li><li>1 + 0.1667 = 1.1667</li><li>100 × 1.1667 = <strong>116.7 kg</strong></li></ol>
<p>Epley is simple to do in your head: each rep adds about 3.3% to the weight. It tends to give a slightly higher answer than Brzycki for low rep counts.</p>` },
      { h2: 'The Brzycki formula', html: `<p>Matt Brzycki’s formula, from 1993, uses a ratio instead:</p>
<p class="formula">1RM = weight × 36 ÷ (37 − reps)</p>
<p><strong>Same set — 100 kg for 5 reps:</strong> 37 − 5 = 32, and 100 × 36 ÷ 32 = <strong>112.5 kg</strong>.</p>
<p>Brzycki is a little more conservative below 10 reps. The two formulas give exactly the same answer at 10 reps (both multiply by 1.333), and above 10 reps Brzycki climbs faster and becomes less reliable, because the bottom of the fraction gets small. With one rep, both formulas should simply return the weight you lifted.</p>
<p>Because the two land either side of each other, a sensible estimate is their <strong>average</strong>: (116.7 + 112.5) ÷ 2 = <strong>114.6 kg</strong>, or about 115 kg. That is the headline figure the calculator shows.</p>` },
      { h2: 'Epley vs Brzycki by number of reps', html: `<p>This table shows what each formula multiplies your weight by, and what share of your 1RM a set of that many reps usually is:</p>
${table(['Reps done', 'Epley ×', 'Brzycki ×', 'Average ×', 'Weight as % of 1RM (avg)'], [[1, '1.000', '1.000', '1.000', '100%'], [2, '1.067', '1.029', '1.048', '95%'], [3, '1.100', '1.059', '1.079', '93%'], [4, '1.133', '1.091', '1.112', '90%'], [5, '1.167', '1.125', '1.146', '87%'], [6, '1.200', '1.161', '1.181', '85%'], [8, '1.267', '1.241', '1.254', '80%'], [10, '1.333', '1.333', '1.333', '75%'], [12, '1.400', '1.440', '1.420', '70%']])}
<p>Two other formulas you may see give similar results for 5 reps at 100 kg: <strong>Lombardi</strong> (weight × reps<sup>0.10</sup>) gives 117.5 kg and <strong>O’Conner</strong> (weight × (1 + 0.025 × reps)) gives 112.5 kg. None is “correct” for everyone; they are all averages fitted to groups of lifters.</p>` },
      { h2: 'Worked examples in kg and lb', html: `<p>The method is the same whatever unit you use, because the formulas only scale the weight:</p>
${table(['Set', 'Epley', 'Brzycki', 'Estimated 1RM (avg)'], [['Squat 100 kg × 5', '116.7 kg', '112.5 kg', '115 kg'], ['Bench press 225 lb × 8', '285 lb', '279 lb', '282 lb'], ['Deadlift 140 kg × 3', '154 kg', '148 kg', '151 kg'], ['Overhead press 60 kg × 10', '80 kg', '80 kg', '80 kg'], ['Bench press 185 lb × 12', '259 lb', '266 lb', '263 lb']])}
<p>Notice the last row: at 12 reps the formulas start to disagree the other way round and the gap widens. That is a sign to use a heavier set for your estimate.</p>
<p>You can also run Epley backwards to see how many reps you should manage at a weight: <strong>reps = 30 × (1RM ÷ weight − 1)</strong>. With a 115 kg max, 100 kg works out at 4.5 reps, so 4 or 5 is about right.</p>` },
      { h2: 'Turning your 1RM into training weights', html: `<p>Once you have a number, programmes use percentages of it for different goals. These are the usual ranges, with the training weights for our 114.6 kg example:</p>
${table(['% of 1RM', 'Typical reps per set', 'Common use', 'From a 114.6 kg max'], [['60–65%', '12–15+', 'Warm-ups, technique, endurance', '69–75 kg'], ['70–75%', '8–12', 'Muscle growth', '80–86 kg'], ['80%', '6–8', 'Muscle growth and strength', '92 kg'], ['85%', '4–6', 'Strength', '97 kg'], ['90%', '2–4', 'Heavy strength work', '103 kg'], ['95%', '1–2', 'Peaking, testing', '109 kg']])}
<p>Round to the plates you have, usually to the nearest 2.5 kg or 5 lb. Many coaches also base programmes on a <strong>training max</strong> of about 90% of your estimate, which leaves room for bad days: 0.9 × 114.6 = 103 kg.</p>` },
      { h2: 'How to get an accurate estimate', html: `<ul><li><strong>Use a set of 3–10 reps.</strong> Estimates are most accurate close to the max. Above about 10–12 reps, endurance starts to matter more than strength and the formulas drift.</li><li><strong>Go close to failure.</strong> The formulas assume you could not have done another clean rep. If you stopped with three reps left, add them in your head or your estimate will be low.</li><li><strong>Count only clean reps.</strong> Half squats or bounced bench reps inflate the number.</li><li><strong>Estimate each lift separately.</strong> A squat max tells you nothing about your overhead press.</li><li><strong>Re-test every few weeks.</strong> Use a recent hard set, not one from months ago.</li></ul>
<p>Expect the estimate to be within a few percent for most trained lifters on the main barbell lifts. It can be further off for beginners, whose technique limits them more than strength, and for very high-rep sets.</p>
<p>Lifting is only part of getting stronger. Eating enough protein supports recovery; the ${L('protein-calculator', 'protein calculator')} gives a daily target for your weight, and our guide on ${L('blog/how-to-calculate-macros', 'how to calculate macros')} shows how protein fits into your calories. If you are not sure of your calorie needs, start with ${L('blog/how-to-calculate-tdee', 'how to calculate TDEE')}.</p>
<p class="text-sm text-muted">General information for healthy adults, not medical or coaching advice. Use safety bars or a spotter for heavy sets, and talk to a doctor before starting heavy lifting if you have an injury or health condition.</p>` },
    ],
    faqs: [
      { q: 'What is the most accurate one rep max formula?', a: 'No single formula wins for everyone. Epley and Brzycki are the most widely used and agree closely between about 3 and 10 reps; averaging them is a sensible estimate. Accuracy depends more on using a hard set of 3–10 clean reps than on the formula.' },
      { q: 'How do I calculate my one rep max without testing it?', a: 'Do a set of 3–10 reps close to failure, then use Epley: weight × (1 + reps ÷ 30). For example, 80 kg for 6 reps is 80 × 1.2 = 96 kg. Brzycki gives 80 × 36 ÷ 31 = 92.9 kg, so your max is about 94 kg.' },
      { q: 'What percentage of my one rep max should I lift?', a: 'Roughly 60–65% for warm-ups and technique, 70–80% for muscle growth in sets of 6–12, and 85–90% for strength in sets of 2–6. Many programmes take these percentages from a training max of about 90% of your estimated 1RM.' },
    ],
  },
  {
    slug: 'how-much-protein-do-i-need-per-day',
    title: 'How Much Protein Do I Need Per Day? By Weight & Goal',
    metaDescription: 'How much protein do I need per day? Grams per kg and per lb for each goal, a body-weight table, a worked example, protein per meal and food amounts.',
    focusKeyword: 'how much protein do i need per day',
    h1: 'How much protein do I need per day?',
    published: '2026-12-05', updated: '2026-12-05',
    tools: ['protein-calculator', 'macro-calculator', 'tdee-calculator'],
    summary: 'Multiply your body weight in kg by a factor for your goal: 0.8 g/kg if you are inactive (the RDA), about 1.1–1.4 g/kg with regular exercise, 1.6–2.2 g/kg to build muscle and 1.8–2.4 g/kg while losing fat. A 70 kg (154 lb) adult needs at least 56 g a day; the same person lifting weights to build muscle would aim for about 112–154 g.',
    body: [
      { h2: 'The short answer: grams per kilogram', html: `<p>Protein needs scale with body size, so they are given in <strong>grams of protein per kilogram of body weight per day</strong>. The calculation is one line:</p>
<p class="formula">Protein (g/day) = body weight (kg) × grams per kg for your goal</p>
<p>If you weigh yourself in pounds, divide by 2.205 to get kilograms first, or use the per-pound figures in the next table. The starting point for everyone is the <strong>Recommended Dietary Allowance (RDA) of 0.8 g/kg</strong>, set by the US National Academies. That is the amount that covers the basic needs of almost all healthy, inactive adults. It is a minimum, not an ideal: people who train, older adults and people losing weight usually do better with more.</p>
<p>The ${L('protein-calculator', 'protein calculator')} does this sum for you and splits the total across your meals.</p>` },
      { h2: 'Protein needs by goal', html: `<p>These are the ranges the calculator uses, drawn from the RDA and from sports-nutrition research such as the International Society of Sports Nutrition’s position stand and a 2018 meta-analysis that found muscle gains level off at around 1.6 g/kg, with 2.2 g/kg as a generous upper end:</p>
${table(['Goal', 'Grams per kg', 'Grams per lb', 'For 70 kg (154 lb)'], [['Inactive adult (RDA)', '0.8', '0.36', '56 g'], ['Regular exercise', '1.1–1.4', '0.50–0.64', '77–98 g'], ['Endurance training', '1.2–1.6', '0.54–0.73', '84–112 g'], ['Building muscle', '1.6–2.2', '0.73–1.0', '112–154 g'], ['Losing fat while training', '1.8–2.4', '0.82–1.09', '126–168 g']])}
<p>Why is the fat-loss range higher? When you eat fewer calories than you burn, the body is more likely to break down muscle along with fat. Extra protein, combined with resistance training, helps keep that muscle, and it also tends to keep you fuller on fewer calories.</p>
<p>Older adults are a special case. Expert groups such as the PROT-AGE study group suggest <strong>1.0–1.2 g/kg</strong> for healthy people over 65, and more when they are active, because the body uses protein less efficiently with age.</p>` },
      { h2: 'Daily protein by body weight', html: `<p>Find your weight to read off a daily range without doing the maths:</p>
${table(['Body weight', 'Inactive (0.8)', 'Regular exercise (1.1–1.4)', 'Building muscle (1.6–2.2)', 'Fat loss (1.8–2.4)'], [['50 kg · 110 lb', '40 g', '55–70 g', '80–110 g', '90–120 g'], ['60 kg · 132 lb', '48 g', '66–84 g', '96–132 g', '108–144 g'], ['70 kg · 154 lb', '56 g', '77–98 g', '112–154 g', '126–168 g'], ['80 kg · 176 lb', '64 g', '88–112 g', '128–176 g', '144–192 g'], ['90 kg · 198 lb', '72 g', '99–126 g', '144–198 g', '162–216 g'], ['100 kg · 220 lb', '80 g', '110–140 g', '160–220 g', '180–240 g']])}
<p>Most people do not need to sit at the top of a range. The lower end of the muscle-building range, 1.6 g/kg, captures most of the benefit for most lifters. The higher figures are mainly useful during a calorie deficit or if you find a higher-protein diet easier to stick to.</p>` },
      { h2: 'Worked example: an 80 kg lifter', html: `<p>Take a man who weighs 80 kg (176 lb), lifts weights three or four times a week and wants to build muscle:</p>
<ol><li>Low end: 80 × 1.6 = <strong>128 g</strong> a day.</li><li>High end: 80 × 2.2 = <strong>176 g</strong> a day.</li><li>He picks a middle-of-the-road target of 130 g, which is 130 × 4 = 520 kcal.</li><li>Spread over four meals, that is about <strong>32–33 g of protein per meal</strong>.</li></ol>
<p>In pounds the sum is the same: 176 lb × 0.73 = 128 g. A common gym rule of thumb, “1 gram per pound”, gives 176 g here. That is the top of the evidence-based range, not a requirement.</p>
<p>To see where those 520 kcal fit in a whole day, set a calorie target with the ${L('tdee-calculator', 'TDEE calculator')} and split it with the ${L('macro-calculator', 'macro calculator')}. Our guide on ${L('blog/how-to-calculate-macros', 'how to calculate macros')} shows protein, fat and carbs worked out together.</p>` },
      { h2: 'Current weight or goal weight?', html: `<p>The per-kilogram ranges were measured mostly in people of average build. If you carry a lot of excess body fat, multiplying your full weight gives a number that is higher than you need and hard to eat.</p>
<p>For example, someone who weighs 120 kg and aims to reach 90 kg, eating in a deficit at 1.8 g/kg, would get 216 g from their current weight but <strong>162 g</strong> from their goal weight. The goal-weight figure is the sensible one. If you know your body fat percentage, you can also base the target on lean body mass; the ${L('body-fat-calculator', 'body fat calculator')} estimates it with a tape measure.</p>` },
      { h2: 'How much protein per meal', html: `<p>Your daily total matters most, but spreading it out helps. A practical target is <strong>about 0.4 g/kg per meal over three to five meals</strong>, which works out at roughly 20–40 g for most adults. For our 80 kg lifter, 0.4 × 80 = 32 g per meal, and four meals reach 128 g.</p>
<p>Here is what about 130 g looks like as food. Amounts are typical label values and vary by brand and cut:</p>
${table(['Meal', 'Food', 'Protein'], [['Breakfast', '3 large eggs + 1 cup (240 ml) milk', 'about 26 g'], ['Snack', '170 g pot of plain Greek yogurt', 'about 17 g'], ['Lunch', '150 g cooked chicken breast', 'about 46 g'], ['Dinner', '150 g cooked salmon', 'about 33 g'], ['Snack', '2 tbsp peanut butter', 'about 7 g'], ['Total', '', 'about 129 g']])}
<p>Plant-based eaters can reach the same totals. One cup of cooked lentils has about 18 g of protein and 100 g of firm tofu around 15 g. Mixing sources over the day (beans, lentils, soy, grains, nuts) covers all the essential amino acids. A protein shake counts like any other food; one scoop of whey or plant powder is usually 20–25 g.</p>` },
      { h2: 'Too little, too much and when to ask a doctor', html: `<p>Signs that intake may be too low include slow recovery from training, losing strength during a diet and feeling hungry soon after meals. For most healthy adults, intakes up to about 2 g/kg are well studied and considered safe. US dietary guidance puts protein at <strong>10–35% of calories</strong> for adults; 130 g on a 2,250 kcal plan is about 23%, comfortably inside that range.</p>
<ul><li><strong>Kidney disease:</strong> follow your doctor’s protein advice rather than these ranges.</li><li><strong>Pregnancy and breastfeeding:</strong> needs go up; the RDA in pregnancy is about 71 g a day, and your midwife or doctor can advise.</li><li><strong>Children and teenagers</strong> have different requirements and should not use adult sports targets.</li></ul>
<p>If you train for strength, our guide on ${L('blog/how-to-calculate-one-rep-max', 'how to calculate one rep max')} helps you set training weights to match.</p>
<p class="text-sm text-muted">General information for healthy adults, not medical advice. Talk to a doctor or registered dietitian before major diet changes, especially if you have a health condition.</p>` },
    ],
    faqs: [
      { q: 'How much protein do I need per day to build muscle?', a: 'About 1.6–2.2 g per kg of body weight (0.73–1.0 g per lb), combined with resistance training. For a 70 kg person that is 112–154 g a day. Most of the benefit comes by about 1.6 g/kg.' },
      { q: 'Is 100 g of protein a day enough?', a: 'It depends on your weight and goal. 100 g is well above the RDA for anyone under 125 kg, and it covers regular exercise for most adults. For building muscle it suits someone around 60 kg; a heavier lifter would usually aim higher.' },
      { q: 'How do I calculate protein per day in pounds?', a: 'Multiply your weight in pounds by 0.36 for the RDA, about 0.5–0.64 with regular exercise or 0.73–1.0 to build muscle. A 180 lb person building muscle needs about 131–180 g a day.' },
    ],
  },
  {
    slug: 'what-is-a-healthy-bmi',
    title: 'What Is a Healthy BMI? Ranges, Chart and Limits',
    metaDescription: 'What is a healthy BMI? The adult ranges, a healthy-weight-by-height chart, a worked example, lower Asian cut-offs and what BMI cannot tell you.',
    focusKeyword: 'what is a healthy bmi',
    h1: 'What is a healthy BMI?',
    published: '2026-12-06', updated: '2026-12-06',
    tools: ['bmi-calculator', 'body-fat-calculator', 'ideal-weight-calculator'],
    summary: 'For most adults a healthy BMI is 18.5 to 24.9. Under 18.5 is underweight, 25 to 29.9 overweight and 30 or more obesity. Many health bodies use lower cut-offs (23 and 27.5) for people of South Asian, Chinese and some other Asian backgrounds. BMI is a screening number only: it cannot tell muscle from fat, so check your waist measurement too.',
    body: [
      { h2: 'The healthy BMI range for adults', html: `<p>Body mass index compares your weight with your height. The formula is:</p>
<p class="formula">BMI = weight (kg) ÷ height (m)²</p>
<p>In US units: <strong>BMI = 703 × weight (lb) ÷ height (in)²</strong>.</p>
<p>The World Health Organization groups adult results like this, and most national health services use the same bands:</p>
${table(['BMI', 'Category', 'What it usually means'], [['Below 18.5', 'Underweight', 'May point to too little energy or nutrition'], ['18.5–24.9', 'Healthy weight', 'Lowest average risk for most adults'], ['25–29.9', 'Overweight', 'Risk starts to rise, especially with a large waist'], ['30–34.9', 'Obesity class I', 'Clearly higher risk of type 2 diabetes and heart disease'], ['35–39.9', 'Obesity class II', 'Higher risk again'], ['40 and above', 'Obesity class III', 'Highest risk band']])}
<p>So the short answer to “what is a healthy BMI?” is <strong>18.5 to 24.9</strong>. That band is not magic. It comes from large population studies in which people inside it had, on average, the lowest rates of weight-related illness. It tells you about risk across a group, not a verdict on one person. The ${L('bmi-calculator', 'BMI calculator')} shows your number, its band and the weight range that keeps you inside 18.5–24.9 at your height.</p>` },
      { h2: 'Healthy weight for your height', html: `<p>Turning the range around gives a healthy weight band for any height: multiply your height in metres squared by 18.5 and by 24.9. Here it is worked out for common heights:</p>
${table(['Height', 'Healthy weight (kg)', 'Healthy weight (lb)'], [['5 ft 0 in · 152 cm', '43.0–57.8 kg', '95–127 lb'], ['5 ft 3 in · 160 cm', '47.4–63.8 kg', '104–141 lb'], ['5 ft 6 in · 168 cm', '52.0–70.0 kg', '115–154 lb'], ['5 ft 9 in · 175 cm', '56.8–76.5 kg', '125–169 lb'], ['6 ft 0 in · 183 cm', '61.9–83.3 kg', '136–184 lb'], ['6 ft 3 in · 190 cm', '67.1–90.4 kg', '148–199 lb']])}
<p>The band is wide on purpose. At 5 ft 9 in it spans more than 40 lb, because frame size, muscle and where you carry fat all vary. If you want one number instead of a range, the ${L('ideal-weight-calculator', 'ideal weight calculator')} compares the classic Devine, Robinson, Miller and Hamwi formulas, which usually land inside this band.</p>` },
      { h2: 'Worked example: 165 cm and 72 kg', html: `<p>Take a woman who is 165 cm tall (about 5 ft 5 in) and weighs 72 kg (159 lb):</p>
<ol><li>Height in metres squared: 1.65 × 1.65 = 2.7225.</li><li>BMI: 72 ÷ 2.7225 = <strong>26.4</strong>, which is in the overweight band.</li><li>Healthy range at her height: 2.7225 × 18.5 = 50.4 kg up to 2.7225 × 24.9 = <strong>67.8 kg</strong>.</li><li>Reaching the top of the healthy range would mean losing about 4.2 kg (9 lb), roughly 6% of her weight.</li></ol>
<p>The same sum in US units: a man who is 5 ft 9 in (69 in) and weighs 190 lb has a BMI of 703 × 190 ÷ 69² = 703 × 190 ÷ 4,761 = <strong>28.1</strong>. The top of his healthy range is 24.9 × 4,761 ÷ 703 ≈ 169 lb.</p>
<p>Before either of them sets a goal, though, the next two sections matter: a BMI of 26 or 28 means different things depending on waist size, muscle and ethnicity.</p>` },
      { h2: 'Lower cut-offs for Asian adults', html: `<p>People of South Asian, Chinese, Japanese and some other Asian backgrounds tend to carry more body fat, and develop type 2 diabetes, at a lower BMI than white Europeans. A WHO expert consultation in 2004 therefore suggested extra action points at <strong>23</strong> and <strong>27.5</strong>. The UK’s NICE guidance (updated in 2022) recommends using 23–27.4 as overweight and 27.5 or above as obesity for people of South Asian, Chinese, other Asian, Middle Eastern, Black African and African-Caribbean family background.</p>
<p>In practice, if one of those groups applies to you, a BMI of 23–24.9 is worth treating as an early warning rather than comfortably healthy. For the woman in the example above, that would mean an upper target of about 62.6 kg instead of 67.8 kg (2.7225 × 23).</p>` },
      { h2: 'What BMI cannot tell you', html: `<p>BMI uses only two numbers, so it misses a lot:</p>
<ul><li><strong>Muscle vs fat.</strong> A 1.80 m rugby player weighing 92 kg has a BMI of 28.4, “overweight”, even with little body fat. The ${L('body-fat-calculator', 'body fat calculator')} estimates fat percentage from a few tape measurements, which says far more for muscular people. Our guide to the ${L('blog/navy-tape-test-body-fat', 'Navy tape test')} explains how to measure.</li><li><strong>Where fat sits.</strong> Fat around the waist is more strongly linked to heart disease and diabetes than fat on the hips and thighs. Two people with the same BMI can have very different risk.</li><li><strong>Age.</strong> Older adults lose muscle, so a “healthy” BMI can hide low muscle mass. Some research suggests a BMI slightly above 25 is not linked to extra risk after about 65, but this is debated, and advice should come from a doctor.</li><li><strong>Children and teenagers.</strong> Under-18s are assessed with BMI-for-age percentile charts, not the adult bands.</li><li><strong>Pregnancy.</strong> BMI is not meaningful during pregnancy; pre-pregnancy BMI is used to guide weight gain instead.</li></ul>` },
      { h2: 'Add a waist check', html: `<p>Because BMI misses fat distribution, health bodies pair it with a waist measurement. Measure around your middle, halfway between the bottom of your ribs and the top of your hip bones, after breathing out normally.</p>
${table(['Measure', 'Lower risk', 'Higher risk'], [['Waist-to-height ratio (NICE)', 'Under 0.5', '0.5–0.59 raised; 0.6+ high'], ['Waist, men (US NIH)', '102 cm (40 in) or less', 'Over 102 cm (40 in)'], ['Waist, women (US NIH)', '88 cm (35 in) or less', 'Over 88 cm (35 in)']])}
<p>The waist-to-height rule is easy to remember: <strong>keep your waist to less than half your height</strong>. For the 165 cm woman, that means under 82.5 cm. With a waist of 84 cm her ratio is 84 ÷ 165 = 0.51, just over the line. Together with a BMI of 26.4, that suggests modest weight loss would be worthwhile, which a BMI alone could not show as clearly.</p>
<p>If you decide to change your weight, the ${L('tdee-calculator', 'TDEE calculator')} gives a daily calorie target, and our guide on ${L('blog/how-much-protein-do-i-need-per-day', 'how much protein you need per day')} helps keep muscle while you lose fat.</p>
<p class="text-sm text-muted">General information for adults, not medical advice. A doctor can interpret your BMI alongside blood pressure, blood tests and family history.</p>` },
    ],
    faqs: [
      { q: 'Is a BMI of 25 bad?', a: 'Not on its own. 25 is the start of the overweight band, where average risk begins to rise slowly. If your waist is under half your height and you are active, a BMI of 25 is usually not a concern. For people of Asian background, 23 is the suggested action point.' },
      { q: 'What is a healthy BMI for a woman?', a: 'The same as for men: 18.5 to 24.9 for adults. Women naturally carry more body fat than men at the same BMI, which is why waist and body fat limits differ by sex while the BMI bands do not.' },
      { q: 'Can you be healthy with a high BMI?', a: 'Sometimes. Muscular people often have a BMI over 25 with low body fat. But at a BMI of 30 or more, the average risk of diabetes, high blood pressure and joint problems is clearly higher, so it is worth checking waist size, blood pressure and blood tests with a doctor.' },
    ],
  },
  {
    slug: 'markup-vs-margin',
    title: 'Markup vs Margin: The Difference, Formulas and Chart',
    metaDescription: 'Markup vs margin explained: both formulas, a conversion chart, how to price for a target margin and the costly mistake of mixing them up.',
    focusKeyword: 'markup vs margin',
    h1: 'Markup vs margin: what is the difference?',
    published: '2026-12-07', updated: '2026-12-07',
    tools: ['profit-margin-calculator', 'markup-calculator', 'discount-calculator', 'break-even-calculator'],
    summary: 'Markup and margin use the same profit but divide it by different numbers. Markup is profit ÷ cost; margin is profit ÷ selling price. An item that costs $30 and sells for $50 makes $20 profit: a 66.7% markup but a 40% margin. Markup is always the bigger number, and a 100% markup equals a 50% margin.',
    body: [
      { h2: 'The one-line difference', html: `<p>Both numbers start from the same profit, the selling price minus what the item cost you. The only difference is what you divide that profit by:</p>
<p class="formula">Markup = (price − cost) ÷ cost × 100</p>
<p class="formula">Margin = (price − cost) ÷ price × 100</p>
<p><strong>Markup</strong> answers “how much did I add on top of my cost?” <strong>Margin</strong> answers “how much of each sale do I keep?” Because the price is always larger than the cost when you make a profit, margin is always the smaller of the two percentages. Margin can never reach 100% (that would mean the item cost nothing), while markup has no upper limit.</p>
<p>The ${L('profit-margin-calculator', 'profit margin calculator')} shows both numbers from a cost and a price, and the ${L('markup-calculator', 'markup calculator')} works forward from cost to a selling price.</p>` },
      { h2: 'Worked example: a $30 item sold for $50', html: `<p>Say you buy a product for $30 and sell it for $50:</p>
<ol><li>Profit: $50 − $30 = <strong>$20</strong>.</li><li>Markup: $20 ÷ $30 = 0.667, so <strong>66.7%</strong>.</li><li>Margin: $20 ÷ $50 = 0.40, so <strong>40%</strong>.</li></ol>
<p>Same sale, same $20, two very different percentages. Neither is wrong. They just describe the profit from different starting points. Problems begin only when someone quotes one and the listener hears the other.</p>
<p>Note that both figures here are <em>gross</em>: they cover the cost of the goods only. Shipping, payment fees, rent and wages come out later. If you sell online, the ${L('stripe-fee-calculator', 'Stripe fee')} and ${L('paypal-fee-calculator', 'PayPal fee')} calculators show how much of that $20 a payment processor takes.</p>` },
      { h2: 'Markup to margin conversion chart', html: `<p>You can switch between the two without knowing the cost or price at all:</p>
<p class="formula">Margin = markup ÷ (1 + markup)</p>
<p class="formula">Markup = margin ÷ (1 − margin)</p>
<p>Use decimals in these formulas (40% = 0.40). Here are the common pairs, worked out:</p>
${table(['Markup', 'Margin', 'Price for a $10 cost'], [['10%', '9.1%', '$11.00'], ['20%', '16.7%', '$12.00'], ['25%', '20%', '$12.50'], ['33.3%', '25%', '$13.33'], ['42.9%', '30%', '$14.29'], ['50%', '33.3%', '$15.00'], ['66.7%', '40%', '$16.67'], ['100%', '50%', '$20.00'], ['150%', '60%', '$25.00'], ['200%', '66.7%', '$30.00'], ['300%', '75%', '$40.00']])}
<p>Two pairs are worth remembering. A <strong>100% markup is a 50% margin</strong>; in retail this is called “keystone” pricing, where a shop doubles the wholesale cost. And a <strong>25% margin needs a 33.3% markup</strong>, which is why small percentage targets on the margin side turn into noticeably larger numbers on the markup side.</p>` },
      { h2: 'How to price for a target margin', html: `<p>Most businesses set goals as a margin (“we need 40% gross margin”) but buy stock at a cost. To get from one to the other, divide the cost by one minus the margin:</p>
<p class="formula">Price = cost ÷ (1 − target margin)</p>
<p>For a 40% margin on a $30 item: $30 ÷ (1 − 0.40) = $30 ÷ 0.60 = <strong>$50</strong>. Check it: $20 profit ÷ $50 price = 40%.</p>
<p>If you think in markup instead, multiply: <strong>price = cost × (1 + markup)</strong>. A 66.7% markup on $30 gives $30 × 1.667 = $50, the same answer.</p>
<p>Another example with a less round number: an item costs $12 and you want a 35% margin. $12 ÷ 0.65 = <strong>$18.46</strong>. That is a markup of 53.8%, and the table above shows the same pair (35% margin, 53.8% markup).</p>` },
      { h2: 'The costly mix-up', html: `<p>The most common pricing mistake is to want a certain margin but apply that percentage as a markup. Suppose you want a 40% margin on the $30 item and simply add 40%:</p>
${table(['', 'Added 40% to cost (wrong)', 'Divided by 0.60 (right)'], [['Selling price', '$42.00', '$50.00'], ['Profit per sale', '$12.00', '$20.00'], ['Actual margin', '28.6%', '40%'], ['Profit on 500 sales', '$6,000', '$10,000']])}
<p>Adding 40% to cost only delivers a 28.6% margin, and over 500 sales the gap is $4,000. The same trap catches people the other way round: a supplier who says “we work on a 50% margin” is charging a 100% markup on their cost, not 50%.</p>
<p>When you talk to buyers, suppliers or accountants, say which one you mean. “40% margin” and “40% markup” are different prices.</p>` },
      { h2: 'What discounts do to your margin', html: `<p>Discounts come off the price, so they eat into margin faster than people expect. Take the $50 item that cost $30 and put it on sale at 20% off:</p>
<ol><li>New price: $50 × 0.80 = $40.</li><li>Profit: $40 − $30 = $10, down from $20.</li><li>Margin: $10 ÷ $40 = <strong>25%</strong>, down from 40%.</li></ol>
<p>A 20% discount halved the profit on each sale. To earn the same $20 you would need to sell twice as many units during the sale. The ${L('discount-calculator', 'discount calculator')} gives the sale price, and the ${L('break-even-calculator', 'break-even calculator')} shows how many sales cover your fixed costs at the lower profit per unit.</p>
<p>Percentages that change can be confusing in general; our guide on ${L('blog/how-to-calculate-percentage-increase', 'how to calculate percentage increase')} explains why a rise and a fall of the same percentage do not cancel out, which is the same effect at work here.</p>` },
      { h2: 'Which one should you use?', html: `<ul><li><strong>Use margin</strong> for reporting and goals. Accounts, investors and most industry benchmarks quote gross margin, because it tells you what share of revenue is left to pay overheads.</li><li><strong>Use markup</strong> when setting prices from a cost, especially with many products. It is one multiplication: cost × 1.5 for a 50% markup.</li><li><strong>Use both</strong> when you set prices with markup but are judged on margin. Keep the conversion chart handy, or let the calculators do it.</li></ul>
<p>Whichever you pick, use the same one consistently across your price list and spreadsheets, and label the column.</p>` },
    ],
    faqs: [
      { q: 'Is a 50% markup the same as a 50% margin?', a: 'No. A 50% markup on a $10 cost gives a $15 price and a 33.3% margin. A 50% margin needs a 100% markup: a $10 cost sold for $20.' },
      { q: 'How do I convert markup to margin?', a: 'Divide the markup by one plus the markup, using decimals. A 25% markup is 0.25 ÷ 1.25 = 0.20, a 20% margin. To go back, divide the margin by one minus the margin: 0.20 ÷ 0.80 = 0.25.' },
      { q: 'Why is markup always higher than margin?', a: 'Both use the same profit, but markup divides it by the cost and margin divides it by the selling price. When you make a profit the price is bigger than the cost, so dividing by the price gives the smaller percentage.' },
    ],
  },
  {
    slug: 'how-to-calculate-break-even-point',
    title: 'How to Calculate Break-Even Point (Formula + Examples)',
    metaDescription: 'How to calculate break-even point in units and sales: the formula, a worked example with real costs, a price table and how to add a profit target.',
    focusKeyword: 'how to calculate break-even point',
    h1: 'How to calculate break-even point',
    published: '2026-12-08', updated: '2026-12-08',
    tools: ['break-even-calculator', 'profit-margin-calculator', 'markup-calculator', 'stripe-fee-calculator'],
    summary: 'Break-even units = fixed costs ÷ (price − variable cost per unit). The part in brackets is the contribution margin: what each sale puts towards your fixed costs. With $3,600 of monthly fixed costs, a $28 price and $10.81 of variable cost per item, each sale contributes $17.19, so you need 3,600 ÷ 17.19 = 209.4, rounded up to 210 sales a month.',
    body: [
      { h2: 'The break-even formula', html: `<p>Your break-even point is the number of sales at which total revenue exactly covers total costs. You make no profit and no loss. Every sale after that point adds profit; every sale short of it leaves part of your fixed costs unpaid.</p>
<p class="formula">Break-even units = fixed costs ÷ (price − variable cost per unit)</p>
<p>The formula needs three numbers, all for the same period (usually a month):</p>
<ul><li><strong>Fixed costs</strong> stay the same whether you sell one item or a thousand: rent, software subscriptions, insurance, loan repayments, salaries.</li><li><strong>Price</strong> is what the customer pays per unit, before any tax you collect for the government.</li><li><strong>Variable cost per unit</strong> is what each extra sale costs you: materials, packaging, shipping you pay for, and payment processing fees.</li></ul>
<p><strong>Price − variable cost</strong> is called the <em>contribution margin</em>. It is the slice of each sale left over to pay the fixed costs. Once those are covered, the same slice becomes profit. The ${L('break-even-calculator', 'break-even calculator')} does the division and rounds up for you.</p>` },
      { h2: 'Worked example: a small T-shirt shop', html: `<p>Say you print and sell T-shirts online for $28 each. Your fixed costs are $3,600 a month (studio rent, a heat press on finance, your website and design software). Each shirt has these variable costs:</p>
${table(['Variable cost', 'Per shirt'], [['Blank shirt', '$6.50'], ['Ink and transfer film', '$2.00'], ['Mailer bag and label', '$1.20'], ['Card fee (2.9% + 30¢ on $28)', '$1.11'], ['Total variable cost', '$10.81']])}
<ol><li>Contribution margin: $28.00 − $10.81 = <strong>$17.19</strong> per shirt.</li><li>Break-even units: $3,600 ÷ $17.19 = 209.4.</li><li>Round <strong>up</strong> to <strong>210 shirts a month</strong>. You cannot sell 0.4 of a shirt, and 209 would still leave you a few dollars short.</li></ol>
<p>Do not forget the payment fee. It looks small, but leaving it out here would make the break-even point 197 shirts instead of 210, which is 13 sales of false comfort every month. The ${L('stripe-fee-calculator', 'Stripe fee calculator')} shows the exact fee for your price and country.</p>` },
      { h2: 'Break-even point in sales dollars', html: `<p>If you sell many products at different prices, counting units gets awkward. Work in revenue instead, using the <em>contribution margin ratio</em>:</p>
<p class="formula">Contribution margin ratio = (price − variable cost) ÷ price</p>
<p class="formula">Break-even sales = fixed costs ÷ contribution margin ratio</p>
<p>For the T-shirt shop: $17.19 ÷ $28 = 0.614, so 61.4% of every dollar of sales goes towards fixed costs. $3,600 ÷ 0.614 = <strong>$5,865 of sales a month</strong>. That matches 209.4 shirts × $28; selling the full 210 shirts brings in $5,880.</p>
<p>With a mix of products, use the average contribution margin ratio across your sales. The ${L('profit-margin-calculator', 'profit margin calculator')} gives the margin for each product so you can check which ones pull the average up or down.</p>` },
      { h2: 'How price changes the break-even point', html: `<p>Price has the biggest effect on break-even because every extra dollar goes straight into the contribution margin (minus the small percentage the card processor keeps). Here is the same shop, with the same costs, at different prices:</p>
${table(['Price', 'Variable cost', 'Contribution', 'Break-even shirts', 'Break-even sales'], [['$24', '$10.70', '$13.30', '271', '$6,504'], ['$26', '$10.75', '$15.25', '237', '$6,162'], ['$28', '$10.81', '$17.19', '210', '$5,880'], ['$30', '$10.87', '$19.13', '189', '$5,670'], ['$32', '$10.93', '$21.07', '171', '$5,472'], ['$35', '$11.02', '$23.98', '151', '$5,285']])}
<p>Dropping from $28 to $24, a cut of about 14%, raises the break-even point from 210 to 271 shirts: 29% more sales just to stand still. Raising the price to $32 brings it down to 171. Whether customers will pay more is a separate question, but the table shows why small price changes matter. If you set prices by adding a percentage to cost, the ${L('markup-calculator', 'markup calculator')} turns a markup into a price.</p>` },
      { h2: 'Adding a profit target', html: `<p>Breaking even only means the business stops losing money. To find the sales you need for a set profit, add the profit to the fixed costs:</p>
<p class="formula">Units for a target profit = (fixed costs + target profit) ÷ contribution margin</p>
<p>If the T-shirt shop wants $2,000 profit a month: ($3,600 + $2,000) ÷ $17.19 = 325.8, so <strong>326 shirts</strong>. If you are the owner and pay yourself from that profit, you can instead put your target pay into fixed costs; the answer is the same.</p>
<p>Once you know your real sales, the <strong>margin of safety</strong> tells you how far they could fall before you start losing money. At 300 shirts a month: (300 − 210) ÷ 300 = <strong>30%</strong>. Sales could drop by almost a third before the month turns into a loss. Monthly profit at 300 shirts is 300 × $17.19 − $3,600 = $1,556.</p>` },
      { h2: 'What a sale or discount does to break-even', html: `<p>Discounts come off the price but not off your costs, so the contribution margin shrinks fast. Run the shop at 20% off ($22.40 a shirt):</p>
<ol><li>Variable cost: $9.70 + the card fee on $22.40 ($0.95) = $10.65.</li><li>Contribution: $22.40 − $10.65 = $11.75, down from $17.19.</li><li>Break-even: $3,600 ÷ $11.75 = 306.4, so <strong>307 shirts</strong> instead of 210.</li></ol>
<p>A 20% discount needs 46% more sales just to break even. Our guide on ${L('blog/markup-vs-margin', 'markup vs margin')} walks through the same effect from the margin side, and the guide on ${L('blog/how-to-calculate-percentage-increase', 'how to calculate percentage increase')} shows how to work out changes like that 46%.</p>` },
      { h2: 'Common mistakes', html: `<ul><li><strong>Mixing periods.</strong> Yearly insurance with monthly sales gives a nonsense answer. Divide annual costs by 12 first.</li><li><strong>Leaving out per-sale fees.</strong> Card fees, marketplace commissions and shipping you pay for are variable costs.</li><li><strong>Rounding down.</strong> Always round break-even units up to the next whole unit.</li><li><strong>Ignoring costs that step up.</strong> If selling more than 400 shirts means hiring help, your fixed costs jump at that point. Recalculate for each level.</li><li><strong>Treating break-even as a goal.</strong> It is the floor. Plan for a margin of safety above it.</li></ul>` },
    ],
    faqs: [
      { q: 'What is the formula for break-even point?', a: 'Break-even units = fixed costs ÷ (price − variable cost per unit). For sales in dollars, divide fixed costs by the contribution margin ratio, which is (price − variable cost) ÷ price.' },
      { q: 'Should break-even units be rounded up or down?', a: 'Up. If the formula gives 209.4, selling 209 units still leaves part of your fixed costs unpaid, so the break-even point is 210 units.' },
      { q: 'How can I lower my break-even point?', a: 'Raise the price, cut the variable cost per unit (cheaper supplies, lower fees, better shipping rates) or cut fixed costs. In the example, a $1 cut in variable cost brings break-even from 210 to 198 shirts, while cutting fixed costs by $600 brings it to 175.' },
    ],
  },
  {
    slug: 'how-to-calculate-a-discount',
    title: 'How to Calculate a Discount and Sale Price (Examples)',
    metaDescription: 'How to calculate a discount: the sale price formula, mental shortcuts for 10–50% off, stacked discounts, sales tax and how to find the original price.',
    focusKeyword: 'how to calculate a discount',
    h1: 'How to calculate a discount and sale price',
    published: '2026-12-09', updated: '2026-12-09',
    tools: ['discount-calculator', 'percentage-calculator', 'percentage-change-calculator'],
    summary: 'Sale price = original price × (1 − discount ÷ 100). For 25% off an $80 item: $80 × 0.75 = $60, so you save $20. Two discounts in a row multiply rather than add: 30% off and then an extra 20% off is 0.70 × 0.80 = 0.56 of the price, a 44% discount, not 50%.',
    body: [
      { h2: 'The discount formula', html: `<p>A percentage discount takes a share of the original price away. There are two numbers you usually want: how much you save and what you pay.</p>
<p class="formula">Amount saved = original price × discount ÷ 100</p>
<p class="formula">Sale price = original price × (1 − discount ÷ 100)</p>
<p>The second formula is the quicker one. Turn the discount into the share you <em>keep paying</em>: 20% off means you pay 80% of the price, so multiply by 0.80. 35% off means multiply by 0.65.</p>
<p>Worked example: a jacket costs $80 and is 25% off.</p>
<ol><li>Amount saved: $80 × 25 ÷ 100 = <strong>$20</strong>.</li><li>Sale price: $80 × 0.75 = <strong>$60</strong>.</li><li>Check: $60 + $20 = $80.</li></ol>
<p>The ${L('discount-calculator', 'discount calculator')} does both steps at once and can add a second discount and sales tax.</p>` },
      { h2: 'Mental shortcuts for common discounts', html: `<p>You rarely have a calculator out in a shop, and you don't need one for the usual percentages. Everything starts from 10%:</p>
<ul><li><strong>10% off:</strong> move the decimal point one place left. 10% of $64 is $6.40, so you pay $57.60.</li><li><strong>20% off:</strong> double the 10% figure. 20% of $64 is $12.80.</li><li><strong>5% off:</strong> half of 10%. 5% of $64 is $3.20.</li><li><strong>15% off:</strong> 10% + 5%. $6.40 + $3.20 = $9.60 off, so you pay $54.40.</li><li><strong>25% off:</strong> divide by 4. A quarter of $64 is $16.</li><li><strong>50% off:</strong> halve it.</li><li><strong>30% or 40% off:</strong> 10% times 3 or 4. 30% of $58 is $5.80 × 3 = $17.40, so you pay $40.60.</li></ul>
<p>For an awkward figure like 17% off, use the ${L('percentage-calculator', 'percentage calculator')}, or work out 10% + 5% + 2 × 1% and add them up.</p>` },
      { h2: 'Discount table: common percentages', html: `<p>Sale prices for three typical prices, with the amount saved in brackets:</p>
${table(['Discount', '$40 item', '$80 item', '$150 item'], [['10% off', '$36 ($4)', '$72 ($8)', '$135 ($15)'], ['15% off', '$34 ($6)', '$68 ($12)', '$127.50 ($22.50)'], ['20% off', '$32 ($8)', '$64 ($16)', '$120 ($30)'], ['25% off', '$30 ($10)', '$60 ($20)', '$112.50 ($37.50)'], ['30% off', '$28 ($12)', '$56 ($24)', '$105 ($45)'], ['40% off', '$24 ($16)', '$48 ($32)', '$90 ($60)'], ['50% off', '$20 ($20)', '$40 ($40)', '$75 ($75)'], ['70% off', '$12 ($28)', '$24 ($56)', '$45 ($105)']])}
<p>A quick sense check: the amount saved and the sale price must always add up to the original price.</p>` },
      { h2: 'Stacked discounts: why 30% + 20% is not 50%', html: `<p>Shops often advertise "an extra 20% off sale prices". The extra discount is taken from the price that is already reduced, not from the original, so the two percentages multiply:</p>
<p class="formula">Combined discount = 1 − (1 − D1 ÷ 100) × (1 − D2 ÷ 100)</p>
<p>For 30% off plus an extra 20%: 0.70 × 0.80 = 0.56. You pay 56% of the original price, which is a <strong>44% discount</strong>. On a $100 item that is $56, not the $50 that "50% off" would give.</p>
<p>Here is how common combinations work out:</p>
${table(['Deal', 'Looks like', 'Real discount', 'You pay on $100'], [['20% + extra 10%', '30%', '28%', '$72'], ['25% + extra 10%', '35%', '32.5%', '$67.50'], ['30% + extra 20%', '50%', '44%', '$56'], ['40% + extra 20%', '60%', '52%', '$48'], ['50% + extra 20%', '70%', '60%', '$40'], ['50% + extra 50%', '100% (free)', '75%', '$25']])}
<p>The order does not matter: 20% then 30% gives the same 44%. What matters is that the real saving is always smaller than the sum.</p>` },
      { h2: 'Adding sales tax after a discount', html: `<p>In most places, sales tax is charged on the price you actually pay, so apply the discount first and the tax second:</p>
<p class="formula">Total = original price × (1 − discount ÷ 100) × (1 + tax rate ÷ 100)</p>
<p>A $80 item at 25% off with 8.25% sales tax: $80 × 0.75 = $60, then $60 × 1.0825 = <strong>$64.95</strong>. The tax is $4.95, not the $6.60 you would pay on the full price. Manufacturer coupons can be an exception in some US states, where tax is charged on the pre-coupon price; your receipt shows which way it was done.</p>` },
      { h2: 'Working backwards: original price and discount percentage', html: `<p><strong>Finding the original price.</strong> If a tag only shows the sale price, divide by the share you pay:</p>
<p class="formula">Original price = sale price ÷ (1 − discount ÷ 100)</p>
<p>A coat marked "$51 after 40% off" was $51 ÷ 0.60 = <strong>$85</strong>. Don't add 40% back on: $51 × 1.40 = $71.40, which is wrong, because the 40% was taken from $85, not from $51.</p>
<p><strong>Finding the discount percentage.</strong> If you know both prices:</p>
<p class="formula">Discount % = (original − sale) ÷ original × 100</p>
<p>Shoes cut from $85 to $63.75: ($85 − $63.75) ÷ $85 × 100 = <strong>25% off</strong>. This is the same calculation as a percentage decrease, which the ${L('percentage-change-calculator', 'percentage change calculator')} handles directly. Our guide on ${L('blog/how-to-calculate-percentage-increase', 'how to calculate percentage increase')} explains why a 20% cut needs a 25% rise to get back to where you started: $100 × 0.80 = $80, and $20 is 25% of $80.</p>` },
      { h2: 'Comparing deals that are worded differently', html: `<p>Turn every offer into "what share of the price do I pay" and compare those:</p>
<ul><li><strong>Buy one, get one half price</strong> on two $30 items: you pay $30 + $15 = $45 for $60 of goods, which is 25% off each item, but only if you wanted two.</li><li><strong>Buy one, get one free</strong> is 50% off when you need two, and 0% off when you only needed one.</li><li><strong>$15 off a $60 order</strong> is 25% off. The same $15 off a $100 order is only 15%.</li><li><strong>Spend $100, save $20</strong> is 20% off at exactly $100 and less above it.</li></ul>
<p>If you sell things rather than buy them, the effect runs the other way: a discount comes straight out of your margin. The guide on ${L('blog/markup-vs-margin', 'markup vs margin')} shows how quickly a sale eats into profit.</p>` },
      { h2: 'Common mistakes', html: `<ul><li><strong>Adding stacked discounts.</strong> 30% + 20% is 44%, not 50%. Multiply the shares you pay.</li><li><strong>Reversing a discount by adding the same percentage.</strong> To undo 20% off, divide by 0.80; adding 20% back gives too little.</li><li><strong>Taxing the full price.</strong> Usually tax applies to the discounted price.</li><li><strong>Forgetting minimum-spend rules.</strong> A fixed amount off is a smaller percentage on a bigger order.</li><li><strong>Rounding too early.</strong> Round only the final price, to the cent.</li></ul>` },
    ],
    faqs: [
      { q: 'How do I calculate 20% off a price?', a: 'Multiply the price by 0.80. For $65: $65 × 0.80 = $52, so you save $13. In your head: 10% of $65 is $6.50, double it to $13, and take that off.' },
      { q: 'Is 30% off plus an extra 20% off the same as 50% off?', a: 'No. The extra 20% comes off the already reduced price, so you pay 0.70 × 0.80 = 56% of the original. That is a 44% discount: $56 on a $100 item instead of $50.' },
      { q: 'How do I find the original price from the sale price?', a: 'Divide the sale price by the share you paid. If $51 is the price after 40% off, the original was $51 ÷ 0.60 = $85.' },
    ],
  },
  {
    slug: 'paypal-fees-explained',
    title: 'PayPal Fees Explained: Domestic vs International',
    metaDescription: 'PayPal fees explained: US rates for checkout, invoices and cards, the extra 1.5% on international payments, currency conversion and refunds.',
    focusKeyword: 'paypal fees explained',
    h1: 'PayPal fees explained: domestic vs international payments',
    published: '2026-12-10', updated: '2026-12-10',
    tools: ['paypal-fee-calculator', 'stripe-fee-calculator', 'profit-margin-calculator'],
    summary: 'For a US seller, a standard PayPal Checkout payment costs 3.49% + $0.49, so a $100 sale nets $96.02. If the buyer is in another country, PayPal adds 1.50%, making it 4.99% + $0.49: the same $100 nets $94.52. Converting the money to another currency costs a further 3–4% spread. Rates are from PayPal’s US merchant fee page as of November 2026.',
    body: [
      { h2: 'How a PayPal fee is built', html: `<p>Almost every PayPal business fee has the same two parts: a <strong>percentage of the payment</strong> and a <strong>fixed fee</strong> that depends on the currency you receive.</p>
<p class="formula">Fee = payment × rate + fixed fee</p>
<p class="formula">You receive = payment − fee</p>
<p>Worked example: a customer in the US pays you $100 through PayPal Checkout.</p>
<ol><li>Percentage part: $100 × 3.49% = $3.49.</li><li>Fixed fee: $0.49.</li><li>Total fee: <strong>$3.98</strong>. You receive <strong>$96.02</strong>.</li></ol>
<p>Because the fixed fee does not shrink with the payment, small payments lose a much bigger share. A $10 sale costs $0.84, which is 8.4% of the money. A $1,000 sale costs $35.39, about 3.5%. The ${L('paypal-fee-calculator', 'PayPal fee calculator')} runs this sum for any amount and lets you edit the rate and fixed fee.</p>` },
      { h2: 'US PayPal fees by payment type', html: `<p>These are the main rates on PayPal’s US merchant fee schedule (last updated 23 November 2026). The fixed fee for payments received in US dollars is $0.49, except for micropayments.</p>
${table(['How you get paid', 'Rate', 'Fee on $100'], [['PayPal Checkout, Pay with Venmo, guest checkout', '3.49% + $0.49', '$3.98'], ['Invoice paid with PayPal', '3.49% + $0.49', '$3.98'], ['Invoice or checkout paid by card, Apple Pay', '2.99% + $0.49', '$3.48'], ['Invoice paid with Pay Later', '4.99% + $0.49', '$5.48'], ['Invoice paid by bank (ACH)', '1%, max $10', '$1.00'], ['Send/receive money for goods and services', '2.99%', '$2.99'], ['Micropayments (if enabled)', '4.99% + $0.09', '$5.08']])}
<p>The “goods and services” row is the button people use when they pay a seller from the PayPal app rather than through a checkout page. PayPal’s table lists only a percentage for it; your transaction details always show the exact fee taken, so check one payment to confirm what your account is charged.</p>
<p>The fixed fee changes with the currency you receive: it is AUD 0.59, CAD 0.59, EUR 0.39, GBP 0.39 and USD 0.49 on the same schedule.</p>` },
      { h2: 'International payments: the extra 1.5%', html: `<p>When the buyer’s PayPal account is registered in a different country from yours, the payment is “international”. PayPal charges the normal domestic fee <em>plus</em> an extra percentage, which is 1.50% for commercial transactions on the current US schedule:</p>
<p class="formula">International fee = payment × (domestic rate + 1.50%) + fixed fee</p>
<p>For a standard checkout payment that is 4.99% + $0.49. The table compares domestic and international payments at common amounts:</p>
${table(['Payment', 'Domestic fee', 'You get', 'International fee', 'You get'], [['$10', '$0.84', '$9.16', '$0.99', '$9.01'], ['$25', '$1.36', '$23.64', '$1.74', '$23.26'], ['$50', '$2.24', '$47.76', '$2.99', '$47.01'], ['$100', '$3.98', '$96.02', '$5.48', '$94.52'], ['$250', '$9.22', '$240.78', '$12.97', '$237.03'], ['$500', '$17.94', '$482.06', '$25.44', '$474.56'], ['$1,000', '$35.39', '$964.61', '$50.39', '$949.61']])}
<p>Figures use 3.49% + $0.49 (domestic) and 4.99% + $0.49 (international), rounded to the cent. PayPal’s own rounding can differ by a cent.</p>` },
      { h2: 'Currency conversion: the fee people miss', html: `<p>The 1.5% international fee is only half the story for freelancers paid from abroad. If the money arrives in a currency you then convert, PayPal applies its own exchange rate with a spread built in. The US schedule lists a <strong>3.00%</strong> spread for most conversions and <strong>4.00%</strong> when a buyer pays in a currency different from the one the item is listed in.</p>
<p>Worked example: a US freelancer invoices a client in Germany for €200 and converts the balance to dollars.</p>
<ol><li>Transaction fee in euros: €200 × 4.99% + €0.39 = €10.37, leaving €189.63.</li><li>Conversion spread: about 3% of €189.63, roughly €5.69 lost to the exchange rate.</li><li>Together that is about €16 of the €200, or 8%.</li></ol>
<p>That is why the calculator has an “Extra %” field: put the conversion spread there to see what really lands in your account. If you invoice abroad often, pricing in your own currency or holding the foreign balance until you need it can reduce how often you pay the spread.</p>` },
      { h2: 'How much to charge so you receive an exact amount', html: `<p>Adding 3.49% to your price is not quite enough, because the fee is also charged on the extra you add. Work backwards instead:</p>
<p class="formula">Amount to request = (amount you want + fixed fee) ÷ (1 − rate)</p>
<p>To receive $500 from a US client: ($500 + $0.49) ÷ 0.9651 = <strong>$518.59</strong>. From a client abroad: ($500 + $0.49) ÷ 0.9501 = <strong>$526.78</strong>.</p>
${table(['You want to receive', 'Request (domestic)', 'Request (international)'], [['$100', '$104.13', '$105.77'], ['$500', '$518.59', '$526.78'], ['$1,000', '$1,036.67', '$1,053.04']])}
<p>Before you add fees to an invoice, check your PayPal user agreement and local rules on surcharges, and make sure the extra is shown clearly. Building the fee into your normal price is often simpler; the guide on ${L('blog/markup-vs-margin', 'markup vs margin')} shows how to price for the margin you want, and the ${L('profit-margin-calculator', 'profit margin calculator')} checks what is left after costs.</p>` },
      { h2: 'Micropayments: cheaper below about $27', html: `<p>PayPal offers a micropayments rate of 4.99% + $0.09 for sellers who mainly take small payments. It has a higher percentage but a much smaller fixed fee, so it only wins on small sales. The two fees are equal where 3.49% × P + $0.49 = 4.99% × P + $0.09, which gives P = $0.40 ÷ 1.5% ≈ <strong>$26.67</strong>.</p>
<ul><li>$5 sale: $0.66 at the standard rate, $0.34 with micropayments.</li><li>$10 sale: $0.84 vs $0.59.</li><li>$30 sale: $1.54 vs $1.59, so the standard rate is now cheaper.</li></ul>
<p>Micropayments pricing has to be set up on the account, and it applies to all payments on it, so it only makes sense if most of your sales are small.</p>` },
      { h2: 'Refunds, disputes and chargebacks', html: `<p>Refunding a buyer is free, but under the current US terms the fees you paid when you received the payment are <strong>not returned</strong>, for full and partial refunds. Refund a $100 checkout sale and you are out the $3.98.</p>
<p>Disputes cost more. The US schedule lists a $15 standard dispute fee ($30 for sellers with a high share of disputes) and a $20 chargeback fee on card payments not made through a PayPal account. Clear item descriptions and tracking numbers prevent more of these costs than any rate change.</p>` },
      { h2: 'Personal payments and how PayPal compares', html: `<p>Sending money to friends and family inside the US from a PayPal balance or bank account is normally free, while card-funded and cross-border personal payments have their own fees on PayPal’s consumer fee page. Do not ask customers to pay you as “friends and family” to avoid fees: those payments are not covered by PayPal’s purchase or seller protection.</p>
<p>For comparison, Stripe’s standard US online card rate is 2.9% + 30¢, so a $100 card payment costs $3.20 there against $3.98 through PayPal Checkout. Many shops offer both because buyers like paying with PayPal. The ${L('stripe-fee-calculator', 'Stripe fee calculator')} gives the same breakdown for Stripe, and if you are weighing fees against a sale, our guide on ${L('blog/how-to-calculate-break-even-point', 'how to calculate a break-even point')} shows how payment fees change the number of sales you need.</p>` },
    ],
    faqs: [
      { q: 'How much does PayPal take from $100?', a: 'For a domestic US PayPal Checkout or invoice payment, $3.98 (3.49% + $0.49), so you receive $96.02. From a buyer in another country it is $5.48 (4.99% + $0.49), leaving $94.52, before any currency conversion.' },
      { q: 'What is the PayPal international fee?', a: 'On the current US schedule it is an extra 1.50% on top of the domestic rate for commercial payments from buyers in another country. Converting the money to a different currency adds a separate spread of about 3–4%.' },
      { q: 'Does PayPal refund its fee when I refund a customer?', a: 'No. Under PayPal’s current US terms there is no charge to make a refund, but the fees you paid to receive the original payment are not returned, for full or partial refunds.' },
    ],
  },
  {
    slug: 'stripe-fees-explained',
    title: 'Stripe Fees Explained: US, International Cards and ACH',
    metaDescription: 'Stripe fees explained: 2.9% + 30¢ for US cards, the extra 1.5% on international cards, 1% currency conversion, ACH, disputes and refunds.',
    focusKeyword: 'stripe fees explained',
    h1: 'Stripe fees explained: US cards, international cards and ACH',
    published: '2026-12-11', updated: '2026-12-11',
    tools: ['stripe-fee-calculator', 'paypal-fee-calculator', 'profit-margin-calculator'],
    summary: 'Stripe’s standard US price for an online card payment is 2.9% + 30¢, so a $100 charge costs $3.20 and you receive $96.80. A card issued outside the US adds 1.5% (4.4% + 30¢, or $4.70 on $100), and converting the currency adds another 1% (5.4% + 30¢, or $5.70). ACH bank debits cost 0.8% with a $5 cap. Rates are from Stripe’s US pricing page as of December 2026.',
    body: [
      { h2: 'How a Stripe fee is worked out', html: `<p>A Stripe card fee has two parts: a <strong>percentage</strong> of the charge and a <strong>fixed fee</strong> per successful payment. On Stripe’s standard US pricing the fixed fee is 30¢ for online cards.</p>
<p class="formula">Fee = charge × rate + $0.30</p>
<p class="formula">You receive = charge − fee</p>
<p>Worked example: a customer in the US pays $100 by card on your website.</p>
<ol><li>Percentage part: $100 × 2.9% = $2.90.</li><li>Fixed fee: $0.30.</li><li>Total fee: <strong>$3.20</strong>. Your payout is <strong>$96.80</strong>.</li></ol>
<p>The fixed 30¢ matters most on small sales. On a $10 charge the fee is $0.59, which is 5.9% of the money. On $1,000 it is $29.30, or 2.93%. The ${L('stripe-fee-calculator', 'Stripe fee calculator')} does this for any amount, and every rate in it can be edited to match your account.</p>` },
      { h2: 'Stripe fees by payment type', html: `<p>These are the standard rates on Stripe’s US pricing page. They apply to accounts on standard pricing; businesses with large volume can ask Stripe for custom rates.</p>
${table(['Payment type', 'Rate', 'Fee on $100'], [['ACH Direct Debit', '0.8%, max $5', '$0.80'], ['In person (Terminal), US card', '2.7% + $0.05', '$2.75'], ['Online, US card', '2.9% + $0.30', '$3.20'], ['Online, card typed in manually', '3.4% + $0.30', '$3.70'], ['Online, international card', '4.4% + $0.30', '$4.70'], ['International card + currency conversion', '5.4% + $0.30', '$5.70']])}
<p>The extras stack on top of the base rate: <strong>+0.5%</strong> for manually entered cards, <strong>+1.5%</strong> for international cards and <strong>+1%</strong> when currency conversion is needed. In-person payments with a card issued abroad also carry the +1.5%.</p>` },
      { h2: 'International cards: the extra 1.5%', html: `<p>A card is “international” when it was issued in a different country from your Stripe account. A US business selling to a customer with a UK or Canadian card pays the normal 2.9% plus 1.5%:</p>
<p class="formula">International card fee = charge × 4.4% + $0.30</p>
<p>The table compares a US card with an international card, and with an international card where the money is also converted from another currency.</p>
${table(['Charge', 'US card fee', 'You get', 'International card', 'You get', '+ conversion', 'You get'], [['$10', '$0.59', '$9.41', '$0.74', '$9.26', '$0.84', '$9.16'], ['$25', '$1.03', '$23.97', '$1.40', '$23.60', '$1.65', '$23.35'], ['$50', '$1.75', '$48.25', '$2.50', '$47.50', '$3.00', '$47.00'], ['$100', '$3.20', '$96.80', '$4.70', '$95.30', '$5.70', '$94.30'], ['$250', '$7.55', '$242.45', '$11.30', '$238.70', '$13.80', '$236.20'], ['$500', '$14.80', '$485.20', '$22.30', '$477.70', '$27.30', '$472.70'], ['$1,000', '$29.30', '$970.70', '$44.30', '$955.70', '$54.30', '$945.70']])}
<p>Rounded to the cent. Stripe’s own rounding can differ by a cent on some amounts.</p>` },
      { h2: 'Currency conversion: the second 1%', html: `<p>Currency conversion is charged when the currency the customer pays in is different from the currency Stripe pays out to you. If you charge a customer in euros and your US account settles in dollars, Stripe converts the money and adds 1% on top of the card fee.</p>
<p>Worked example: a US freelancer bills a client in Germany the equivalent of $200, charged in euros, and the client pays with a German card.</p>
<ol><li>Base rate 2.9% + international card 1.5% + conversion 1% = 5.4%.</li><li>Fee: $200 × 5.4% + $0.30 = <strong>$11.10</strong>.</li><li>Payout: $188.90, against $193.90 if the same $200 came from a US card.</li></ol>
<p>You can avoid the 1% by charging in your own currency (the customer’s bank may then convert it on their side) or by holding a balance in the foreign currency where Stripe supports that. You cannot avoid the 1.5% on a foreign card, so it is worth building into prices for overseas customers.</p>` },
      { h2: 'How much to charge to receive an exact amount', html: `<p>Adding 2.9% to an invoice is not enough, because Stripe charges its percentage on the higher total too. On a $500 invoice, adding 2.9% gives $514.50, but the fee on $514.50 is $15.22, so you receive only $499.28. Work backwards instead:</p>
<p class="formula">Amount to charge = (amount you want + $0.30) ÷ (1 − rate)</p>
<p>To receive $500 from a US card: ($500 + $0.30) ÷ 0.971 = <strong>$515.24</strong>. Check: $515.24 × 2.9% + $0.30 = $15.24, leaving $500.00.</p>
${table(['You want to receive', 'Charge (US card)', 'Charge (international)', 'Charge (international + conversion)'], [['$100', '$103.30', '$104.92', '$106.03'], ['$500', '$515.24', '$523.33', '$528.86'], ['$1,000', '$1,030.18', '$1,046.34', '$1,057.40'], ['$2,000', '$2,060.04', '$2,092.36', '$2,114.48']])}
<p>The calculator’s “what to charge” mode uses this formula. Before passing fees to customers, check the card network and state rules on surcharges where you sell. Many businesses simply set prices that already cover fees; the guide on ${L('blog/markup-vs-margin', 'markup vs margin')} shows how to price for the margin you want.</p>` },
      { h2: 'ACH bank payments: cheaper for large invoices', html: `<p>ACH Direct Debit takes money straight from a US bank account. Stripe charges 0.8% per successful payment, capped at $5. The cap is reached at $5 ÷ 0.8% = <strong>$625</strong>, so every payment above that costs exactly $5.</p>
<ul><li>$100 by ACH: $0.80 (card: $3.20).</li><li>$500 by ACH: $4.00 (card: $14.80).</li><li>$1,000 by ACH: $5.00 (card: $29.30).</li><li>$5,000 by ACH: $5.00 (card: $145.30).</li></ul>
<p>The trade-off is speed: bank debits take several business days to confirm, and a payment can still fail after it was started. For large B2B invoices and retainers the saving is usually worth the wait.</p>` },
      { h2: 'Refunds, disputes and payouts', html: `<p><strong>Refunds:</strong> Stripe does not charge to issue a card refund, but the processing and currency conversion fees from the original payment are <strong>not returned</strong>. Refund a $100 US card sale and you are $3.20 down.</p>
<p><strong>Disputes:</strong> each chargeback costs <strong>$15</strong>, and Stripe returns the fee if you win the dispute. On a $40 sale that is lost to a dispute, you lose the $40, the $1.46 processing fee and the $15 fee: $56.46 in total. Clear product descriptions, a recognisable statement descriptor and quick replies to customers prevent many disputes.</p>
<p><strong>Payouts:</strong> standard payouts to your bank account have no extra fee on standard pricing. Instant Payouts, which arrive within minutes, cost 1.5% of the amount with a 50¢ minimum, so paying out $1,000 instantly costs $15.</p>` },
      { h2: 'Stripe vs PayPal on the same sale', html: `<p>For a US seller, a standard PayPal Checkout payment costs 3.49% + $0.49, compared with Stripe’s 2.9% + 30¢ for a US card. On $100 that is $3.98 against $3.20; on $1,000 it is $35.39 against $29.30. For a foreign buyer, both add 1.5%: $5.48 on PayPal and $4.70 on Stripe for a $100 sale. Our guide to ${L('blog/paypal-fees-explained', 'PayPal fees')} has the full PayPal schedule, and the ${L('paypal-fee-calculator', 'PayPal fee calculator')} runs the same sums.</p>
<p>The cheapest processor is not always the best choice, because many buyers prefer to pay with a PayPal account. What matters is knowing your real fee per sale. Payment fees are a variable cost, so they also change how many sales you need to cover your overheads; see ${L('blog/how-to-calculate-break-even-point', 'how to calculate a break-even point')} and check what is left after fees with the ${L('profit-margin-calculator', 'profit margin calculator')}.</p>` },
    ],
    faqs: [
      { q: 'How much does Stripe take from $100?', a: 'For an online payment with a US card on standard pricing, $3.20 (2.9% + 30¢), so you receive $96.80. With an international card it is $4.70 (4.4% + 30¢), and $5.70 if currency conversion is also needed.' },
      { q: 'What is Stripe’s international card fee?', a: 'Stripe adds 1.5% to the base rate when the card was issued in a different country from your account, so a US online payment with a foreign card costs 4.4% + 30¢. A further 1% applies if the payment needs currency conversion.' },
      { q: 'Does Stripe return its fees when I refund a payment?', a: 'No. Stripe does not charge to issue a card refund, but the processing and currency conversion fees from the original payment are not returned.' },
    ],
  },
  {
    slug: 'cm-to-inches-chart',
    title: 'CM to Inches Chart for Clothing and Paper Sizes',
    metaDescription: 'A cm to inches chart for everyday sizes: waist and height, A4 vs US Letter paper, photo frames and luggage, plus the 2.54 rule and fraction rounding.',
    focusKeyword: 'cm to inches chart',
    h1: 'CM to inches chart for clothing and paper sizes',
    published: '2026-12-12', updated: '2026-12-12',
    tools: ['cm-to-inches', 'inches-to-cm', 'length-converter'],
    summary: 'Divide centimeters by 2.54 to get inches: 30 cm ÷ 2.54 = 11.81 in. One inch is exactly 2.54 cm, so 21.59 × 27.94 cm is exactly 8.5 × 11 in (US Letter), while A4 paper (21 × 29.7 cm) is about 8.27 × 11.69 in. A waist of 81 cm is about 32 in, and a height of 175 cm is about 5 ft 9 in.',
    body: [
      { h2: 'The rule: divide by 2.54', html: `<p>Since 1959 the inch has been defined as exactly 2.54 centimeters. That makes every conversion a single division:</p>
<p class="formula">inches = centimeters ÷ 2.54</p>
<p class="formula">centimeters = inches × 2.54</p>
<p>Worked example: a picture frame is 30 cm wide. 30 ÷ 2.54 = <strong>11.81 inches</strong>. Going the other way, a 4-inch phone stand is 4 × 2.54 = <strong>10.16 cm</strong>.</p>
<p>For a rough figure in your head, multiply centimeters by 0.4. 30 × 0.4 = 12, which is close to the real 11.81. The shortcut always reads slightly high (by about 1.6%), so use the exact division for anything you are cutting, ordering or printing. The ${L('cm-to-inches', 'cm to inches converter')} does the division for you and shows feet and inches too; the ${L('inches-to-cm', 'inches to cm converter')} goes the other way.</p>` },
      { h2: 'Quick cm to inches chart', html: `<p>Common lengths rounded to two decimals, with the nearest practical fraction for a tape measure:</p>
${table(['Centimeters', 'Inches (decimal)', 'Nearest fraction'], [['1 cm', '0.39 in', 'just over 3/8 in'], ['2.5 cm', '0.98 in', 'about 1 in'], ['5 cm', '1.97 in', 'about 2 in'], ['10 cm', '3.94 in', '3 15/16 in'], ['15 cm', '5.91 in', '5 7/8 in'], ['20 cm', '7.87 in', '7 7/8 in'], ['25 cm', '9.84 in', '9 13/16 in'], ['30 cm', '11.81 in', '11 13/16 in'], ['40 cm', '15.75 in', '15 3/4 in'], ['50 cm', '19.69 in', '19 11/16 in'], ['60 cm', '23.62 in', '23 5/8 in'], ['80 cm', '31.50 in', '31 1/2 in'], ['100 cm', '39.37 in', '39 3/8 in'], ['150 cm', '59.06 in', '59 1/16 in']])}
<p>To turn a decimal into sixteenths, multiply the part after the point by 16 and round: 0.94 × 16 = 15.0, so 3.94 in is 3 15/16 in.</p>` },
      { h2: 'Paper sizes: A4 vs US Letter in inches', html: `<p>Most of the world uses ISO paper sizes in millimeters, while the US and Canada use inch-based sizes. They look similar but are not interchangeable, which is why a document set up for A4 can lose its bottom line when printed on Letter.</p>
${table(['Paper', 'Size in cm', 'Size in inches'], [['A5', '14.8 × 21', '5.83 × 8.27'], ['B5', '17.6 × 25', '6.93 × 9.84'], ['A4', '21 × 29.7', '8.27 × 11.69'], ['US Letter', '21.59 × 27.94', '8.5 × 11'], ['US Legal', '21.59 × 35.56', '8.5 × 14'], ['A3', '29.7 × 42', '11.69 × 16.54'], ['Tabloid / Ledger', '27.94 × 43.18', '11 × 17']])}
<p>A4 is about 0.23 in (6 mm) narrower than Letter and 0.69 in (1.8 cm) taller. If you see 21.6 cm on a product listing, it is almost always the width of Letter paper rounded up: 21.59 ÷ 2.54 = 8.5 in exactly. A sheet that measures 21.0 cm wide is A4.</p>` },
      { h2: 'Clothing: waist, chest and inseam', html: `<p>Jeans and trousers sold in inches use the waist measurement as the size (W32 means a 32-inch waist), while European and Asian labels often give centimeters. Measure around your natural waist with a soft tape, then divide by 2.54:</p>
${table(['Waist in cm', 'Inches', 'Usual label'], [['66 cm', '26.0 in', 'W26'], ['71 cm', '28.0 in', 'W28'], ['76 cm', '29.9 in', 'W30'], ['81 cm', '31.9 in', 'W32'], ['86 cm', '33.9 in', 'W34'], ['91 cm', '35.8 in', 'W36'], ['97 cm', '38.2 in', 'W38'], ['102 cm', '40.2 in', 'W40'], ['107 cm', '42.1 in', 'W42']])}
<p>Labels round to the nearest even number, and brands cut differently, so treat the label as a starting point and check the brand’s own size chart, which usually lists both units. The same division works for chest, hip and inseam: an 81 cm inseam is 31.9 in, so a “32 length”.</p>` },
      { h2: 'Height in feet and inches', html: `<p>Height needs one more step, because people quote it in feet and inches rather than total inches:</p>
<ol><li>Divide centimeters by 2.54 to get total inches.</li><li>Divide by 12. The whole number is the feet.</li><li>Multiply the leftover feet by 12 (or subtract feet × 12 from the total) to get the inches.</li></ol>
<p>For 175 cm: 175 ÷ 2.54 = 68.9 in. 68.9 ÷ 12 = 5 with 8.9 in left over, so <strong>5 ft 8.9 in</strong>, which most people would round to 5 ft 9 in.</p>
${table(['Height', 'Total inches', 'Feet and inches'], [['150 cm', '59.1 in', "4 ft 11 in"], ['155 cm', '61.0 in', "5 ft 1 in"], ['160 cm', '63.0 in', "5 ft 3 in"], ['165 cm', '65.0 in', "5 ft 5 in"], ['170 cm', '66.9 in', "5 ft 7 in"], ['175 cm', '68.9 in', "5 ft 9 in"], ['180 cm', '70.9 in', "5 ft 11 in"], ['185 cm', '72.8 in', "6 ft 1 in"], ['190 cm', '74.8 in', "6 ft 3 in"]])}
<p>If you are converting height for a health check, the ${L('bmi-calculator', 'BMI calculator')} accepts either unit, so you can enter centimeters directly.</p>` },
      { h2: 'Frames, photos, luggage and boxes', html: `<p>Product dimensions are usually written width × height (× depth). Convert each number on its own; never convert the area or volume as if it were a length.</p>
${table(['Item', 'Size in cm', 'Size in inches'], [['Photo print', '10 × 15', '3.94 × 5.91'], ['Picture frame', '30 × 40', '11.81 × 15.75'], ['Poster frame', '50 × 70', '19.69 × 27.56'], ['Cabin bag limit (common)', '55 × 40 × 20', '21.65 × 15.75 × 7.87'], ['Shipping box', '30 × 20 × 14', '11.81 × 7.87 × 5.51'], ['Tablecloth', '140 × 220', '55.12 × 86.61']])}
<p>Two traps catch people here. First, a European 10 × 15 cm photo is slightly smaller than a US 4 × 6 in print (10.16 × 15.24 cm), so it will not fill a 4 × 6 frame exactly. Second, airline limits are maximums: a bag that measures 21.65 in is over a 21-inch limit even though it “is a 55 cm bag”. For anything with a tight fit, round <em>down</em> when buying a container and <em>up</em> when buying what goes around it.</p>` },
      { h2: 'Area and volume need a different factor', html: `<p>Because 1 inch = 2.54 cm, one square inch is 2.54 × 2.54 = 6.4516 cm², and one cubic inch is 2.54³ = 16.387 cm³. So a 900 cm² surface is 900 ÷ 6.4516 = 139.5 in², not 900 ÷ 2.54. The safest method is the one above: convert each side first, then multiply. A 30 × 30 cm tile is 11.81 × 11.81 in = 139.5 in², or 0.97 sq ft. When you are buying floor or wall coverings, the ${L('tile-calculator', 'tile calculator')} handles the unit mixing for you, and our guide on ${L('blog/how-many-tiles-do-i-need', 'how many tiles you need')} shows the full method. For miles, feet, yards and millimeters as well, use the ${L('length-converter', 'length converter')}.</p>` },
    ],
    faqs: [
      { q: 'How do I convert cm to inches?', a: 'Divide the number of centimeters by 2.54. For example, 50 cm ÷ 2.54 = 19.69 inches. To go from inches to cm, multiply by 2.54.' },
      { q: 'What is A4 paper in inches?', a: 'A4 is 21 × 29.7 cm, which is about 8.27 × 11.69 inches. US Letter is exactly 8.5 × 11 inches (21.59 × 27.94 cm), so A4 is a little narrower and taller.' },
      { q: 'What size is a 32-inch waist in cm?', a: '32 × 2.54 = 81.28 cm, so a waist of about 81 cm. A W30 is about 76 cm and a W34 about 86 cm.' },
    ],
  },
  {
    slug: 'fahrenheit-to-celsius-formula',
    title: 'Fahrenheit to Celsius: Formula, Mental Trick and Chart',
    metaDescription: 'Fahrenheit to Celsius made simple: the (°F − 32) × 5/9 formula, a quick mental trick, oven and weather charts, and the exact way back to °F.',
    focusKeyword: 'fahrenheit to celsius',
    h1: 'Fahrenheit to Celsius: the formula, a mental trick and a chart',
    published: '2026-12-13', updated: '2026-12-13',
    tools: ['fahrenheit-to-celsius', 'celsius-to-fahrenheit', 'temperature-converter'],
    summary: 'To convert Fahrenheit to Celsius, subtract 32 and multiply by 5/9: (77 °F − 32) × 5/9 = 25 °C. For a quick estimate, subtract 30 and halve (77 → 23.5 °C), which is close for everyday weather but too low for oven temperatures. Key points: 32 °F = 0 °C, 50 °F = 10 °C, 98.6 °F = 37 °C, 212 °F = 100 °C and 350 °F ≈ 177 °C.',
    body: [
      { h2: 'The formula: subtract 32, then multiply by 5/9', html: `<p>The two scales differ in two ways: they start at different points (water freezes at 32 °F but 0 °C), and their degrees are different sizes (180 Fahrenheit degrees span freezing to boiling, but only 100 Celsius degrees do). So the conversion has two steps, in this order:</p>
<p class="formula">°C = (°F − 32) × 5/9</p>
<p>Worked example: a forecast says 77 °F. 77 − 32 = 45, and 45 × 5 ÷ 9 = <strong>25 °C</strong>. A body temperature of 98.6 °F gives 98.6 − 32 = 66.6, and 66.6 × 5 ÷ 9 = <strong>37 °C</strong>.</p>
<p>The order matters. Multiplying first and subtracting afterwards gives the wrong answer: 77 × 5/9 − 32 = 10.8, which is far too cold. If you would rather not do it by hand, the ${L('fahrenheit-to-celsius', 'Fahrenheit to Celsius converter')} does both steps as you type, and the ${L('temperature-converter', 'temperature converter')} adds Kelvin.</p>` },
      { h2: 'A mental trick for weather temperatures', html: `<p>For a rough figure in your head, <strong>subtract 30 and halve</strong>. 70 °F becomes (70 − 30) ÷ 2 = 20 °C; the exact answer is 21.1 °C. This works because 30 is close to 32 and a half is close to 5/9 (0.556).</p>
<p>The shortcut is exact at 50 °F and drifts the further you move from it. Between about 30 °F and 80 °F it is within 2 °C, which is fine for deciding on a coat. Outside that range, use the sharper version: <strong>subtract 32, halve, then add 10%</strong>. For 90 °F: 90 − 32 = 58, half is 29, plus 2.9 gives 31.9 °C, against an exact 32.2 °C.</p>
${table(['Fahrenheit', 'Exact Celsius', 'Subtract 30, halve', 'How far off'], [['0 °F', '−17.8 °C', '−15 °C', '2.8 °C'], ['32 °F', '0 °C', '1 °C', '1.0 °C'], ['50 °F', '10 °C', '10 °C', '0'], ['70 °F', '21.1 °C', '20 °C', '1.1 °C'], ['90 °F', '32.2 °C', '30 °C', '2.2 °C'], ['100 °F', '37.8 °C', '35 °C', '2.8 °C'], ['212 °F', '100 °C', '91 °C', '9.0 °C'], ['350 °F', '176.7 °C', '160 °C', '16.7 °C']])}
<p>The last two rows are the reason not to use the shortcut in the kitchen: at baking temperatures it reads more than 15 °C too low.</p>` },
      { h2: 'Oven temperatures: Fahrenheit to Celsius', html: `<p>Recipes from the US give oven temperatures in Fahrenheit, and most ovens elsewhere are marked in Celsius in steps of 10 or 20. Convert exactly, then round to the nearest setting your oven has:</p>
${table(['Recipe says', 'Exact', 'Usual oven setting'], [['250 °F', '121.1 °C', '120 °C'], ['300 °F', '148.9 °C', '150 °C'], ['325 °F', '162.8 °C', '160 °C'], ['350 °F', '176.7 °C', '180 °C'], ['375 °F', '190.6 °C', '190 °C'], ['400 °F', '204.4 °C', '200 °C'], ['425 °F', '218.3 °C', '220 °C'], ['450 °F', '232.2 °C', '230 °C']])}
<p>A 3–4 °C rounding difference is smaller than the gap between what most oven dials say and what the oven actually reaches, so 180 °C for a 350 °F recipe is the standard swap. If your oven is a fan (convection) model, many recipes suggest setting it lower than a conventional oven; follow the recipe or your oven manual for how much.</p>` },
      { h2: 'Weather, body and food-safety temperatures', html: `<p>Outside the kitchen, a handful of reference points cover most everyday conversions:</p>
${table(['What', 'Fahrenheit', 'Celsius'], [['Water freezes', '32 °F', '0 °C'], ['Freezer setting', '0 °F', '−17.8 °C'], ['Fridge (at or below)', '40 °F', '4.4 °C'], ['Cool spring day', '59 °F', '15 °C'], ['Room temperature', '68 °F', '20 °C'], ['Warm summer day', '86 °F', '30 °C'], ['Normal body temperature', '98.6 °F', '37 °C'], ['Fever threshold often used', '100.4 °F', '38 °C'], ['Steaks and pork, cooked', '145 °F', '62.8 °C'], ['Poultry, cooked', '165 °F', '73.9 °C'], ['Water boils (sea level)', '212 °F', '100 °C']])}
<p>The fridge and freezer figures are the usual food-safety targets in the US, and they also drive running costs: a freezer holding 0 °F works harder in a warm garage. Our guides on ${L('blog/how-much-does-it-cost-to-run-a-freezer', 'what a freezer costs to run')} and ${L('blog/how-much-does-it-cost-to-run-a-refrigerator', 'what a fridge costs to run')} show how to work out the electricity.</p>` },
      { h2: 'Converting Celsius back to Fahrenheit', html: `<p>Reverse both steps and their order: multiply by 9/5 (that is, 1.8), then add 32.</p>
<p class="formula">°F = °C × 9/5 + 32</p>
<p>Worked example: 25 °C × 1.8 = 45, and 45 + 32 = <strong>77 °F</strong>, which takes us back to where the first example started.</p>
<p>The popular shortcut is “double it and add 30”: 20 °C becomes 70 °F (exact: 68 °F). It reads high, and the error grows quickly: 40 °C comes out at 110 °F instead of 104 °F. There is a version that is exact and still easy in your head: <strong>double, take off 10%, add 32</strong>. For 20 °C: double is 40, minus 4 is 36, plus 32 is 68 °F, exactly right, because doubling and removing a tenth is the same as multiplying by 1.8. The ${L('celsius-to-fahrenheit', 'Celsius to Fahrenheit converter')} gives the answer to the decimal.</p>` },
      { h2: 'Odd values people look up', html: `<p>Some numbers come up again and again in searches, usually from a recipe, a device display or a weather report abroad. Here they are worked through with the same formula:</p>
${table(['Fahrenheit', 'Step 1: − 32', 'Step 2: × 5/9', 'Celsius'], [['95 °F', '63', '63 × 5 ÷ 9', '35 °C'], ['117 °F', '85', '85 × 5 ÷ 9', '47.2 °C'], ['131 °F', '99', '99 × 5 ÷ 9', '55 °C'], ['190 °F', '158', '158 × 5 ÷ 9', '87.8 °C'], ['380 °F', '348', '348 × 5 ÷ 9', '193.3 °C'], ['−40 °F', '−72', '−72 × 5 ÷ 9', '−40 °C']])}
<p>The last row is a useful curiosity: −40 is the one temperature where both scales read the same number. It also makes a quick sanity check for any formula you are unsure of: put in −40, and you should get −40 back.</p>
<p>If you also work with lengths in both systems, our ${L('blog/cm-to-inches-chart', 'cm to inches chart')} uses the same idea: one exact rule, a quick mental shortcut, and a table for the values people use most.</p>` },
    ],
    faqs: [
      { q: 'What is the formula for Fahrenheit to Celsius?', a: 'Subtract 32 from the Fahrenheit temperature, then multiply by 5/9: °C = (°F − 32) × 5/9. For example, (68 − 32) × 5/9 = 20 °C.' },
      { q: 'What is 350 °F in Celsius?', a: '(350 − 32) × 5/9 = 176.7 °C. Ovens marked in Celsius usually use 180 °C for a 350 °F recipe.' },
      { q: 'Is there an easy way to convert Fahrenheit to Celsius in your head?', a: 'Subtract 30 and halve. 80 °F gives 25 °C (exact: 26.7 °C). It is close for normal weather but reads too low for hot temperatures such as ovens, where you should use the exact formula.' },
    ],
  },
  {
    slug: 'kg-to-lbs-chart',
    title: 'KG to LBS Chart for Body Weight and Luggage',
    metaDescription: 'A kg to lbs chart for body weight, airline luggage limits, gym plates and baby weights, with the 2.2046 rule, a mental shortcut and stone conversion.',
    focusKeyword: 'kg to lbs chart',
    h1: 'KG to lbs chart for body weight and luggage',
    published: '2026-12-14', updated: '2026-12-14',
    tools: ['kg-to-lbs', 'lbs-to-kg', 'weight-converter'],
    summary: 'Multiply kilograms by 2.2046 to get pounds: 70 kg × 2.2046 = 154.3 lb. For a quick estimate, double the kilograms and add 10% (70 → 140 + 14 = 154 lb). A 23 kg checked-bag limit is 50.7 lb, a 7 kg cabin limit is 15.4 lb, and a 20 kg gym plate is 44.1 lb, slightly lighter than a 45 lb plate (20.4 kg).',
    body: [
      { h2: 'The rule: multiply by 2.2046', html: `<p>The international pound has been defined since 1959 as exactly 0.45359237 kilograms. Turn that around and one kilogram is 2.20462 pounds, so every conversion is one multiplication:</p>
<p class="formula">pounds = kilograms × 2.20462</p>
<p class="formula">kilograms = pounds × 0.45359237</p>
<p>Worked example: a suitcase weighs 18 kg. 18 × 2.20462 = <strong>39.7 lb</strong>. Going the other way, a 150 lb person weighs 150 × 0.45359237 = <strong>68.04 kg</strong>.</p>
<p>Multiplying by 2.2 is close enough for most purposes; it reads about 0.2% low, which is 0.3 lb on a 70 kg person. Use the full factor when a limit is involved, such as a baggage allowance or a weight class. The ${L('kg-to-lbs', 'kg to lbs converter')} uses the exact definition, and the ${L('lbs-to-kg', 'lbs to kg converter')} goes the other way.</p>` },
      { h2: 'A mental shortcut: double it and add 10%', html: `<p>To convert in your head, <strong>double the kilograms, then add a tenth of that</strong>. For 80 kg: double is 160, a tenth of 160 is 16, so 176 lb. The exact answer is 176.4 lb.</p>
<p>This works because doubling and adding 10% is the same as multiplying by 2.2. It always comes out a fraction low, by about 2 lb in every 1,000, so for 50–120 kg it is never more than 0.6 lb off. For the reverse, <strong>halve the pounds and take off 10% of the result</strong>: 200 lb → 100 → 90 kg (exact: 90.7 kg). That direction reads about 0.8% low, so add a little when the number matters.</p>` },
      { h2: 'Body weight chart: kg to lbs and stone', html: `<p>Bathroom scales in most countries show kilograms, while the US uses pounds and the UK and Ireland often quote stone and pounds. One stone is 14 lb (6.35 kg). Here are common body weights in all three:</p>
${table(['Kilograms', 'Pounds', 'Stone and pounds'], [['50 kg', '110.2 lb', '7 st 12 lb'], ['55 kg', '121.3 lb', '8 st 9 lb'], ['60 kg', '132.3 lb', '9 st 6 lb'], ['65 kg', '143.3 lb', '10 st 3 lb'], ['70 kg', '154.3 lb', '11 st 0 lb'], ['75 kg', '165.3 lb', '11 st 11 lb'], ['80 kg', '176.4 lb', '12 st 8 lb'], ['85 kg', '187.4 lb', '13 st 5 lb'], ['90 kg', '198.4 lb', '14 st 2 lb'], ['95 kg', '209.4 lb', '14 st 13 lb'], ['100 kg', '220.5 lb', '15 st 10 lb'], ['110 kg', '242.5 lb', '17 st 4 lb'], ['120 kg', '264.6 lb', '18 st 13 lb']])}
<p>To get stone yourself, convert to pounds, divide by 14, and keep the remainder as pounds. For 75 kg: 165.3 lb ÷ 14 = 11 with 11.3 lb left over, so 11 st 11 lb. If you are checking whether a weight suits your height, the ${L('bmi-calculator', 'BMI calculator')} takes kilograms or pounds directly, and our guide on ${L('blog/what-is-a-healthy-bmi', 'what a healthy BMI is')} has a weight-for-height table in both units.</p>` },
      { h2: 'Luggage allowances in pounds', html: `<p>Airlines set baggage limits in kilograms in most of the world and in pounds in North America, and the two are usually rounded versions of each other. These are the figures you will see most often; your airline’s own rules are what count, so check them for your ticket.</p>
${table(['Limit in kg', 'Exact pounds', 'How it is usually written'], [['7 kg (cabin)', '15.4 lb', '7 kg / 15 lb'], ['8 kg (cabin)', '17.6 lb', '8 kg / 18 lb'], ['10 kg (cabin)', '22.0 lb', '10 kg / 22 lb'], ['20 kg (checked)', '44.1 lb', '20 kg / 44 lb'], ['23 kg (checked)', '50.7 lb', '23 kg / 50 lb'], ['32 kg (heavy checked)', '70.5 lb', '32 kg / 70 lb']])}
<p>Note the rounding on the 23 kg row: 50 lb is actually 22.68 kg, so a bag that is fine at 23.0 kg can be over a 50 lb limit by 0.7 lb. If your luggage scale reads in pounds and the limit is in kilograms, convert the reading, not the limit, and leave a margin: a bag showing 51 lb is 23.13 kg, just over a 23 kg allowance. Hand-held luggage scales are often only accurate to about 0.1 kg, so aim half a kilogram under.</p>` },
      { h2: 'Gym plates: kg vs lb', html: `<p>Gyms use two plate systems, and the plates look alike, so it is easy to load a bar wrongly when you travel. A 20 kg plate and a 45 lb plate differ by less than a pound each, but the gap adds up across a loaded bar.</p>
${table(['Kilogram plate', 'In pounds', 'Pound plate', 'In kilograms'], [['1.25 kg', '2.76 lb', '2.5 lb', '1.13 kg'], ['2.5 kg', '5.51 lb', '5 lb', '2.27 kg'], ['5 kg', '11.02 lb', '10 lb', '4.54 kg'], ['10 kg', '22.05 lb', '25 lb', '11.34 kg'], ['15 kg', '33.07 lb', '35 lb', '15.88 kg'], ['20 kg', '44.09 lb', '45 lb', '20.41 kg']])}
<p>Worked example: a standard 20 kg bar with one 20 kg plate on each side is 60 kg, or 132.3 lb. The US version, a 45 lb bar with a 45 lb plate each side, is 135 lb, or 61.2 kg. Convert your working weights before a session in an unfamiliar gym. If you train with percentages of a max, the ${L('one-rep-max-calculator', 'one rep max calculator')} works in either unit.</p>` },
      { h2: 'Pounds and ounces: baby and parcel weights', html: `<p>Birth weights and small parcels are often given in pounds and ounces rather than decimal pounds. One pound is 16 ounces, so convert to pounds first, then multiply the decimal part by 16:</p>
<ol><li>Multiply kilograms by 2.20462 to get pounds.</li><li>Keep the whole number as pounds.</li><li>Multiply the part after the decimal point by 16 to get ounces.</li></ol>
<p>For a 3.5 kg baby: 3.5 × 2.20462 = 7.716 lb. The whole part is 7 lb, and 0.716 × 16 = 11.5 oz, so <strong>7 lb 11.5 oz</strong>.</p>
${table(['Kilograms', 'Decimal pounds', 'Pounds and ounces'], [['2.5 kg', '5.51 lb', '5 lb 8.2 oz'], ['3.0 kg', '6.61 lb', '6 lb 9.8 oz'], ['3.5 kg', '7.72 lb', '7 lb 11.5 oz'], ['4.0 kg', '8.82 lb', '8 lb 13.1 oz']])}
<p>A common slip is to read 7.72 lb as 7 lb 72 oz or 7 lb 7 oz. The decimal is a fraction of a pound, not ounces. For grams, ounces and stone in one place, use the ${L('weight-converter', 'weight converter')}. If you also convert lengths between systems, our ${L('blog/cm-to-inches-chart', 'cm to inches chart')} follows the same pattern: one exact rule, a shortcut, and tables for everyday values.</p>` },
    ],
    faqs: [
      { q: 'How do I convert kg to lbs?', a: 'Multiply the kilograms by 2.20462. For example, 65 kg × 2.20462 = 143.3 lb. To convert pounds to kilograms, multiply by 0.45359237.' },
      { q: 'How many pounds is a 23 kg suitcase?', a: '23 × 2.20462 = 50.7 lb. Airlines usually write this allowance as 23 kg / 50 lb, but 50 lb is only 22.68 kg, so keep your bag a little under either figure.' },
      { q: 'What is 70 kg in stone and pounds?', a: '70 kg is 154.3 lb. Dividing by 14 gives 11 stone with 0.3 lb left over, so 70 kg is about 11 st 0 lb.' },
    ],
  },
  {
    slug: 'how-to-calculate-percentage-of-a-number',
    title: 'How to Calculate a Percentage of a Number (3 Ways)',
    metaDescription: 'How to find a percentage of a number three ways: decimals, the 10% trick and fractions. Plus what percent one number is of another, with examples.',
    focusKeyword: 'percentage of a number',
    h1: 'How to calculate a percentage of a number',
    published: '2026-12-15', updated: '2026-12-15',
    tools: ['percentage-calculator', 'percentage-change-calculator', 'discount-calculator'],
    summary: 'To find a percentage of a number, divide the percentage by 100 and multiply: 15% of 240 = 0.15 × 240 = 36. In your head, take 10% by moving the decimal point one place left (24) and build from there (5% is 12, so 15% is 36). To find what percent one number is of another, divide the part by the whole and multiply by 100: 10 out of 18 is 55.6%.',
    body: [
      { h2: 'The one formula behind every percentage', html: `<p>“Per cent” means “per hundred”, so 15% is 15 out of every 100, or 0.15. Every everyday percentage problem uses the same relationship between a part, a whole and a percentage:</p>
<p class="formula">part = percentage ÷ 100 × whole</p>
<p>What changes is which of the three numbers you are missing. Rearranging the formula gives the three questions people actually ask:</p>
${table(['Question', 'Formula', 'Example'], [['What is 15% of 240?', 'percentage ÷ 100 × whole', '0.15 × 240 = 36'], ['36 is what percent of 240?', 'part ÷ whole × 100', '36 ÷ 240 × 100 = 15%'], ['36 is 15% of what?', 'part ÷ (percentage ÷ 100)', '36 ÷ 0.15 = 240']])}
<p>The ${L('percentage-calculator', 'percentage calculator')} answers all three and shows the working. The rest of this guide is about doing them by hand, which is quicker than you might expect.</p>` },
      { h2: 'Method 1: turn the percentage into a decimal', html: `<p>This is the method to use with a calculator or a phone. Move the decimal point two places left to turn the percentage into a decimal, then multiply.</p>
<ol><li>15% becomes 0.15, 7.5% becomes 0.075, 120% becomes 1.2.</li><li>Multiply the whole by that decimal.</li></ol>
<p>Worked examples:</p>
<ul><li><strong>15% of 240</strong> = 0.15 × 240 = <strong>36</strong>.</li><li><strong>7.5% sales tax on $64</strong> = 0.075 × 64 = <strong>$4.80</strong>.</li><li><strong>120% of 50</strong> = 1.2 × 50 = <strong>60</strong>. A percentage over 100 simply gives an answer bigger than the whole.</li></ul>
<p>A useful shortcut follows from this: <strong>X% of Y is the same as Y% of X</strong>. 8% of 50 looks awkward, but 50% of 8 is obviously 4, and both are 0.08 × 50 = 4. Swap the numbers whenever the other way round is easier.</p>` },
      { h2: 'Method 2: the 10% and 1% trick', html: `<p>For mental maths, build the answer from easy pieces. Moving the decimal point one place left gives 10%; moving it two places gives 1%. Halve 10% to get 5%. Most percentages are a sum of these.</p>
<ul><li><strong>15% of 240:</strong> 10% is 24, 5% is 12, so 15% is <strong>36</strong>.</li><li><strong>17.5% of 80:</strong> 10% is 8, 5% is 4, 2.5% is 2, so 17.5% is <strong>14</strong>.</li><li><strong>18% tip on $46.50:</strong> 10% is $4.65, 1% is $0.465, so 8% is $3.72. Add them: <strong>$8.37</strong>.</li></ul>
<p>For tips and service charges, this is the method most people use at the table. Here is what common tip rates come to on that $46.50 bill:</p>
${table(['Tip rate', 'How to build it', 'Tip on $46.50'], [['10%', 'move the decimal point', '$4.65'], ['15%', '10% + half of 10%', '$6.98'], ['18%', '10% + 8 × 1%', '$8.37'], ['20%', '10% doubled', '$9.30'], ['25%', 'a quarter of the bill', '$11.63']])}
<p>Figures are rounded to the nearest cent ($6.975 rounds up to $6.98 and $11.625 to $11.63).</p>` },
      { h2: 'Method 3: use fractions for the common percentages', html: `<p>Some percentages are simple fractions, and dividing is often easier than multiplying by a decimal. 25% is a quarter, so 25% of 84 is 84 ÷ 4 = 21. 12.5% is an eighth, so 12.5% of 64 is 64 ÷ 8 = 8.</p>
${table(['Percentage', 'Fraction', 'Divide by', 'Of 240', 'Of 84'], [['50%', '1/2', '2', 120, 42], ['33⅓%', '1/3', '3', 80, 28], ['25%', '1/4', '4', 60, 21], ['20%', '1/5', '5', 48, 16.8], ['12.5%', '1/8', '8', 30, 10.5], ['10%', '1/10', '10', 24, 8.4], ['5%', '1/20', '20', 12, 4.2], ['75%', '3/4', '4, then × 3', 180, 63]])}
<p>Fractions also make it easy to sanity-check an answer. If a shop says 33% off a $90 jacket, a third of $90 is $30, so the discount should be just under $30 (it is $29.70). When a reduction is applied twice, as in “an extra 20% off sale prices”, the second percentage is taken from the already lower price; our ${L('blog/how-to-calculate-a-discount', 'guide to calculating a discount')} walks through why 30% + 20% comes to 44%, not 50%.</p>` },
      { h2: 'What percent is one number of another?', html: `<p>This is the reverse question: you have a part and a whole and want the percentage. Divide the part by the whole, then multiply by 100.</p>
<p class="formula">percentage = part ÷ whole × 100</p>
<p>Worked example: you scored 42 out of 60 on a test. 42 ÷ 60 = 0.7, and 0.7 × 100 = <strong>70%</strong>. The whole always goes on the bottom: it is the number you are comparing against, the one that comes after “of” in “what percent of”.</p>
${table(['Question', 'Working', 'Answer'], [['10 is what percent of 18?', '10 ÷ 18 × 100', '55.56%'], ['17 is what percent of 34?', '17 ÷ 34 × 100', '50%'], ['2 is what percent of 13?', '2 ÷ 13 × 100', '15.38%'], ['15 out of 24 as a percentage', '15 ÷ 24 × 100', '62.5%'], ['32 is what percent of 640?', '32 ÷ 640 × 100', '5%']])}
<p>If you are comparing two values over time, such as last year’s price and this year’s, you want percentage change instead, which divides the difference by the old value. Our guide on ${L('blog/how-to-calculate-percentage-increase', 'how to calculate percentage increase')} covers that, and the ${L('percentage-change-calculator', 'percentage change calculator')} does it for you.</p>` },
      { h2: 'Working back to the original number', html: `<p>The third question gives you a part and its percentage and asks for the whole. Divide the part by the percentage as a decimal: if 36 is 15% of something, that something is 36 ÷ 0.15 = <strong>240</strong>.</p>
<p>The most common real use is undoing a discount or a tax, and it is also where the most common mistake happens. Say you paid $68 for shoes after 15% off. You paid 85% of the original price, so the original was 68 ÷ 0.85 = <strong>$80</strong>. Adding 15% back to $68 gives $78.20, which is wrong, because the 15% was taken from $80, not from $68.</p>
<p>The same logic removes sales tax from a total. A receipt of $53.75 that includes 7.5% tax is 107.5% of the pre-tax price, so the price before tax is 53.75 ÷ 1.075 = <strong>$50.00</strong>. To check a sale price the other way round, the ${L('discount-calculator', 'discount calculator')} shows the amount saved and the final price.</p>
<p>In a spreadsheet, all three questions are one formula each. With the percentage in A2 and the whole in B2, <code>=A2/100*B2</code> gives the part. With the part in A2 and the whole in B2, <code>=A2/B2</code> formatted as a percentage gives the percent. And <code>=A2/(1-15%)</code> recovers the price before a 15% discount.</p>` },
    ],
    faqs: [
      { q: 'How do I calculate 20% of a number?', a: 'Multiply the number by 0.2, or divide it by 5. For example, 20% of 85 is 85 × 0.2 = 17. In your head, take 10% (8.5) and double it.' },
      { q: 'What percent is 10 of 18?', a: 'Divide 10 by 18 and multiply by 100: 10 ÷ 18 × 100 = 55.56%, or about 55.6%.' },
      { q: 'How do I add a percentage to a number?', a: 'Multiply by 1 plus the percentage as a decimal. To add 8% to 250, multiply by 1.08: 250 × 1.08 = 270. This gives the same result as working out 8% (20) and adding it.' },
    ],
  },
  {
    slug: 'what-is-a-unix-timestamp',
    title: 'What Is a Unix Timestamp? Epoch Time Explained',
    metaDescription: 'What a Unix timestamp is, why it counts from 1970, seconds vs milliseconds, how to convert one in JavaScript, Python, SQL and Excel, and the 2038 problem.',
    focusKeyword: 'unix timestamp',
    h1: 'What is a Unix timestamp?',
    published: '2026-12-16', updated: '2026-12-16',
    tools: ['unix-timestamp-converter', 'date-difference-calculator', 'jwt-decoder'],
    summary: 'A Unix timestamp is the number of seconds since 00:00:00 UTC on 1 January 1970, the “Unix epoch”. 1700000000 means 14 November 2023 at 22:13:20 UTC, and 0 means midnight at the start of 1970. Ten digits means seconds; thirteen digits means milliseconds, so divide by 1,000 first. The value is the same everywhere on Earth; time zones only matter when you turn it into a readable date.',
    body: [
      { h2: 'Seconds since 1 January 1970', html: `<p>A Unix timestamp (also called Unix time, epoch time or POSIX time) is a single whole number: how many seconds have passed since <strong>00:00:00 UTC on Thursday 1 January 1970</strong>. That starting moment is called the Unix epoch. Early Unix engineers picked a recent, round date, and the convention stuck.</p>
<p>Because it is just a count, a timestamp has no time zone, no month names and no daylight saving. The number 1700000000 refers to the same instant in London, New York and Karachi. Only when you display it does it become 22:13 in London, 17:13 in New York or 03:13 the next morning in Karachi.</p>
<p>That is exactly why computers like it. Two timestamps can be compared, sorted or subtracted with ordinary arithmetic, which is much harder with text such as “11/14/2023 5:13 PM EST”. Databases, server logs, APIs, file systems and login tokens all store time this way. Paste any value into the ${L('unix-timestamp-converter', 'Unix timestamp converter')} to see it as a date in UTC and in your own time zone.</p>` },
      { h2: 'Seconds, milliseconds or microseconds?', html: `<p>The classic Unix timestamp counts seconds, but many systems count smaller units, and mixing them up is the most common timestamp bug. The number of digits tells you which one you have:</p>
${table(['Digits (today)', 'Unit', 'Example for 14 Nov 2023 22:13:20 UTC', 'Used by'], [['10', 'seconds', '1700000000', 'Unix/Linux, PHP, MySQL, JWT tokens'], ['13', 'milliseconds', '1700000000000', 'JavaScript, Java, many REST APIs'], ['16', 'microseconds', '1700000000000000', 'PostgreSQL internals, some logs'], ['19', 'nanoseconds', '1700000000000000000', 'Go, high-resolution tracing']])}
<p>If you feed milliseconds to a function that expects seconds, you get a date tens of thousands of years in the future. Feed seconds to a function that expects milliseconds and you land in January 1970. When a converted date looks absurd, count the digits first and divide by 1,000 as needed.</p>
<p>Seconds timestamps will stay at ten digits until 20 November 2286, when they reach 10,000,000,000, so the digit rule is safe for a long time.</p>` },
      { h2: 'How to convert a timestamp by hand', html: `<p>Every day in Unix time is exactly 86,400 seconds (24 × 60 × 60). Unix time ignores leap seconds, so the arithmetic is clean:</p>
<p class="formula">days since 1970 = timestamp ÷ 86,400</p>
<p>Worked example: 1797379200 ÷ 86,400 = 20,803 exactly. Counting 20,803 days forward from 1 January 1970 lands on <strong>16 December 2026</strong>, and because the division had no remainder, the time is exactly midnight UTC. With a remainder, multiply the fraction by 24 to get the hours: 1700000000 ÷ 86,400 = 19,675.926, and 0.926 × 24 = 22.22 hours, or 22:13 UTC.</p>
${table(['Period', 'Seconds'], [['1 minute', '60'], ['1 hour', '3,600'], ['1 day', '86,400'], ['1 week', '604,800'], ['30 days', '2,592,000'], ['365-day year', '31,536,000']])}
<p>These figures are handy for reading expiry times: a login token whose <code>exp</code> claim is 3,600 more than its <code>iat</code> claim lasts one hour. The ${L('jwt-decoder', 'JWT decoder')} shows both claims so you can check.</p>` },
      { h2: 'Converting in code, SQL and spreadsheets', html: `<p>Every language has a built-in way to get the current timestamp and to turn one into a date:</p>
${table(['Where', 'Current timestamp', 'Timestamp to date'], [['JavaScript', '<code>Math.floor(Date.now() / 1000)</code>', '<code>new Date(ts * 1000).toISOString()</code>'], ['Python', '<code>int(time.time())</code>', '<code>datetime.fromtimestamp(ts, timezone.utc)</code>'], ['PHP', '<code>time()</code>', '<code>gmdate(\'Y-m-d H:i:s\', $ts)</code>'], ['MySQL', '<code>UNIX_TIMESTAMP()</code>', '<code>FROM_UNIXTIME(ts)</code>'], ['PostgreSQL', '<code>EXTRACT(EPOCH FROM now())</code>', '<code>to_timestamp(ts)</code>'], ['Linux shell', '<code>date +%s</code>', '<code>date -u -d @ts</code>'], ['Excel / Google Sheets', '—', '<code>=A2/86400+DATE(1970,1,1)</code>']])}
<p>Two details catch people out. JavaScript’s <code>Date.now()</code> returns milliseconds, hence the division by 1,000. And the spreadsheet formula gives a date in UTC: format the cell as a date-time, then add or subtract your offset in hours divided by 24 (for UTC+5, add <code>5/24</code>). In Excel, 1797379200/86400 + DATE(1970,1,1) gives the serial number 46,372, which displays as 16 December 2026.</p>
<p>Python’s <code>datetime.fromtimestamp(ts)</code> without a time zone returns your computer’s local time, which is a frequent source of “off by a few hours” bugs on servers. Pass <code>timezone.utc</code> to be explicit.</p>` },
      { h2: 'Famous timestamps and the year 2038 problem', html: `<p>Round numbers in Unix time are minor events among programmers. Here are some you may run into:</p>
${table(['Timestamp', 'Date and time (UTC)', 'Why it matters'], [['0', '1 Jan 1970 00:00:00', 'the epoch itself'], ['1,000,000,000', '9 Sep 2001 01:46:40', 'first ten-digit timestamp'], ['1,700,000,000', '14 Nov 2023 22:13:20', 'a recent round number'], ['1,800,000,000', '15 Jan 2027 08:00:00', 'the next round number'], ['2,000,000,000', '18 May 2033 03:33:20', 'two billion seconds'], ['2,147,483,647', '19 Jan 2038 03:14:07', 'largest signed 32-bit value']])}
<p>The last row is the <strong>year 2038 problem</strong>. Older systems store the timestamp in a signed 32-bit integer, whose largest value is 2,147,483,647. One second later the number wraps around to −2,147,483,648, which those systems read as 13 December 1901. Modern operating systems, databases and languages use 64-bit timestamps, which will not overflow for about 292 billion years, but old embedded devices and legacy file formats still need checking.</p>
<p>Timestamps can also be negative: −86,400 is midnight on 31 December 1969, one day before the epoch. Most modern tools handle negative values, so birth dates before 1970 work fine.</p>` },
      { h2: 'Common mistakes and how to avoid them', html: `<ul><li><strong>Treating the timestamp as local time.</strong> A timestamp is always UTC. Convert to a time zone only for display, and store the raw number.</li><li><strong>Mixing seconds and milliseconds.</strong> Check the digit count, and name your variables clearly, such as <code>createdAtMs</code>.</li><li><strong>Adding 86,400 to move “one day” across a clock change.</strong> This works in UTC, but in a local time zone a day around a daylight saving switch is 23 or 25 hours long. Use your language’s date library for calendar arithmetic.</li><li><strong>Counting days by dividing a difference by 86,400 and rounding down.</strong> That is fine for elapsed time, but “how many calendar days between two dates” depends on whether you count both ends. Our guide on ${L('blog/how-to-calculate-days-between-two-dates', 'how to calculate the days between two dates')} explains the difference, and the ${L('date-difference-calculator', 'date difference calculator')} does the counting.</li></ul>` },
    ],
    faqs: [
      { q: 'What is the Unix timestamp right now?', a: 'It changes every second, so use a live clock: the Unix timestamp converter on ToolLantern shows the current value. For scale, midnight UTC on 16 December 2026 was 1797379200, and the counter grows by 86,400 each day.' },
      { q: 'Is a Unix timestamp in UTC?', a: 'Yes. It counts seconds from midnight UTC on 1 January 1970 and has no time zone of its own. The same number is the same instant everywhere; only the displayed local time differs.' },
      { q: 'How do I tell if a timestamp is in seconds or milliseconds?', a: 'Count the digits. A current timestamp in seconds has 10 digits (like 1700000000) and one in milliseconds has 13 (like 1700000000000). Divide a 13-digit value by 1,000 to get seconds.' },
    ],
  },
  {
    slug: 'how-to-compress-images-for-a-website',
    title: 'How to Compress Images for a Website: JPG vs WebP',
    metaDescription: 'How to compress images for a website: resize to display size, choose JPG, PNG or WebP, set a quality level and check the file size, with an example.',
    focusKeyword: 'compress images for a website',
    h1: 'How to compress images for a website',
    published: '2026-12-17', updated: '2026-12-17',
    tools: ['image-compressor', 'jpg-to-webp', 'image-resizer', 'png-to-webp'],
    summary: 'To compress images for a website, do three things in order: resize each image to about twice the width it is shown at (1,600 px for an 800 px column), save photos as WebP or JPG at 70–85% quality, and keep PNG only for graphics that need sharp edges or transparency. Resizing a 4,000 × 3,000 phone photo to 1,600 × 1,200 removes 84% of its pixels before compression even starts, and Google measures lossy WebP at 25–34% smaller than a comparable JPEG.',
    body: [
      { h2: 'Why image size matters', html: `<p>On most web pages, images are the heaviest files a browser downloads. A single photo copied straight from a phone is often several megabytes, which is more than the HTML, CSS and JavaScript of a typical page put together. Large images slow down the moment the main content appears, cost visitors mobile data and make a page feel sluggish on weak connections.</p>
<p>Google’s Core Web Vitals use <strong>Largest Contentful Paint</strong> (LCP) as a loading measure, and the largest element on a page is very often a hero image. A “good” LCP is 2.5 seconds or less. A 4 MB banner on a slow 4G connection can use up that budget on its own, so trimming images is usually the quickest speed win a small site can make.</p>
<p>The good news is that compression is cheap and mostly invisible. You can cut a photo to a small fraction of its original size with no difference that visitors notice on screen. The ${L('image-compressor', 'image compressor')} does it in your browser and shows the size before and after, so you can see the saving for every file.</p>` },
      { h2: 'Step 1: resize to the size you actually display', html: `<p>Resizing is the biggest single saving, and many people skip it. A browser has to download every pixel in the file, even if it then shrinks the image to fit a narrow column. Work out the widest the image is ever shown on your site, then double it so it stays sharp on high-density (Retina) phone and laptop screens.</p>
<p>The pixel count falls with the square of the width, so halving the width removes three quarters of the pixels. Here is what happens to a 4,000 × 3,000 photo (12 megapixels, a common phone resolution) as you shrink it. “Raw data” is the uncompressed size at 3 bytes per pixel, before any JPG or WebP compression is applied:</p>
${table(['Width × height', 'Megapixels', 'Raw data', 'Pixels kept', 'Good for'], [['4,000 × 3,000', '12.0', '36.0 MB', '100%', 'printing, not the web'], ['2,560 × 1,920', '4.92', '14.7 MB', '41%', 'full-screen hero on large monitors'], ['1,920 × 1,440', '2.76', '8.3 MB', '23%', 'full-width banners'], ['1,600 × 1,200', '1.92', '5.8 MB', '16%', 'an 800 px blog column at 2×'], ['1,200 × 900', '1.08', '3.2 MB', '9%', 'email, half-width images'], ['800 × 600', '0.48', '1.4 MB', '4%', 'thumbnails and cards']])}
<p>Compression then shrinks that raw data much further, but it always starts from the pixel count, so a smaller image compresses to a smaller file at the same quality setting. Use the ${L('image-resizer', 'image resizer')} to set an exact width with the aspect ratio locked, or set a maximum width directly in the compressor.</p>` },
      { h2: 'Step 2: choose the right format', html: `<p>Each format is good at a different kind of image. Picking the wrong one can make a file several times bigger than it needs to be.</p>
${table(['Format', 'Compression', 'Transparency', 'Best for'], [['JPG', 'lossy', 'no', 'photos, when you need maximum compatibility'], ['WebP', 'lossy or lossless', 'yes', 'almost everything on a modern website'], ['PNG', 'lossless', 'yes', 'logos, icons, screenshots with text'], ['SVG', 'vector (no pixels)', 'yes', 'simple logos and icons that scale to any size'], ['GIF', 'lossless, 256 colours', 'yes', 'avoid; use WebP or a short video instead']])}
<p>According to Google’s WebP documentation, lossy WebP images are 25–34% smaller than comparable JPEG images at equivalent quality, and lossless WebP images are 26% smaller than PNGs. WebP also supports transparency in lossy mode, which a JPG cannot do. Every current version of Chrome, Edge, Firefox and Safari displays WebP, so for a website it is usually the best default. Convert existing files with ${L('jpg-to-webp', 'JPG to WebP')} or ${L('png-to-webp', 'PNG to WebP')}.</p>
<p>Keep a JPG copy if the same image goes into an email newsletter or a document, because some email clients and older software still handle JPG more reliably. And never save a photograph as PNG for the web: because PNG is lossless, a photo saved that way is typically many times larger than the same photo as JPG or WebP.</p>` },
      { h2: 'Step 3: pick a quality setting', html: `<p>Lossy formats throw away detail the eye is unlikely to miss, and the quality slider (0–100%) controls how much. The relationship is not linear: going from 100% to 85% saves a lot of bytes with almost no visible change, while dropping below about 50% brings blocky edges and smeared colour, especially in skies and skin tones.</p>
${table(['Quality', 'What you see on screen', 'Use it for'], [['90–100%', 'no visible difference, large files', 'photography portfolios, product zoom images'], ['75–85%', 'no difference for most people', 'most website photos (a good default)'], ['60–70%', 'slight softness on close inspection', 'thumbnails, background images, upload limits'], ['below 50%', 'visible blocks and banding', 'avoid for anything important']])}
<p>Rules of thumb that work for many sites: aim for roughly 100–200 KB for a full-width hero photo and under 100 KB for images inside an article. These are targets, not hard limits. Busy, detailed photos need more bytes than a plain product shot on a white background, so judge by eye at 100% zoom and accept whatever size looks right.</p>` },
      { h2: 'Worked example: a phone photo for a blog post', html: `<p>Say your blog’s text column is 800 pixels wide and you want to add a 4,000 × 3,000 photo taken on a phone.</p>
<ol><li><strong>Resize.</strong> Double the column width: 800 × 2 = 1,600 px. Keeping the 4:3 shape, the height is 1,600 × 3 ÷ 4 = 1,200 px. That is 1.92 megapixels instead of 12, so 84% of the pixels are gone.</li><li><strong>Convert.</strong> Choose WebP output, since it is a photo with no transparency.</li><li><strong>Set quality.</strong> Start at 80%. If the result is still above your target, try 75%, then 70%, checking the image each time.</li><li><strong>Check the saving.</strong> If the original was 3.6 MB and the result is 180 KB, the file is (3,600 − 180) ÷ 3,600 × 100 = 95% smaller. The formula is the same percentage-decrease calculation explained in our guide on ${L('blog/how-to-calculate-percentage-increase', 'how to calculate percentage increase and decrease')}.</li></ol>
<p>The exact kilobytes depend on the photo, so treat the 180 KB as an illustration. The ${L('image-compressor', 'compressor')} shows the real number for your file.</p>` },
      { h2: 'Finishing touches in your HTML', html: `<ul><li><strong>Set width and height.</strong> Add <code>width</code> and <code>height</code> attributes to every <code>&lt;img&gt;</code> so the browser reserves space and the page does not jump while images load.</li><li><strong>Lazy-load images below the fold.</strong> Add <code>loading="lazy"</code> to images further down the page. Do not lazy-load the main hero image, because that delays the very element LCP measures.</li><li><strong>Serve several sizes.</strong> With <code>srcset</code> you can offer, for example, 800, 1,200 and 1,600 px versions and let each device download the one it needs.</li><li><strong>Name files clearly and add alt text.</strong> <code>blue-ceramic-mug.webp</code> with an accurate <code>alt</code> description helps visitors using screen readers and helps search engines understand the image.</li><li><strong>Strip what you do not need.</strong> Camera metadata such as GPS location is rarely useful on a public website. Re-encoding an image in a browser-based tool like ours generally does not carry that metadata over.</li></ul>` },
    ],
    faqs: [
      { q: 'What is the best image size for a website?', a: 'Make each image about twice as wide as the largest size it is displayed at: around 1,600 px for an 800 px content column and 1,920–2,560 px for a full-width banner. For file size, roughly 100–200 KB for a hero photo and under 100 KB for in-article images are sensible targets.' },
      { q: 'Is WebP better than JPG for websites?', a: 'Usually, yes. Google measures lossy WebP at 25–34% smaller than a comparable JPEG, it supports transparency, and all current major browsers display it. Keep a JPG version for email or for software that cannot open WebP.' },
      { q: 'Does compressing an image reduce its quality?', a: 'Lossy compression (JPG, lossy WebP) removes some detail, but at around 75–85% quality most people cannot see a difference on screen. Lossless compression (PNG, lossless WebP) keeps every pixel exactly, but the files are larger.' },
    ],
  },
  {
    slug: 'how-to-write-a-meta-description',
    title: 'How to Write a Meta Description: Length in Pixels',
    metaDescription: 'How to write a meta description: keep it under about 920 px (roughly 150–160 characters), lead with what the page gives and match the search.',
    focusKeyword: 'how to write a meta description',
    h1: 'How to write a meta description (and how long it should be)',
    published: '2026-12-22', updated: '2026-12-22',
    tools: ['serp-snippet-preview', 'word-counter', 'slug-generator'],
    summary: 'A good meta description is one or two plain sentences that say what the page gives the searcher, include the words they searched for, and fit in about 920 pixels on a desktop results page. In ordinary English that is roughly 150–160 characters, but Google measures width, not characters: 97 characters in capital letters can fill as much space as 139 in normal text. Google does not use the description to rank pages, but it is often the text people read before deciding to click.',
    body: [
      { h2: 'What a meta description is', html: `<p>The meta description is a short summary of a page that sits in the page’s HTML head, invisible on the page itself:</p>
<p><code>&lt;meta name="description" content="Free paint calculator: find how many gallons…"&gt;</code></p>
<p>Search engines can show it as the grey snippet under the blue title in the results. Google’s own documentation is clear on two points. First, there is no fixed length limit: the snippet is shortened as needed to fit the screen. Second, Google may show different text taken from the page itself when it thinks that answers the searcher better. So the description is a suggestion, not a guarantee — but a clear, accurate one is shown far more often than a vague or stuffed one.</p>
<p>It also matters outside Google. Many social networks and chat apps fall back to the description when a link is shared and no social preview tags are set, and Bing uses it in much the same way.</p>` },
      { h2: 'Why Google counts pixels, not characters', html: `<p>You will often read “keep it under 160 characters”. That is a rough rule, because Google cuts the snippet when it runs out of <strong>width</strong>. On desktop the description is set in Arial at about 14 px, and the cut-off is commonly measured at around 920 pixels across two lines. Narrow letters take up much less room than wide ones:</p>
${table(['Character', 'Width at 14 px Arial', 'How many fit in 920 px'], [['i or l', '3.1 px', 295], ['space', '3.9 px', 236], ['e, a or o', '7.8 px', 118], ['m or M', '11.7 px', 78], ['W', '13.2 px', 69]])}
<p>Ordinary sentences average about 6.2 px per character, so roughly 148 characters fill 920 px — which is where the familiar 150–160 rule comes from. Text full of capitals, numbers and wide letters gets cut sooner. A 97-character line written entirely in capitals measures 872 px, almost the same as a 139-character sentence in normal case (862 px).</p>
<p>Mobile results are laid out differently and screen widths vary, so there is no single mobile number. The practical answer is to put the most important words in the first half of the description, so the point survives wherever the cut happens. The ${L('serp-snippet-preview', 'SERP snippet preview')} measures your text in pixels as you type and shows where a desktop snippet would end.</p>` },
      { h2: 'What to put in it', html: `<p>Think of the description as the answer to “why should I click this result instead of the next one?”. A simple pattern works for most pages:</p>
<ol><li><strong>Say what the page does or answers</strong>, using the words people search for. Google bolds words in the snippet that match the query, which helps your result stand out.</li><li><strong>Add one specific detail</strong> — a number, a feature, what is included. “Includes doors, windows and coats” is more useful than “the best paint calculator”.</li><li><strong>Remove anything that is not true or not on the page.</strong> If the description promises something the page doesn’t deliver, visitors leave quickly and Google is more likely to replace it.</li></ol>
<p>A few things to avoid: the same description on many pages (Google’s guidelines specifically ask for a unique one per page), lists of keywords separated by commas, double quotation marks inside the attribute (they end the HTML attribute early), and filler such as “Welcome to our website”.</p>` },
      { h2: 'Worked example: fixing a description that is too long', html: `<p>Here is a first draft for a paint calculator page, measured at 14 px Arial:</p>
<p><em>“Our free paint calculator helps you find out exactly how many gallons or litres of paint you need for any room in your home, including walls, ceilings, doors, windows, trim and multiple coats, so you never buy too much.”</em></p>
<p>It is 219 characters and about 1,339 px wide, so roughly the last third would be cut off on desktop — including the benefit at the end. The rewrite leads with the keyword, drops the filler words (“helps you find out exactly”, “in your home”) and keeps one concrete detail:</p>
${table(['Version', 'Characters', 'Width', 'Result'], [['First draft', 219, '1,339 px', 'cut off after about two thirds'], ['Rewrite', 139, '862 px', 'fits with room to spare'], ['Keyword only (“Paint calculator.”)', 17, '99 px', 'fits, but gives no reason to click'], ['All-caps sales line', 97, '872 px', 'fits, but hard to read and looks spammy']])}
<p>The rewrite reads: <em>“Free paint calculator: find how many gallons of paint you need for a room, with doors, windows and coats included. Works in feet or metres.”</em> It fits, says what the tool does, and includes the detail that makes it different. To check the character count while you draft, paste the text into the ${L('word-counter', 'word counter')}; for the real width, use the snippet preview.</p>` },
      { h2: 'Why Google sometimes shows different text', html: `<p>Even a good description is not always used. Google picks the snippet for each search, so the same page can show your description for one query and a sentence from the body for another. That happens most when:</p>
<ul><li>the search is more specific than the description — for example someone searches a precise number that only appears in a table on the page;</li><li>the description is missing, very short, duplicated across pages or stuffed with keywords;</li><li>the description doesn’t match what the page is actually about.</li></ul>
<p>You can’t force Google to use yours, but you can make it the best candidate: describe the page accurately, include the main question it answers, and make sure the page itself has a clear answer near the top. Also remember that the description is <strong>not a ranking factor</strong> — Google said years ago that it does not use the meta description to rank pages. Its job is to earn the click once you already appear.</p>
<p>The same thinking applies to the rest of the result. A readable URL helps searchers trust a link — the ${L('slug-generator', 'slug generator')} turns a title into a short, hyphenated address — and fast-loading pages keep the visitors you win; our guide to ${L('blog/how-to-compress-images-for-a-website', 'compressing images for a website')} covers the biggest speed fix.</p>` },
      { h2: 'Quick checklist', html: `<ul><li>One or two sentences, written for a person, not a robot.</li><li>The main search phrase near the start.</li><li>One specific detail: a number, a feature or what is included.</li><li>Under about 920 px on desktop — roughly 150–160 characters of normal text, fewer if it uses many capitals or wide letters.</li><li>Unique to the page and true to what the page delivers.</li><li>No double quotation marks inside the attribute.</li></ul>
<p>Paste your title and description into the ${L('serp-snippet-preview', 'SERP snippet preview')} before you publish: a green bar means it fits, amber means it is close and red means it will probably be cut.</p>` },
    ],
    faqs: [
      { q: 'How many characters should a meta description be?', a: 'Aim for roughly 150–160 characters of normal text. Google actually cuts by width — about 920 pixels on desktop — so a description with many capitals or wide letters such as W and M needs to be shorter. Put the key words in the first half in case it is cut earlier on mobile.' },
      { q: 'Does the meta description affect SEO rankings?', a: 'Not directly. Google has said it does not use the meta description as a ranking signal. It can still affect how many people click your result, which is why it is worth writing carefully.' },
      { q: 'Why is Google not showing my meta description?', a: 'Google chooses the snippet for each search and may use text from the page when it matches the query better, or when the description is missing, duplicated, too short or stuffed with keywords. An accurate, specific description that matches the page is used more often.' },
    ],
  },
  {
    slug: 'how-to-convert-png-to-jpg-without-losing-quality',
    title: 'How to Convert PNG to JPG Without Losing Quality',
    metaDescription: 'Convert PNG to JPG without losing quality you can see: save once at 85–92%, pick a background for transparency and keep screenshots as PNG.',
    focusKeyword: 'convert png to jpg without losing quality',
    h1: 'How to convert PNG to JPG without losing quality',
    published: '2026-12-23', updated: '2026-12-23',
    tools: ['png-to-jpg', 'image-compressor', 'png-to-webp', 'image-converter'],
    summary: 'Strictly speaking, every PNG to JPG conversion loses some data, because JPG is a lossy format. In practice you can make the loss invisible: convert once, from the original PNG, at 85–92% quality, and choose a background colour for any transparent areas. In our test, a 600 × 400 photo saved as PNG (456 KB) became a 77 KB JPG at 92% quality — 83% smaller with no difference you can see at normal size. Screenshots are the exception: there JPG saved just 5% at 92% quality and blurs small text, so keep them as PNG or use WebP.',
    body: [
      { h2: 'Can you convert PNG to JPG without losing quality?', html: `<p>Not in the strict sense. PNG is <strong>lossless</strong>: it stores every pixel exactly. JPG is <strong>lossy</strong>: it splits the image into small blocks and throws away fine detail and colour information that the eye is least likely to notice. Even at 100% quality a JPG is not a pixel-perfect copy of the PNG.</p>
<p>What you can do is make the loss <strong>invisible</strong>. At a high quality setting the changes are smaller than anything you would see on a screen or in an ordinary print, and the file is still far smaller than the PNG. So the practical goal is “no visible quality loss”, and that is easy to reach for photos. It is harder for screenshots, logos and anything with sharp edges or small text, which is why the right answer depends on what is in the image.</p>
<p>Two other things change in the conversion. JPG has <strong>no transparency</strong>, so any see-through areas must be filled with a solid colour. And a JPG is meant to be a finished, final copy: every time you open and re-save it, a little more detail is lost.</p>` },
      { h2: 'What we measured: file size vs quality', html: `<p>To give real numbers rather than guesses, we converted two photos stored as PNG — a 600 × 400 picture of a coffee cup and a 512 × 512 portrait — to JPG in Chrome, using the same browser image engine the ${L('png-to-jpg', 'PNG to JPG converter')} uses. For each quality setting we recorded the file size and the PSNR (peak signal-to-noise ratio), a standard measure of how closely the JPG matches the original pixels. Higher PSNR means a closer match.</p>
${table(['JPG quality', 'Coffee photo size', 'Smaller than PNG', 'PSNR', 'Portrait size', 'Smaller than PNG'], [['PNG original', '456 KB', '—', 'exact', '773 KB', '—'], ['100%', '338 KB', '26%', '50.3 dB', '326 KB', '58%'], ['92%', '77 KB', '83%', '36.2 dB', '72 KB', '91%'], ['85%', '55 KB', '88%', '34.1 dB', '52 KB', '93%'], ['75%', '40 KB', '91%', '32.4 dB', '39 KB', '95%'], ['60%', '30 KB', '93%', '31.1 dB', '30 KB', '96%'], ['40%', '22 KB', '95%', '29.9 dB', '24 KB', '97%']])}
<p>Three things stand out. First, 100% quality gives the closest copy but keeps most of the file size, so it is rarely worth it. Second, the jump from 100% to 92% cuts the coffee photo from 338 KB to 77 KB — over three quarters of the remaining size — while the picture still looks the same at normal viewing size. Third, below about 75% the savings get small (a few KB each step) while the quality keeps falling, and blocky edges start to appear in smooth areas such as skies and skin.</p>
<p>PSNR is a rough mathematical score, not a perfect stand-in for the human eye, so always look at the result at 100% zoom. The percentages are worked out as (PNG size − JPG size) ÷ PNG size × 100, the same percentage-decrease formula explained in ${L('blog/how-to-calculate-percentage-increase', 'how to calculate percentage increase and decrease')}. Exact sizes depend on the image, so treat these as an illustration of the pattern.</p>` },
      { h2: 'Screenshots and graphics: when not to use JPG', html: `<p>The picture is very different for screenshots, charts, logos and anything made of flat colour and sharp lines. PNG compresses those well, and JPG struggles with hard edges. We ran the same test on a 1,200 × 800 screenshot of a dashboard with text, a table and a bar chart:</p>
${table(['Format', 'File size', 'Compared with PNG', 'What happens to the text'], [['PNG', '65 KB', '—', 'perfectly sharp'], ['JPG 100%', '133 KB', '105% bigger', 'sharp, but the file doubled'], ['JPG 92%', '62 KB', '5% smaller', 'faint halos around letters'], ['JPG 75%', '44 KB', '32% smaller', 'visible fuzz around small text and lines'], ['JPG 40%', '31 KB', '52% smaller', 'blotchy, small print hard to read']])}
<p>At 100% quality the JPG was more than twice the size of the PNG, and at 92% it saved almost nothing. To get a real saving you have to drop the quality far enough that small text starts to blur. For this kind of image there is nothing to gain from JPG unless a website or form demands it. If you need a smaller file, try ${L('png-to-webp', 'PNG to WebP')} (lossless WebP keeps every pixel and is usually smaller than PNG) or run the PNG through the ${L('image-compressor', 'image compressor')}.</p>
<p>A simple rule: <strong>photos → JPG or WebP; screenshots, logos, icons and diagrams → PNG or WebP</strong>.</p>` },
      { h2: 'Step by step: converting with the least loss', html: `<ol><li><strong>Start from the original PNG.</strong> Do not convert a JPG that was already compressed, or an image saved from a chat app that recompressed it; the existing damage carries over.</li><li><strong>Open the ${L('png-to-jpg', 'PNG to JPG converter')}</strong> and drop in your files. It runs in your browser, so nothing is uploaded, and it handles up to 30 images at once.</li><li><strong>Set the quality.</strong> The tool starts at 92%, which suits most photos. Use 85% for a smaller file when the image is only shown on a web page, and 95% or more for an image with small text you cannot avoid saving as JPG.</li><li><strong>Choose the background colour.</strong> Transparent areas are filled with white by default. If the image will sit on a coloured page or slide, pick that colour instead, so the edges blend in rather than showing a white box.</li><li><strong>Resize if it is too big.</strong> If the image is much larger than it will ever be displayed, set a maximum width. Fewer pixels make a smaller file at the same quality — see our guide to ${L('blog/how-to-compress-images-for-a-website', 'compressing images for a website')} for size targets.</li><li><strong>Check the result at 100% zoom</strong> before you delete anything. Look at fine edges, text and smooth gradients.</li></ol>` },
      { h2: 'Tips to keep the best quality', html: `<ul><li><strong>Keep the PNG as your master copy.</strong> If you need to edit the image later, edit the PNG and export a fresh JPG. Editing and re-saving the JPG adds a new round of compression every time.</li><li><strong>Convert once.</strong> Going PNG → JPG → PNG → JPG does not undo anything; converting a JPG back to PNG only freezes the damage that is already there.</li><li><strong>Watch out for transparency.</strong> Logos and stickers with transparent backgrounds lose that transparency in a JPG. If you need the background to stay see-through, keep PNG or use WebP.</li><li><strong>Don’t chase 100%.</strong> As the test shows, 100% quality produces large files for a small, usually invisible improvement over 92%.</li><li><strong>Expect colour bands in gradients at low quality.</strong> Smooth blue skies and soft shadows are the first places to show steps or blocks; if you see them, raise the quality a few points.</li></ul>
<p>If you later need a PNG again — for example a platform asks for one — the ${L('jpg-to-png', 'JPG to PNG converter')} will do it, but it will not bring back any detail the JPG removed.</p>` },
    ],
    faqs: [
      { q: 'What is the best JPG quality when converting from PNG?', a: 'For photos, 85–92% gives files that look the same as the original at normal size while being far smaller: in our test a 456 KB PNG photo became 77 KB at 92% and 55 KB at 85%. Use 95% or more if the image contains small text.' },
      { q: 'Why is my JPG bigger than the PNG?', a: 'This happens with screenshots, logos and flat graphics, especially at high quality settings. PNG compresses flat colour and sharp edges very efficiently, while JPG is designed for photos. In our test a 65 KB screenshot became 133 KB as a 100% quality JPG. Keep such images as PNG or convert them to WebP.' },
      { q: 'Does converting PNG to JPG remove the transparent background?', a: 'Yes. JPG cannot store transparency, so transparent areas are filled with a solid colour — white by default in most converters. Pick a colour that matches where the image will be used, or keep PNG or WebP if the background must stay transparent.' },
    ],
  },
];

export const postBySlug = new Map(posts.map((p) => [p.slug, p]));
export const postPath = (p: BlogPost | string) => `/blog/${typeof p === 'string' ? p : p.slug}/`;
export const postsForTool = (toolSlug: string) => posts.filter((p) => p.tools.includes(toolSlug));
