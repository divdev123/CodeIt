// Finance and marketing track. Same format as fullstack.js. UK figures were checked on GOV.UK on 28 December 2026.
STAGES.push({
id: 'bz1', track: 'bz', title: 'Find a problem worth solving', hours: 15,
sum: 'Most products fail because nobody needed them. Find out before you build.',
skills: ['Describe a specific customer and their problem', 'Interview people without leading them', 'Test demand before you write code', 'Write a clear positioning statement'],
lessons: [
['Start with a person, not an idea', String.raw`
"An app for small businesses" is nobody. "Mobile hairdressers who take bookings by text message" is somebody: you can find them, talk to them, and picture their day.

Write one sentence:

~~~
[Specific person] struggles to [do something]
because [reason], and today they [workaround].
~~~

For example: *Mobile hairdressers lose bookings because they can't answer texts while cutting hair, and today they reply late in the evening.*

The **workaround** is the best evidence you can get. If people already spend time or money on a clumsy fix, the problem is real. If they do nothing about it, they may not care enough to pay.

Good problems are **frequent**, **painful**, and belong to people who **can pay** and whom **you can reach**. Problems from your own work or hobbies give you a head start.`],
['Interviews that tell the truth', String.raw`
People are kind. Ask "Would you use this?" and they say yes, then never sign up. Ask about the **past**, not the future.

Weak questions:

- "Do you think this is a good idea?"
- "Would you pay £10 for this?"

Useful questions:

- "Tell me about the last time that happened."
- "What did you do about it?"
- "What did that cost you?"
- "What else have you tried?"

Don't pitch. Listen for about 80% of the time. Write down their exact words, because they will become your marketing copy.

Talk to **at least five** people from the same group. If the same complaint comes up without prompting, you are on to something. If every conversation is different, your group is too broad.

Ask at the end: "Who else should I talk to?"`],
['Test demand cheaply', String.raw`
You can learn a lot in a weekend, before building the product:

- **Landing page** with a clear promise and a sign-up box. You can build one now.
- **By hand**: deliver the result yourself for three customers. No code at all.
- **Pre-sale**: offer an early price, and refund everyone if you don't deliver.

Compliments cost nothing. Look for **commitment**: money, time, or their reputation (introducing you to someone).

Then write your **positioning**, so that people understand it at once:

~~~
For [customer] who [need],
[product] is a [category] that [main benefit].
Unlike [what they use now], it [difference].
~~~

An **MVP** (minimum viable product) is the smallest thing that solves the problem for real. Smaller than you think: one kind of customer, one job, done properly.

Be honest on test pages. Say it is coming soon if it is, and tell people what you will do with their email address.`]],
challenges: [
{ t: 'Score your ideas', k: 'js', d: String.raw`
Compare ideas with numbers in place of excitement. Each idea has a ~name~ and scores from 1 to 5 for ~pain~, ~frequency~ and ~reach~.

Write ~rank(ideas)~ that returns the **names** from best to worst. Pain counts double. Don't change the original array.`,
  seed: 'function rank(ideas) {\n  // your code\n}',
  sol: 'function rank(ideas) {\n  const score = i => i.pain * 2 + i.frequency + i.reach;\n  return [...ideas]\n    .sort((a, b) => score(b) - score(a))\n    .map(i => i.name);\n}',
  hint: 'sort() changes the array it is called on, so copy with [...ideas] first. b minus a sorts from high to low.',
  tests: [
    ['The highest score should come first.', 'rank([{name:"A",pain:1,frequency:1,reach:1},{name:"B",pain:5,frequency:5,reach:5}])[0] === "B"'],
    ['Pain should count double.', 'rank([{name:"A",pain:1,frequency:4,reach:1},{name:"B",pain:4,frequency:1,reach:1}])[0] === "B"'],
    ['The original order should not change.', '(()=>{const x=[{name:"A",pain:1,frequency:1,reach:1},{name:"B",pain:5,frequency:5,reach:5}];rank(x);return x[0].name==="A"})()']] },
{ t: 'Did the test page work?', k: 'js', d: String.raw`
Write ~conversion(visitors, signups)~ that returns the sign-up rate as a **percentage with one decimal**.

~~~
conversion(400, 26)  // 6.5
~~~

With no visitors, return ~0~.`,
  seed: 'function conversion(visitors, signups) {\n  // your code\n}',
  sol: 'function conversion(visitors, signups) {\n  if (visitors === 0) return 0;\n  return Math.round((signups / visitors) * 1000) / 10;\n}',
  hint: 'Multiply the fraction by 1000, round it, then divide by 10. That leaves one decimal.',
  tests: [
    ['~conversion(400, 26)~ should return ~6.5~.', 'conversion(400,26) === 6.5'],
    ['~conversion(300, 10)~ should return ~3.3~.', 'conversion(300,10) === 3.3'],
    ['No visitors should return ~0~.', 'conversion(0,0) === 0']] }],
quiz: [
['Which interview question gives the best evidence?', ['"Tell me about the last time it happened"', '"Would you use an app that fixed this?"', '"How much would you pay for this?"', '"Do you like the idea so far?"'], 'Past behaviour is a fact. Opinions about the future are mostly politeness.'],
['What is the strongest sign of demand?', ['Someone pays in advance', 'Someone calls it a great idea', 'Someone follows you online', 'Someone promises to tell friends'], 'Commitment costs people something. Praise doesn\'t.'],
['People already use a messy spreadsheet for the job. What does that suggest?', ['The problem is real enough to work on', 'There is no room for a product here', 'They will never pay for any software', 'You should copy their spreadsheet exactly'], 'A workaround shows that they care. It is also your real competitor.'],
['What is an MVP?', ['The smallest thing that solves the problem', 'A version with every planned feature', 'A design that shows how it might look', 'The most valuable customer you have'], 'It has to work for real, for someone, and be small.'],
['Five interviews, five unrelated complaints. What now?', ['Choose a narrower group of people', 'Build something for all five of them', 'Take the complaint you like most', 'Give up on talking to customers'], 'A pattern appears when the people have something in common.']],
project: { t: 'Validate your product idea', d: 'Use the idea behind your full stack capstone, or a new one.',
  todo: ['Write the one-sentence problem statement', 'List 15 people or places where you can find this customer', 'Interview five people and keep notes in their words', 'Highlight every complaint that came up more than once', 'Write your positioning statement', 'Put it on your landing page with a sign-up form', 'Decide: build, change or drop, and write down why'],
  stretch: 'Deliver the result by hand for one person and ask to be paid.' },
res: [
['Y Combinator Startup School', 'https://www.startupschool.org/', 'Course', 'Free course for founders, about seven weeks part time.'],
['Paul Graham: How to get startup ideas', 'https://paulgraham.com/startupideas.html', 'Essay', 'Why good ideas are noticed, not invented.'],
['The Mom Test', 'https://www.momtestbook.com/', 'Book', 'Paid, short, and the best book on customer interviews.']]
});

STAGES.push({
id: 'bz2', track: 'bz', title: 'The numbers behind a business', hours: 20,
sum: 'Read the three statements, know your margins, and never be surprised by an empty bank account.',
skills: ['Tell revenue, profit and cash apart', 'Work out margins and break-even', 'Read a profit and loss, balance sheet and cash flow', 'Forecast how long your money lasts'],
lessons: [
['Revenue, profit and cash', String.raw`
Three words people mix up, sometimes fatally:

- **Revenue**: everything customers paid you.
- **Profit**: what is left after costs.
- **Cash**: what is in the bank today.

~~~
Revenue                     £5,000
- cost of sales             £1,000   (hosting, card fees)
= gross profit              £4,000   80% gross margin
- running costs             £3,200   (tools, ads, wages)
= operating profit            £800   16% margin
~~~

**Gross margin** is gross profit divided by revenue. Software often has a high one, because serving one more customer costs little.

A profitable business can still run out of cash: you invoice £5,000 in March, the client pays in June, and rent is due in April.

**Rule:** when money arrives, move the part you will owe in tax to another account straight away.`],
['Fixed costs, variable costs, break-even', String.raw`
**Fixed costs** stay the same however much you sell: a domain, a £25 tool, your salary. **Variable costs** grow with each sale: card fees, hosting per user, support.

**Contribution** is what each sale leaves after its own variable costs.

~~~
Price per month             £12
- variable cost per customer £2
= contribution              £10

Fixed costs                £400 a month
Break-even = 400 / 10  =  40 customers
~~~

Customer 41 is the first to add profit.

You have three ways to reach break-even sooner: raise the price, lower the variable cost, or lower the fixed costs. Try the sum with a £15 price: contribution is £13, and you need only 31 customers.

Do this **before** building. If the answer is "9,000 customers in month one", change the plan now, while it is free.`],
['The three statements and runway', String.raw`
- **Profit and loss**: did we make money over this period?
- **Balance sheet**: what do we own and owe today? Assets equal liabilities plus equity.
- **Cash flow statement**: where did the cash come from, and where did it go?

Read all three together. Profit without cash means that customers haven't paid. Cash without profit may mean that you borrowed it.

**Burn** is how much cash you lose each month. **Runway** is how long you can keep going:

~~~
Cash in bank       £9,000
Money in           £1,000 a month
Money out          £2,500 a month
Burn               £1,500 a month
Runway             6 months
~~~

Keep a simple monthly forecast: opening cash, in, out, closing cash. Look 12 months ahead and update it on the first of each month. Act when runway reaches six months, not one.

**Compound growth** is worth knowing too: 10% a month is not 120% a year, it is about 214%.`]],
challenges: [
{ t: 'Break-even calculator', k: 'js', d: String.raw`
Write ~breakEven(fixed, price, variable)~ that returns how many customers you need to cover your fixed costs, as a **whole number**.

If each sale leaves nothing or loses money, return ~Infinity~: no number of customers will save you.`,
  seed: 'function breakEven(fixed, price, variable) {\n  // your code\n}',
  sol: 'function breakEven(fixed, price, variable) {\n  const contribution = price - variable;\n  if (contribution <= 0) return Infinity;\n  return Math.ceil(fixed / contribution);\n}',
  hint: 'You can\'t have 30.8 customers, and 30 isn\'t enough. Round up with Math.ceil.',
  tests: [
    ['~breakEven(400, 12, 2)~ should return ~40~.', 'breakEven(400,12,2) === 40'],
    ['~breakEven(400, 15, 2)~ should round up to ~31~.', 'breakEven(400,15,2) === 31'],
    ['Selling at a loss should return ~Infinity~.', 'breakEven(400,2,3) === Infinity'],
    ['Selling at cost should return ~Infinity~.', 'breakEven(400,2,2) === Infinity']] },
{ t: 'Runway forecast', k: 'js', d: String.raw`
Write ~forecast(cash, moneyIn, moneyOut, months)~ that returns an array with the **closing cash of each month**.

Stop after the first month that ends below 0, because that is the month you ran out. Include that month.

~~~
forecast(1000, 200, 700, 6)  // [500, 0, -500]
~~~`,
  seed: 'function forecast(cash, moneyIn, moneyOut, months) {\n  // your code\n}',
  sol: 'function forecast(cash, moneyIn, moneyOut, months) {\n  const result = [];\n  for (let m = 0; m < months; m++) {\n    cash += moneyIn - moneyOut;\n    result.push(cash);\n    if (cash < 0) break;\n  }\n  return result;\n}',
  hint: 'Update cash, push it, then check whether to break.',
  tests: [
    ['The example should give ~[500, 0, -500]~.', 'forecast(1000,200,700,6).join() === "500,0,-500"'],
    ['It should stop at the number of months.', 'forecast(9000,1000,2500,3).join() === "7500,6000,4500"'],
    ['A growing business should never stop early.', 'forecast(0,500,100,12).length === 12']] }],
quiz: [
['You sold £10,000 this month but can\'t pay a bill. What is short?', ['Cash', 'Revenue', 'Gross margin', 'Contribution'], 'Sales become cash only when customers pay.'],
['Price £20, variable cost £5, fixed costs £300. Where is break-even?', ['20 customers', '15 customers', '60 customers', '12 customers'], 'Contribution is 20 - 5 = £15, and 300 / 15 = 20.'],
['Which is a variable cost?', ['Card fees on each sale', 'Your yearly domain name', 'A monthly design tool', 'The rent for a desk'], 'It grows with every sale. The others stay the same.'],
['£12,000 in the bank, £3,000 in and £5,000 out each month. How long is the runway?', ['6 months', '4 months', '2.4 months', '12 months'], 'Burn is 5,000 - 3,000 = £2,000 a month, and 12,000 / 2,000 = 6.'],
['Which statement shows what you own and owe on one date?', ['Balance sheet', 'Profit and loss', 'Cash flow statement', 'Sales forecast'], 'The other two cover a period of time. A balance sheet is a snapshot.']],
project: { t: 'Your first financial model', d: 'A 12-month spreadsheet for your product. You can copy the calculations into code later.',
  todo: ['List every fixed cost with its real current price', 'Work out the variable cost of one customer', 'Calculate break-even', 'Forecast customers month by month, cautiously', 'Build the monthly cash forecast', 'Make a bad version: half the customers, two months late', 'Write three sentences on what the numbers tell you'],
  stretch: 'Turn the model into a small web app with sliders.' },
res: [
['Principles of Finance (OpenStax)', 'https://openstax.org/details/books/principles-finance', 'Book', 'Free, peer-reviewed textbook.'],
['Khan Academy: Finance and capital markets', 'https://www.khanacademy.org/economics-finance-domain/core-finance', 'Course', 'Short videos on statements, interest and value.'],
['British Business Bank', 'https://www.british-business-bank.co.uk/', 'Reference', 'UK guides on managing cash and finding finance.']]
});

STAGES.push({
id: 'bz3', track: 'bz', title: 'Pricing and business models', hours: 15,
sum: 'Decide how you charge, and check that each customer is worth more than they cost.',
skills: ['Choose a business model that fits', 'Set a price based on value', 'Calculate lifetime value and payback', 'Design simple pricing tiers'],
lessons: [
['Ways to charge', String.raw`
- **Subscription**: steady income, but you must stay useful each month.
- **One-off purchase**: easy to sell; you start from zero every month.
- **Usage based**: fair, but customers worry about the bill.
- **Marketplace fee**: a share of each sale; hard to start because you need buyers and sellers together.
- **Services**: your time for money. The fastest route to income, limited by your hours.
- **Advertising**: needs a very large audience.

**Freemium** gives a free version to many so that a few will pay. It works when a free user costs almost nothing to serve and there is a natural reason to upgrade. For a one-person product, a **free trial** is usually simpler.

Many developers begin with services, spot the same request again and again, and turn it into a product. It pays the bills and does your customer research for you.`],
['Setting a price', String.raw`
Three starting points:

- **Cost-plus**: your cost and a margin. This gives you the floor.
- **Competitors**: what people already expect to pay.
- **Value**: a share of what you save or earn for them. This gives you the ceiling.

If your booking tool saves a hairdresser two missed appointments a month at £35 each, that is worth £70. A price of £12 is easy to say yes to.

Beginners nearly always charge **too little**. Low prices attract demanding customers and leave no money for support.

Practical advice:

- Offer **two or three tiers**, with one difference that matters between them.
- Give a discount for paying yearly. It brings cash in early.
- Show the price openly.
- Raise prices for new customers first.

If nobody ever says it is expensive, it is probably too cheap.`],
['Unit economics', String.raw`
Is one customer worth having?

- **CAC**, customer acquisition cost: marketing spend divided by new customers.
- **Churn**: the share of customers who leave each month.
- **LTV**, lifetime value: what one customer brings in, after variable costs, before leaving.

~~~
Contribution   £10 a month
Churn          5% a month
Average stay   1 / 0.05   = 20 months
LTV            £10 x 20   = £200

CAC            £40
LTV / CAC      5
Payback        £40 / £10  = 4 months
~~~

A common rule of thumb is that LTV should be at least **three times** CAC, with payback inside a year. It is a guide, not a law.

Cutting churn from 5% to 4% lifts LTV from £200 to £250 without a single new customer. **Keeping people is usually cheaper than finding them.**

With few customers these numbers jump around. Treat them as estimates until you have months of data.`]],
challenges: [
{ t: 'Lifetime value', k: 'js', d: String.raw`
Write ~unitEconomics({ price, variableCost, churn, cac })~, where ~churn~ is a monthly fraction such as ~0.05~.

Return ~{ ltv, ratio, paybackMonths }~. Round ~ltv~ to a whole number, ~ratio~ (LTV / CAC, using the unrounded LTV) to one decimal, and ~paybackMonths~ **up** to a whole month.`,
  seed: 'function unitEconomics({ price, variableCost, churn, cac }) {\n  // your code\n}',
  sol: 'function unitEconomics({ price, variableCost, churn, cac }) {\n  const contribution = price - variableCost;\n  const ltv = contribution / churn;\n  return {\n    ltv: Math.round(ltv),\n    ratio: Math.round((ltv / cac) * 10) / 10,\n    paybackMonths: Math.ceil(cac / contribution),\n  };\n}',
  hint: 'Average stay is 1 / churn, so LTV is contribution divided by churn.',
  tests: [
    ['The lesson\'s example should give an ~ltv~ of ~200~.', 'unitEconomics({price:12,variableCost:2,churn:0.05,cac:40}).ltv === 200'],
    ['Its ~ratio~ should be ~5~.', 'unitEconomics({price:12,variableCost:2,churn:0.05,cac:40}).ratio === 5'],
    ['Its ~paybackMonths~ should be ~4~.', 'unitEconomics({price:12,variableCost:2,churn:0.05,cac:40}).paybackMonths === 4'],
    ['Payback should round up.', 'unitEconomics({price:12,variableCost:2,churn:0.05,cac:41}).paybackMonths === 5']] },
{ t: 'Which price earns most?', k: 'js', d: String.raw`
You tested several prices. Each result looks like ~{ price, visitors, buyers }~.

Write ~bestPrice(results)~ that returns the price with the highest **revenue per visitor**. The most buyers isn't always the most money.`,
  seed: 'function bestPrice(results) {\n  // your code\n}',
  sol: 'function bestPrice(results) {\n  const perVisitor = r => (r.price * r.buyers) / r.visitors;\n  return results.reduce((best, r) =>\n    perVisitor(r) > perVisitor(best) ? r : best\n  ).price;\n}',
  hint: 'Revenue per visitor is price times buyers, divided by visitors. Dividing makes groups of different sizes comparable.',
  tests: [
    ['A higher price can win with fewer buyers.', 'bestPrice([{price:5,visitors:100,buyers:10},{price:12,visitors:100,buyers:6}]) === 12'],
    ['A price that scares everyone off should lose.', 'bestPrice([{price:5,visitors:100,buyers:10},{price:50,visitors:100,buyers:0}]) === 5'],
    ['Group size should be taken into account.', 'bestPrice([{price:10,visitors:1000,buyers:50},{price:10,visitors:100,buyers:9}].map((r,i)=>({...r,price:10+i}))) === 11']] }],
quiz: [
['Contribution is £8 a month and churn is 4%. What is the LTV?', ['£200', '£32', '£320', '£80'], '8 / 0.04 = 200. The average customer stays 25 months.'],
['What does value-based pricing start from?', ['What the result is worth to the customer', 'What it cost you to build the product', 'What your cheapest competitor charges', 'What you would personally pay for it'], 'Cost sets the floor, and value sets the ceiling.'],
['You spend £300 on ads and gain 10 customers. What is the CAC?', ['£30', '£3', '£300', '£3,000'], 'Spend divided by new customers: 300 / 10.'],
['Which usually improves LTV fastest without more marketing?', ['Lowering churn', 'Adding a free tier', 'Buying more adverts', 'Launching a second product'], 'Customers who stay longer pay for longer.'],
['When does freemium make sense?', ['Free users cost almost nothing to serve', 'You need income this month', 'You have very few potential customers', 'Each user needs personal support'], 'Only a small share will pay, so you need many users and tiny costs for each.']],
project: { t: 'Pricing page and model', d: 'Decide what your product costs, and defend it.',
  todo: ['Work out in pounds what your product saves or earns for a customer', 'Compare the prices of five alternatives, including "do nothing"', 'Choose a business model and write down why', 'Design two or three tiers', 'Calculate LTV, CAC and payback with cautious guesses', 'Build the pricing page', 'Ask three target customers to explain the page back to you'],
  stretch: 'Connect the page to Stripe in test mode and take a pretend subscription.' },
res: [
['Stripe: Guides', 'https://stripe.com/guides', 'Reference', 'Guides to pricing, subscriptions and payments.'],
['Y Combinator Library', 'https://www.ycombinator.com/library', 'Course', 'Search it for "pricing" and "business models".'],
['Khan Academy: Economics and finance', 'https://www.khanacademy.org/economics-finance-domain', 'Course', 'Supply, demand and why price changes behaviour.']]
});

STAGES.push({
id: 'bz4', track: 'bz', title: 'Marketing and launch', hours: 25,
sum: 'Get your first users by hand, then build channels that keep bringing more.',
skills: ['Write copy that explains the benefit', 'Find the first ten customers by hand', 'Choose and test marketing channels', 'Measure a funnel and fix its weakest step'],
lessons: [
['Say it so people get it', String.raw`
A visitor decides in seconds. Your first screen must answer: **What is it? Is it for me? What do I do next?**

Features describe your product. **Benefits** describe the customer's life:

- Feature: "Automated SMS reminders"
- Benefit: "Fewer clients forget their appointment"

A landing page that works:

- A headline with the benefit, in the customer's words
- One sentence on who it is for and how it works
- A picture of the real product
- One main button that says what will happen: "Start free trial"
- Proof: a real customer, a real number, or a demo
- Answers to the main worries: price, time to set up, how to cancel

**Never invent reviews or numbers.** It is dishonest and, in many countries, against consumer law. With no customers yet, show a demo and tell your story.

Read it aloud. If you wouldn't say it to a friend, rewrite it.`],
['The first ten customers', String.raw`
Don't start with adverts. Start with people, one at a time.

- Go back to everyone you interviewed.
- Join two places where your customers already talk: a forum, a trade group, a local meet-up. **Be useful for weeks** before you mention your product, and follow the rules.
- Follow up, one person at a time, with those who said you could:

~~~
Hi Sam, thanks for telling me how you handle
bookings. You said to get in touch when I had
something. It now replies while you're working.
Could I set it up for you, free for a month, and
hear what you think?
~~~

It is short, specific to them, and asks for one easy thing. Permission matters: in the UK you generally need consent before you email or message marketing to individuals, and **sole traders count as individuals**. Read the ICO's guidance first. Talking in person is always open to you.

- Set each customer up yourself and watch where they hesitate.

It doesn't scale, and that is fine. Ten people who would be upset to lose your product are worth more than a thousand who signed up and forgot.`],
['Channels and the funnel', String.raw`
After the first customers, test channels. Give each one a few weeks and one number to judge it by.

- **Search (SEO)**: slow to start, then lasting. Write the page that answers your customer's exact question.
- **Content and building in public**: share what you learn. Suits developers.
- **Communities and launches**: Product Hunt, Hacker News, Reddit. A burst, not a stream.
- **Email**: you own the list. Send only to people who asked.
- **Partnerships**: someone who already serves your customers.
- **Paid adverts**: fast and measurable, but only once LTV covers the cost.

Follow the **funnel**, with example numbers:

~~~
1,000 visitors
   50 sign up             5%
   20 finish setting up  40%
    5 pay                25%
~~~

Improve one step at a time. More visitors won't fix a product that people abandon during set-up.

Your developer skills are a marketing advantage: a free calculator or small tool can bring visitors for years.`]],
challenges: [
{ t: 'Find the leak', k: 'js', d: String.raw`
Write ~weakestStep(funnel)~. The funnel is an ordered array such as ~[['visit', 1000], ['signup', 50], ['paid', 5]]~.

Return the **name of the step** with the lowest conversion from the step before it.`,
  seed: 'function weakestStep(funnel) {\n  // your code\n}',
  sol: 'function weakestStep(funnel) {\n  let worst = Infinity;\n  let name = null;\n  for (let i = 1; i < funnel.length; i++) {\n    const rate = funnel[i][1] / funnel[i - 1][1];\n    if (rate < worst) {\n      worst = rate;\n      name = funnel[i][0];\n    }\n  }\n  return name;\n}',
  hint: 'Start at index 1. Each rate is this step\'s count divided by the previous step\'s count.',
  tests: [
    ['In the example, ~signup~ is weakest at 5%.', 'weakestStep([["visit",1000],["signup",50],["paid",5]]) === "signup"'],
    ['It should find a weak last step.', 'weakestStep([["visit",100],["signup",50],["paid",1]]) === "paid"'],
    ['It should find a weak middle step.', 'weakestStep([["a",100],["b",90],["c",9],["d",8]]) === "c"']] },
{ t: 'Compare channels', k: 'js', d: String.raw`
Write ~channelReport(channels)~. Each channel looks like ~{ name, spend, customers }~.

Return an array of ~{ name, cac }~, sorted from the cheapest to the most expensive. A channel with no customers has a CAC of ~Infinity~. Round the others to whole pounds.`,
  seed: 'function channelReport(channels) {\n  // your code\n}',
  sol: 'function channelReport(channels) {\n  return channels\n    .map(c => ({\n      name: c.name,\n      cac: c.customers ? Math.round(c.spend / c.customers) : Infinity,\n    }))\n    .sort((a, b) => (a.cac < b.cac ? -1 : a.cac > b.cac ? 1 : 0));\n}',
  hint: 'Infinity - Infinity is NaN, which confuses sort. Compare with < and > in place of subtracting.',
  tests: [
    ['It should calculate the CAC.', 'channelReport([{name:"ads",spend:300,customers:10}])[0].cac === 30'],
    ['No customers should give ~Infinity~.', 'channelReport([{name:"ads",spend:300,customers:0}])[0].cac === Infinity'],
    ['The cheapest should come first.', 'channelReport([{name:"ads",spend:300,customers:10},{name:"none",spend:9,customers:0},{name:"seo",spend:100,customers:10}]).map(c=>c.name).join() === "seo,ads,none"']] }],
quiz: [
['Which headline states a benefit?', ['Fewer clients forget their appointment', 'Now with automated SMS reminders', 'Built with React and PostgreSQL', 'The all-in-one booking platform'], 'It describes what improves for the customer.'],
['You have no users yet. What do you do first?', ['Contact likely customers one by one', 'Spend the savings on search adverts', 'Write to a thousand bought addresses', 'Design a better logo for the product'], 'You learn more from ten conversations than from a thousand clicks. Bought lists also cause legal trouble.'],
['1,000 visits, 200 sign-ups, 4 paying. Where do you look?', ['Between sign-up and paying', 'Between visiting and signing up', 'At getting more visitors', 'At the page\'s loading speed'], '20% sign up, which is strong. Only 2% of those pay.'],
['What is the main drawback of SEO?', ['It takes months to show results', 'It needs a budget for each click', 'It only works for large companies', 'It stops when you stop posting'], 'It is slow at first, but good pages keep working.'],
['You have no testimonials. What belongs on the page?', ['A demo of the real product', 'A review written by you', 'A made-up customer count', 'Logos of firms you admire'], 'Show, don\'t invent. False reviews are dishonest and often illegal.']],
project: { t: 'Launch your product', d: 'Put it in front of real people, on a date you have told someone about.',
  todo: ['Rewrite the landing page using words from your interviews', 'Add privacy-friendly analytics and define your funnel', 'Speak to 20 likely customers one at a time, and message only those who agreed', 'Set up your first three users yourself', 'Publish one article that answers a customer question', 'Launch in one community, following its rules', 'After two weeks, write down what each channel cost and brought in'],
  stretch: 'Build a small free tool that your customers would search for.' },
res: [
['HubSpot Academy', 'https://academy.hubspot.com/', 'Course', 'Free certificates in content, email and inbound marketing.'],
['Google: SEO starter guide', 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide', 'Reference', 'From the source. Ignore most other SEO advice until you have read it.'],
['Google Skillshop', 'https://skillshop.withgoogle.com/', 'Course', 'Free training for Google Analytics and Google Ads.'],
['ICO: Electronic mail marketing', 'https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/', 'Reference', 'When you may email or text people in the UK.'],
['Paul Graham: Do things that don\'t scale', 'https://paulgraham.com/ds.html', 'Essay', 'Why finding users by hand is the right start.']]
});

STAGES.push({
id: 'bz5', track: 'bz', title: 'Running it legally and growing', hours: 15,
sum: 'Register, invoice, keep records, and decide what to do next from evidence.',
skills: ['Compare sole trader and limited company', 'Send invoices and keep records', 'Know the basics of data protection', 'Track the few metrics that matter'],
lessons: [
['Setting up in the UK', String.raw`
Most developers start as one of these:

- **Sole trader**: simplest. You and the business are legally the same, so its debts are yours.
- **Limited company**: separate from you, which limits your risk. More paperwork, and its accounts are public.

You register as a sole trader by registering for Self Assessment. You must do so if you earn more than **£1,000** from self-employment in a tax year (6 April to 5 April). The deadline is **5 October** after the end of that tax year.

You must register for **VAT** if your taxable turnover goes over **£90,000** in the last 12 months, or if you expect to pass that in the next 30 days.

These figures come from GOV.UK and were checked in December 2026. Tax rules change, so follow the links below before you act. This is general information, not tax advice; an accountant can look at your own situation.

Outside the UK? The ideas are the same, but look up your own country's rules.`],
['Invoices, contracts and data', String.raw`
**An invoice** needs a unique number, the date, your name and address, the client's, what it is for, the amount, and when and how to pay. Put "Payment due within 14 days" on it, and follow up the day after.

**Before client work, agree in writing:**

- what you will deliver, and what you won't
- price and payment dates (ask for part of it up front)
- how many rounds of changes
- who owns the code, and when
- how either side can end it

Keep every receipt and invoice from the first day, and use a separate bank account.

**Personal data:** if you store names or emails of people in the UK, data protection law (UK GDPR) applies to you.

- Collect only what you need, and say why, in a privacy notice.
- Keep it secure, and delete it when you no longer need it.
- Let people see and remove their data.
- Many businesses that use personal data must pay a fee to the ICO. Its website has a quick self-check.`],
['Deciding what to do next', String.raw`
Watch a few numbers, weekly:

- **MRR**: monthly recurring revenue
- **Churn**: who left, and why (ask them)
- **Activation**: how many new users reach the moment when it becomes useful
- **Runway**

Avoid **vanity metrics**, such as total sign-ups. They only ever go up, so they can't tell you that something is wrong.

To choose features, score each one:

~~~
score = people helped x how much it helps
        ---------------------------------
                 effort in days
~~~

And ask who wants it: ten customers who pay, or one visitor who never signed up?

**Product-market fit** feels like demand pulling you along: people use it without reminders, complain when it breaks, and tell others. Before that, stay small and keep talking to users. After that, spend on growth.

If months of honest effort bring neither use nor money, change direction. Your skills and your users' trust go with you.`]],
challenges: [
{ t: 'Invoice total', k: 'js', d: String.raw`
Write ~invoice(lines, vatRate)~. Each line has ~hours~ and ~ratePence~. ~vatRate~ is a percentage, such as ~20~.

Return ~{ net, vat, total }~ in **whole pence**. Round the VAT to the nearest penny.`,
  seed: 'function invoice(lines, vatRate) {\n  // your code\n}',
  sol: 'function invoice(lines, vatRate) {\n  const net = lines.reduce((s, l) => s + Math.round(l.hours * l.ratePence), 0);\n  const vat = Math.round((net * vatRate) / 100);\n  return { net, vat, total: net + vat };\n}',
  hint: 'Work in pence throughout. Add up the lines first, then work out VAT on the sum.',
  tests: [
    ['Ten hours at £40 should be ~40000~ net.', 'invoice([{hours:10,ratePence:4000}],20).net === 40000'],
    ['VAT at 20% should be ~8000~.', 'invoice([{hours:10,ratePence:4000}],20).vat === 8000'],
    ['The total should be ~48000~.', 'invoice([{hours:10,ratePence:4000}],20).total === 48000'],
    ['No VAT should leave the total equal to net.', '(()=>{const i=invoice([{hours:1.5,ratePence:3333}],0);return i.total===i.net&&i.net===5000})()']] },
{ t: 'MRR movements', k: 'js', d: String.raw`
Investors and founders ask how revenue changed, not only how much there is. Write ~mrrChange(before, after)~, where both are objects of customer to monthly price.

Return ~{ added, lost, net }~:

- ~added~: new customers plus upgrades
- ~lost~: customers who left plus downgrades, as a positive number
- ~net~: ~added - lost~`,
  seed: 'function mrrChange(before, after) {\n  // your code\n}',
  sol: 'function mrrChange(before, after) {\n  let added = 0;\n  let lost = 0;\n  const everyone = new Set([...Object.keys(before), ...Object.keys(after)]);\n  for (const c of everyone) {\n    const change = (after[c] || 0) - (before[c] || 0);\n    if (change > 0) added += change;\n    else lost -= change;\n  }\n  return { added, lost, net: added - lost };\n}',
  hint: 'Go through the customers of both months. A missing customer counts as 0, so new and lost customers are the same sum.',
  tests: [
    ['A new customer should count as added.', 'mrrChange({},{sam:12}).added === 12'],
    ['A customer who left should count as lost.', 'mrrChange({sam:12},{}).lost === 12'],
    ['An upgrade should add only the difference.', 'mrrChange({sam:12},{sam:20}).added === 8'],
    ['Everything together should add up.', '(()=>{const r=mrrChange({a:10,b:20,c:5},{a:15,c:5,d:12});return r.added===17&&r.lost===20&&r.net===-3})()']] }],
quiz: [
['What is the main legal difference with a limited company?', ['It is separate from you as a person', 'It never has to pay any tax', 'It needs at least two owners', 'It cannot have any customers abroad'], 'That separation limits your personal risk, though directors still have duties.'],
['In the UK, when must you register as a sole trader?', ['Over £1,000 self-employed income in a tax year', 'Over £90,000 self-employed income in a tax year', 'Only when it becomes your full-time job', 'Only after you have made a yearly profit'], '£1,000 is counted before expenses. £90,000 is the VAT threshold. Check GOV.UK for current figures.'],
['Which is a vanity metric?', ['Total sign-ups ever', 'Monthly churn', 'Paying customers this month', 'Share of users who finish set-up'], 'It can only rise, so it hides problems.'],
['What should you agree before client work starts?', ['What is included, and what is not', 'Which code editor you will use', 'How many commits you will make', 'The names of your other clients'], 'Unclear scope is the usual cause of unpaid extra work.'],
['How do you choose the next feature?', ['By value to paying users against effort', 'By which one is the most fun to build', 'By what a competitor announced last', 'By the most recent email you received'], 'Weigh how many it helps, and how much, against the time it takes.']],
project: { t: 'Run it for 90 days', d: 'The final project. Operate your product as a real business for three months.',
  todo: ['Decide on your legal structure and register if you need to', 'Open a separate account and record every transaction', 'Publish a privacy notice and terms', 'Send a real invoice or take a real payment', 'Review your four numbers every Monday', 'Talk to two users every week', 'Write a 90-day review: what worked, what didn\'t, what next'],
  stretch: 'Publish the review. It is excellent marketing, and a story no other candidate has.' },
res: [
['GOV.UK: Set up as a sole trader', 'https://www.gov.uk/set-up-sole-trader', 'Reference', 'Official steps, thresholds and deadlines.'],
['GOV.UK: Set up a limited company', 'https://www.gov.uk/limited-company-formation', 'Reference', 'The other main option.'],
['GOV.UK: When to register for VAT', 'https://www.gov.uk/vat-registration/when-to-register', 'Reference', 'The current threshold and time limits.'],
['ICO: For organisations', 'https://ico.org.uk/for-organisations/', 'Reference', 'Data protection for small businesses, in plain English.']]
});
