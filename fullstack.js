// Curriculum data. Text format: blank line = paragraph, ~code~ = inline code, ~~~ = code block, "- " = list, **bold**.
// Quiz options: the correct answer is always written first; the app shuffles them.
// Tests: js/sql = [label, expression string]; html = [label, function(root, style)].
const STAGES = [];

STAGES.push({
id: 'fs1', track: 'fs', title: 'HTML and how the web works', hours: 25,
sum: 'Understand what happens when someone opens a page, then write pages that everyone can use.',
skills: ['Explain what happens when you visit a URL', 'Structure a page with semantic HTML', 'Build an accessible form', 'Use browser developer tools'],
lessons: [
['What happens when you open a page', String.raw`
You type an address and press Enter. The browser asks a **DNS** server which IP address belongs to that name, opens a connection to that machine, and sends an **HTTP request**. The server sends back a **response**: a status code, some headers, and usually a body.

~~~
GET /recipes HTTP/1.1
Host: example.com

HTTP/1.1 200 OK
Content-Type: text/html
~~~

The browser reads the HTML from top to bottom and requests every stylesheet, script and image it finds. Each one is another request.

- **HTML** says what things are.
- **CSS** says how they look.
- **JavaScript** says how they behave.

A "full stack" developer works on both sides of that exchange: the **client** (the browser) and the **server** plus its database.

**Try it now:** open any site, press F12, choose the Network tab and reload. Every row is one request.`],
['Semantic HTML', String.raw`
An element's name should describe its job. A screen reader can list a page's headings, or jump to its navigation, only if you used the right elements.

~~~
<header>
  <nav><a href="/">Home</a></nav>
</header>
<main>
  <article>
    <h1>Sourdough for beginners</h1>
    <p>You need three ingredients.</p>
  </article>
</main>
<footer>Contact us</footer>
~~~

Rules that cover most cases:

- One ~h1~ for the page. Don't skip levels on the way down.
- A link (~a~) goes somewhere. A ~button~ does something.
- Every meaningful image needs ~alt~ text. A decorative one gets an empty ~alt=""~.
- Use ~div~ and ~span~ only when no other element fits.

Semantic pages are also easier to style, easier for search engines to read, and easier for your teammates to follow.`],
['Forms people can finish', String.raw`
Forms are where a website earns money: sign-ups, searches, orders. Each field needs a **label tied to it** by matching ~for~ and ~id~.

~~~
<form action="/signup" method="post">
  <label for="email">Email address</label>
  <input id="email" name="email" type="email" required>
  <button type="submit">Create account</button>
</form>
~~~

- ~name~ is the key the server receives. No ~name~, no data sent.
- ~type="email"~ gives phone users the right keyboard and free validation.
- ~required~ stops an empty submit in the browser.

Browser checks are a courtesy to the user, not security. Anyone can send a request without your form, so the server must check everything again. You will do that in stage 6.

A placeholder is not a label: it disappears as soon as someone types.`]],
challenges: [
{ t: 'Build a profile card', k: 'html', d: String.raw`
Build a small profile card using semantic elements.

- Wrap everything in an ~article~.
- Put a name in an ~h2~.
- Add a paragraph about the person.
- Add a link to ~https://github.com~ with readable text.`,
  seed: '<!-- Write your card below -->\n<article>\n  \n</article>',
  sol: '<article>\n  <h2>Ada Lovelace</h2>\n  <p>Wrote the first published algorithm for a machine.</p>\n  <a href="https://github.com">See my code on GitHub</a>\n</article>',
  hint: 'The link needs both an href attribute and text between its opening and closing tags.',
  tests: [
    ['There should be one ~article~ element.', r => r.querySelectorAll('article').length === 1],
    ['The article should contain an ~h2~ with text.', r => !!r.querySelector('article h2')?.textContent.trim()],
    ['The article should contain a ~p~ with text.', r => !!r.querySelector('article p')?.textContent.trim()],
    ['There should be a link to ~https://github.com~ with text.', r => { const a = r.querySelector('article a'); return !!a && /^https:\/\/github\.com/.test(a.getAttribute('href') || '') && !!a.textContent.trim(); }]] },
{ t: 'Label a sign-up form', k: 'html', d: String.raw`
This form works, but a screen reader user can't tell what the fields are for. Fix it.

- Give each input a ~label~ connected with ~for~ and ~id~.
- Make the email input ~type="email"~.
- Make both inputs ~required~.
- Give both inputs a ~name~.`,
  seed: '<form>\n  <input placeholder="Name">\n  <input placeholder="Email">\n  <button type="submit">Join</button>\n</form>',
  sol: '<form>\n  <label for="name">Name</label>\n  <input id="name" name="name" required>\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email" required>\n  <button type="submit">Join</button>\n</form>',
  hint: 'If a label has for="email", the matching input needs id="email".',
  tests: [
    ['There should still be two inputs.', r => r.querySelectorAll('form input').length === 2],
    ['Every input should have a matching ~label~ with text.', r => { const i = [...r.querySelectorAll('input')]; return i.length > 0 && i.every(x => x.id && [...r.querySelectorAll('label')].some(l => l.htmlFor === x.id && l.textContent.trim())); }],
    ['One input should have ~type="email"~.', r => !!r.querySelector('input[type=email]')],
    ['Both inputs should be ~required~.', r => r.querySelectorAll('input[required]').length === 2],
    ['Both inputs should have a ~name~.', r => [...r.querySelectorAll('input')].filter(x => x.getAttribute('name')).length === 2]] }],
quiz: [
['What does DNS do?', ['Turns a domain name into an IP address', 'Encrypts traffic between two machines', 'Stores copies of a website\'s images', 'Checks HTML for mistakes'], 'DNS is the internet\'s address book. Encryption is the job of TLS, the S in HTTPS.'],
['Which element should open a pop-up menu on the same page?', ['button', 'a', 'div', 'span'], 'A button performs an action. It also works with the keyboard without any extra code.'],
['An image is purely decorative. What should its alt be?', ['Empty: alt=""', 'Left out completely', 'The word "image"', 'The name of the file'], 'An empty alt tells screen readers to skip it. If alt is missing, some read out the file name.'],
['A form field has no name attribute. What happens on submit?', ['Its value is not sent', 'The browser shows an error', 'It is sent under its id', 'The whole form is blocked'], 'Only fields that have a name are included in the submitted data.'],
['Which status code means a request succeeded?', ['200', '301', '404', '500'], '2xx is success, 3xx is a redirect, 4xx is a client error and 5xx is a server error.']],
project: { t: 'Personal profile site', d: 'A three-page site about you: home, projects and contact. No CSS yet; get the structure right first.',
  todo: ['Create index.html, projects.html and contact.html', 'Link the pages with the same nav on each', 'Use header, main and footer on every page', 'Add a labelled contact form', 'Check every page at validator.w3.org and fix the errors', 'Navigate the whole site using only your keyboard'],
  stretch: 'Turn on your computer\'s screen reader and listen to your own site.' },
res: [
['freeCodeCamp: Web Design with HTML, CSS, and JavaScript', 'https://www.freecodecamp.org/learn/html-css-javascript/', 'Course', 'Hundreds of guided steps. The best companion to stages 1 to 3.'],
['MDN: Learn web development', 'https://developer.mozilla.org/en-US/docs/Learn_web_development', 'Reference', 'The reference that working developers check every day.'],
['W3C markup validator', 'https://validator.w3.org/', 'Tool', 'Paste your HTML and get a list of mistakes.']]
});

STAGES.push({
id: 'fs2', track: 'fs', title: 'CSS and responsive design', hours: 35,
sum: 'Lay out pages that look right on a phone, a laptop and everything between.',
skills: ['Explain the box model and specificity', 'Lay out pages with flexbox and grid', 'Build mobile-first responsive pages', 'Use CSS variables for a consistent design'],
lessons: [
['Selectors, the cascade and the box', String.raw`
A CSS rule picks elements and sets properties. When two rules disagree, the more **specific** selector wins. If they are equally specific, the later one wins.

~~~
p { color: gray; }         /* element: weakest */
.note { color: navy; }     /* class: beats element */
#intro { color: black; }   /* id: beats class */
~~~

Style with classes. Ids are so strong that you end up fighting them.

Every element is a box: **content**, then **padding**, then **border**, then **margin**. By default ~width~ covers only the content, so padding makes the box bigger than you asked for. Almost every project starts by changing that:

~~~
*, *::before, *::after { box-sizing: border-box; }
~~~

When something looks wrong, inspect it. The developer tools show the box, and which rules were crossed out by stronger ones.`],
['Flexbox and grid', String.raw`
**Flexbox** arranges items along one line. Use it for navigation bars, button groups, and anything that sits in a row or a column.

~~~
.nav {
  display: flex;
  justify-content: space-between; /* along the line */
  align-items: center;            /* across the line */
  gap: 1rem;
}
~~~

**Grid** arranges items in rows and columns together. Use it for page layouts and card galleries.

~~~
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}
~~~

That grid makes as many columns of at least 240px as will fit, so it adapts to the screen with no media query.

Put spacing between items with ~gap~, not with margins on each item.`],
['Responsive, mobile first', String.raw`
Write the phone layout first, then add to it as the screen grows. The small layout is usually simple, so the extra CSS stays short.

~~~
<meta name="viewport" content="width=device-width, initial-scale=1">
~~~

Without that line, phones pretend to be wide desktop screens and shrink your page.

~~~
.layout { display: grid; gap: 1rem; }

@media (min-width: 48rem) {
  .layout { grid-template-columns: 1fr 3fr; }
}
~~~

- Use ~rem~ for type and spacing so that the page respects the reader's font size.
- Use ~max-width~ rather than a fixed ~width~.
- Images: ~max-width: 100%; height: auto;~

Store repeated values once, as **custom properties**:

~~~
:root { --brand: #1f5eff; }
button { background: var(--brand); }
~~~`]],
challenges: [
{ t: 'Centre a hero with flexbox', k: 'html', d: String.raw`
Make the text sit in the exact middle of the ~.hero~ box.

- Turn ~.hero~ into a flex container.
- Centre its content on both axes.
- Make it at least ~200px~ tall.`,
  seed: '<style>\n  .hero {\n    background: #dbe7ff;\n    color: #14142b;\n    \n  }\n</style>\n<div class="hero">\n  <h1>Fresh bread, daily</h1>\n</div>',
  sol: '<style>\n  .hero {\n    background: #dbe7ff;\n    color: #14142b;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    min-height: 200px;\n  }\n</style>\n<div class="hero">\n  <h1>Fresh bread, daily</h1>\n</div>',
  hint: 'justify-content works along the line and align-items works across it. You need both.',
  tests: [
    ['~.hero~ should have ~display: flex~.', (r, s) => s('.hero').display === 'flex'],
    ['~.hero~ should have ~justify-content: center~.', (r, s) => s('.hero').justifyContent === 'center'],
    ['~.hero~ should have ~align-items: center~.', (r, s) => s('.hero').alignItems === 'center'],
    ['~.hero~ should be at least 200px tall.', r => r.querySelector('.hero').getBoundingClientRect().height >= 199]] },
{ t: 'A responsive card grid', k: 'html', d: String.raw`
Turn the stacked cards into a grid that fits as many columns as the space allows.

- Use ~display: grid~ on ~.cards~.
- Use ~repeat(auto-fit, minmax(100px, 1fr))~ for the columns.
- Leave a ~16px~ gap.`,
  seed: '<style>\n  .card { background: #ffe08a; color: #14142b; padding: 16px; }\n  .cards {\n    \n  }\n</style>\n<div class="cards">\n  <div class="card">Rye</div>\n  <div class="card">Spelt</div>\n  <div class="card">Baguette</div>\n</div>',
  sol: '<style>\n  .card { background: #ffe08a; color: #14142b; padding: 16px; }\n  .cards {\n    display: grid;\n    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));\n    gap: 16px;\n  }\n</style>\n<div class="cards">\n  <div class="card">Rye</div>\n  <div class="card">Spelt</div>\n  <div class="card">Baguette</div>\n</div>',
  hint: 'The property is grid-template-columns.',
  tests: [
    ['~.cards~ should have ~display: grid~.', (r, s) => s('.cards').display === 'grid'],
    ['~.cards~ should have a ~16px~ gap.', (r, s) => s('.cards').columnGap === '16px' && s('.cards').rowGap === '16px'],
    ['The columns should use ~auto-fit~ and ~minmax~.', r => /auto-fit\s*,\s*minmax\(\s*100px\s*,\s*1fr\s*\)/.test([...r.querySelectorAll('style')].map(x => x.textContent).join(''))],
    ['The first two cards should sit side by side.', r => { const c = r.querySelectorAll('.card'); return Math.abs(c[0].getBoundingClientRect().top - c[1].getBoundingClientRect().top) < 2; }]] }],
quiz: [
['Which selector wins: .note or p?', ['.note, a class beats an element', 'p, an element beats a class', 'Whichever is written last', 'Neither, they are merged'], 'Specificity is compared first. Order in the file only breaks ties.'],
['What does box-sizing: border-box change?', ['Width includes padding and border', 'Width includes the outer margin', 'Borders are drawn inside the text', 'Padding is removed from the box'], 'A 200px box stays 200px wide no matter how much padding you add.'],
['You need rows and columns that line up. Which do you reach for?', ['Grid', 'Flexbox', 'Floats', 'Absolute positioning'], 'Grid controls two dimensions together. Flexbox handles one line at a time.'],
['What does "mobile first" mean in CSS?', ['Base styles for small screens, then min-width queries', 'A separate mobile site on its own web address', 'Base styles for desktop, then max-width queries', 'Designing the mobile app before the website'], 'You start with the simple layout and add to it as space grows.'],
['Why use rem for font sizes?', ['It scales with the reader\'s font setting', 'It is always exactly the same as a pixel', 'It makes the page download faster', 'It is the only unit that phones support'], 'People who set a larger default font size get larger text. Pixel sizes ignore that choice.']],
project: { t: 'Product landing page', d: 'A one-page site for a product you would like to build one day. You will reuse it in the business track.',
  todo: ['Sketch the page on paper: hero, features, pricing, sign-up', 'Build the phone layout first', 'Lay out the features with grid', 'Add a tablet and a desktop breakpoint', 'Keep all colours in custom properties', 'Check text contrast is at least 4.5 to 1', 'Test on a real phone'],
  stretch: 'Add a dark theme with prefers-color-scheme.' },
res: [
['web.dev: Learn CSS', 'https://web.dev/learn/css', 'Course', 'Clear chapters on every layout topic.'],
['Flexbox Froggy', 'https://flexboxfroggy.com/', 'Game', 'Learn flexbox by moving frogs. Takes about 30 minutes.'],
['Grid Garden', 'https://cssgridgarden.com/', 'Game', 'The same idea for CSS grid.'],
['MDN: CSS', 'https://developer.mozilla.org/en-US/docs/Web/CSS', 'Reference', 'Look up any property.']]
});

STAGES.push({
id: 'fs3', track: 'fs', title: 'JavaScript', hours: 80,
sum: 'The language that runs in every browser, and on your server later. Take your time here.',
skills: ['Write functions, loops and conditions', 'Transform arrays and objects', 'Respond to events and update the page', 'Load data with fetch and async/await'],
lessons: [
['Values, functions and decisions', String.raw`
Use ~const~ by default and ~let~ when a value has to change. Skip ~var~.

~~~
const price = 4.5;
let quantity = 2;

function total(price, quantity) {
  return price * quantity;
}

if (total(price, quantity) > 5) {
  console.log('Free delivery');
}
~~~

A function takes **parameters** and **returns** a value. A function without ~return~ gives back ~undefined~, which is the most common beginner bug.

- Compare with ~===~, not ~==~. The short one converts types and surprises you.
- These count as false: ~false~, ~0~, ~''~, ~null~, ~undefined~, ~NaN~. Everything else counts as true, even an empty array.

You will see functions written as arrows too:

~~~
const total = (price, quantity) => price * quantity;
~~~`],
['Arrays and objects', String.raw`
An **object** groups named values. An **array** keeps things in order. Most real data is an array of objects.

~~~
const orders = [
  { id: 1, item: 'Rye', price: 4 },
  { id: 2, item: 'Bagel', price: 2 },
];
~~~

Three methods do most of the work:

~~~
orders.map(o => o.item);         // ['Rye', 'Bagel']
orders.filter(o => o.price > 3); // only the rye
orders.reduce((sum, o) => sum + o.price, 0); // 6
~~~

- ~map~ gives a new array of the same length.
- ~filter~ keeps the items that pass a test.
- ~reduce~ boils everything down to one value.

None of them changes the original array. That habit matters a lot when you reach React.

Copy with spread: ~{ ...order, price: 5 }~ makes a new object with one field changed.`],
['The page, events and fetch', String.raw`
JavaScript sees the page as the **DOM**: a tree of elements that you can find, change and listen to.

~~~
const button = document.querySelector('#load');
const list = document.querySelector('#list');

button.addEventListener('click', async () => {
  try {
    const res = await fetch('/api/orders');
    if (!res.ok) throw new Error('Status ' + res.status);
    const orders = await res.json();
    list.textContent = orders.length + ' orders';
  } catch (err) {
    list.textContent = 'Could not load orders. Try again.';
  }
});
~~~

~fetch~ returns a **promise**: a value that will arrive later. ~await~ pauses this function until it does, while the rest of the page keeps working.

~fetch~ does not fail on a 404 or a 500, so check ~res.ok~ yourself.

Set text with ~textContent~. Putting user text into ~innerHTML~ lets an attacker run code on your page.`]],
challenges: [
{ t: 'Basket total', k: 'js', d: String.raw`
Write ~basketTotal(items)~. Each item looks like ~{ price: 4, qty: 2 }~. Return the total cost of the basket.

An empty basket costs ~0~.`,
  seed: 'function basketTotal(items) {\n  // your code\n}',
  sol: 'function basketTotal(items) {\n  return items.reduce((sum, i) => sum + i.price * i.qty, 0);\n}',
  hint: 'Start a total at 0 and add price times qty for each item. A for...of loop or reduce both work.',
  tests: [
    ['~basketTotal([{ price: 4, qty: 2 }])~ should return ~8~.', 'basketTotal([{price:4,qty:2}]) === 8'],
    ['It should add several items together.', 'basketTotal([{price:4,qty:2},{price:1,qty:3}]) === 11'],
    ['An empty basket should return ~0~.', 'basketTotal([]) === 0']] },
{ t: 'Search a list', k: 'js', d: String.raw`
Write ~search(products, term)~. Return the **names** of the products whose name contains the term. Ignore upper and lower case.

~~~
search([{ name: 'Rye' }, { name: 'Bagel' }], 'ry')
// ['Rye']
~~~`,
  seed: 'function search(products, term) {\n  // your code\n}',
  sol: 'function search(products, term) {\n  const t = term.toLowerCase();\n  return products\n    .map(p => p.name)\n    .filter(name => name.toLowerCase().includes(t));\n}',
  hint: 'Lower-case both sides, then use includes(). Combine filter and map.',
  tests: [
    ['~search~ should find ~Rye~ from ~"ry"~.', 'JSON.stringify(search([{name:"Rye"},{name:"Bagel"}],"ry")) === \'["Rye"]\''],
    ['It should ignore case in the search term.', 'JSON.stringify(search([{name:"Rye"},{name:"Bagel"}],"BAG")) === \'["Bagel"]\''],
    ['No match should return an empty array.', 'JSON.stringify(search([{name:"Rye"}],"x")) === "[]"']] },
{ t: 'Wait for data', k: 'js', d: String.raw`
~loadUser(id)~ is a function that returns a promise. Write an **async** function ~greet(loadUser, id)~ that:

- returns ~"Hello, "~ followed by the user's ~name~
- returns ~"User not found"~ if the promise rejects`,
  seed: 'async function greet(loadUser, id) {\n  // your code\n}',
  sol: 'async function greet(loadUser, id) {\n  try {\n    const user = await loadUser(id);\n    return \'Hello, \' + user.name;\n  } catch (err) {\n    return \'User not found\';\n  }\n}',
  hint: 'Put await loadUser(id) inside try, and return the fallback from catch.',
  tests: [
    ['It should greet the user by name.', '(await greet(async () => ({name:"Ada"}), 1)) === "Hello, Ada"'],
    ['It should pass the id to ~loadUser~.', '(await greet(async id => ({name:"User"+id}), 7)) === "Hello, User7"'],
    ['It should handle a rejected promise.', '(await greet(async () => { throw new Error("404") }, 1)) === "User not found"']] }],
quiz: [
['What does a function return if it has no return statement?', ['undefined', 'null', '0', 'An empty string'], 'If your result is undefined, look for a missing return first.'],
['Which method returns a new array of the same length?', ['map', 'filter', 'reduce', 'find'], 'map transforms every item. filter may drop some, and reduce and find give one result.'],
['fetch() gets a 404 response. What happens?', ['It resolves, with res.ok set to false', 'It rejects, so your catch block runs', 'It tries again until it succeeds', 'It returns null in place of a response'], 'fetch only rejects on network failure. Always check res.ok.'],
['Why avoid putting user text into innerHTML?', ['It can run an attacker\'s script', 'It is much slower than textContent', 'It only works in older browsers', 'It removes the page\'s event listeners'], 'That attack is called cross-site scripting, or XSS. textContent treats everything as plain text.'],
['What is [] in an if condition?', ['Truthy', 'Falsy', 'An error', 'undefined'], 'Empty arrays and objects are truthy. Check list.length instead.']],
project: { t: 'Budget tracker', d: 'Add income and spending, see a running balance, and keep it all after a refresh.',
  todo: ['Form to add an amount, a label and a category', 'Show the list and the running balance', 'Delete an entry', 'Filter by category', 'Save to localStorage and load it on start', 'Show a helpful message when the list is empty', 'Reject invalid amounts with a clear message'],
  stretch: 'Fetch live exchange rates from a public API and show the balance in another currency.' },
res: [
['The Modern JavaScript Tutorial', 'https://javascript.info/', 'Book', 'The best free explanation of the whole language.'],
['MDN: JavaScript', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', 'Reference', 'Every method, with examples you can run.'],
['The Odin Project', 'https://www.theodinproject.com/paths', 'Course', 'Project-heavy. Follow the Full Stack JavaScript path alongside this app.'],
['freeCodeCamp daily challenge archive and projects', 'https://www.freecodecamp.org/learn/coding-interview-prep/', 'Practice', 'More small problems once these feel easy.']]
});

STAGES.push({
id: 'fs4', track: 'fs', title: 'Git, the terminal and TypeScript', hours: 25,
sum: 'The everyday tools that turn code on your laptop into work others can trust.',
skills: ['Move around and run programs in a terminal', 'Commit, branch, merge and open pull requests', 'Manage packages with npm', 'Add types with TypeScript'],
lessons: [
['Terminal and npm', String.raw`
The terminal runs programs by name. You need surprisingly few commands:

~~~
pwd            where am I?
ls             what is here?
cd projects    go into a folder
cd ..          go up one
mkdir shop     make a folder
~~~

**npm** comes with Node.js and installs code that others have written.

~~~
npm create vite@latest my-app
cd my-app
npm install
npm run dev
~~~

- ~package.json~ lists what your project needs, and its scripts.
- ~package-lock.json~ pins exact versions. Commit it.
- ~node_modules~ holds the downloads. Never commit it.

Every package you add is someone else's code running in your product. Check when it was last updated and how many people use it before you install.`],
['Git and GitHub', String.raw`
Git records snapshots, called **commits**, so you can go back, compare, and work in parallel.

~~~
git switch -c add-search     start a branch
git add .                    choose what to record
git commit -m "Add search"   record it
git push -u origin add-search
~~~

Then open a **pull request** on GitHub: a page where the change is reviewed before it joins ~main~.

- Commit small, working steps. Say what the commit does: "Fix total when basket is empty".
- Create ~.gitignore~ before your first commit, with ~node_modules~ and ~.env~ in it.
- Never commit a password or key. It stays in history even after you delete the file. If it happens, **replace the key** straight away.

Work this way even alone. An employer who opens your GitHub sees how you work, not only what you made.`],
['Why TypeScript', String.raw`
TypeScript is JavaScript plus **types**. It catches a class of mistakes while you type, before a user can find them.

~~~
type Product = {
  name: string;
  price: number;
  stock?: number;          // optional
};

function label(p: Product): string {
  return p.name + ' £' + p.price.toFixed(2);
}

label({ name: 'Rye' });    // error: price is missing
~~~

You don't need to annotate everything. Type function parameters and the shape of your data; TypeScript works out most of the rest.

- A **union** lists the allowed values: ~type Status = 'draft' | 'paid'~
- Avoid ~any~. It switches checking off.

Types vanish when the code runs, so data arriving from users or APIs still needs checking.`]],
challenges: [
{ t: 'Read a commit message', k: 'js', d: String.raw`
Many teams use **Conventional Commits**, such as ~feat: add search~ or ~fix: handle empty basket~.

Write ~parseCommit(msg)~ that returns ~{ type, text }~, or ~null~ if the message has no type before a colon.`,
  seed: 'function parseCommit(msg) {\n  // your code\n}',
  sol: 'function parseCommit(msg) {\n  const i = msg.indexOf(\': \');\n  if (i < 1) return null;\n  return { type: msg.slice(0, i), text: msg.slice(i + 2) };\n}',
  hint: 'indexOf(": ") finds where the split is, or gives -1. slice() cuts the two halves.',
  tests: [
    ['~feat: add search~ should have type ~feat~.', 'parseCommit("feat: add search").type === "feat"'],
    ['Its text should be ~add search~.', 'parseCommit("feat: add search").text === "add search"'],
    ['A message with no type should return ~null~.', 'parseCommit("stuff") === null'],
    ['A second colon should stay in the text.', 'parseCommit("fix: ratio 2: 1").text === "ratio 2: 1"']] },
{ t: 'Bump a version', k: 'js', d: String.raw`
npm versions follow **semver**: ~major.minor.patch~. A breaking change bumps major, a new feature bumps minor, and a fix bumps patch. The numbers to the right of the bumped one go back to 0.

Write ~bump(version, kind)~.

~~~
bump('1.4.2', 'minor')  // '1.5.0'
~~~`,
  seed: 'function bump(version, kind) {\n  // your code\n}',
  sol: 'function bump(version, kind) {\n  const [major, minor, patch] = version.split(\'.\').map(Number);\n  if (kind === \'major\') return [major + 1, 0, 0].join(\'.\');\n  if (kind === \'minor\') return [major, minor + 1, 0].join(\'.\');\n  return [major, minor, patch + 1].join(\'.\');\n}',
  hint: 'split(".") gives strings. Turn them into numbers before adding 1, or you get "21".',
  tests: [
    ['A patch bump of ~1.4.2~ should be ~1.4.3~.', 'bump("1.4.2","patch") === "1.4.3"'],
    ['A minor bump should be ~1.5.0~.', 'bump("1.4.2","minor") === "1.5.0"'],
    ['A major bump should be ~2.0.0~.', 'bump("1.4.2","major") === "2.0.0"'],
    ['It should cope with ~1.9.9~.', 'bump("1.9.9","minor") === "1.10.0"']] }],
quiz: [
['You committed an API key and pushed it. What comes first?', ['Replace the key with a new one', 'Delete the file and commit again', 'Make the repository private', 'Add the file to .gitignore'], 'Assume it has been copied. The old key stays in history, so only replacing it makes you safe.'],
['Which of these belongs in Git?', ['package-lock.json', 'node_modules', '.env', 'The build output'], 'The lock file makes everyone install the same versions. The others are generated or secret.'],
['What is a pull request for?', ['Reviewing a change before it is merged', 'Downloading the newest code to a laptop', 'Asking GitHub for a new repository', 'Undoing the last commit on main'], 'It shows the difference, runs the checks, and gives people a place to comment.'],
['Version 2.3.1 becomes 3.0.0. What does that tell you?', ['There is a breaking change', 'There is one small bug fix', 'There are new optional features', 'The package was abandoned'], 'A major bump warns that your code may need changes.'],
['When does TypeScript check your types?', ['Before the code runs', 'While users click the page', 'Each time the server restarts', 'Only when a test fails'], 'Types are removed when the code is built, so runtime data still needs validating.']],
project: { t: 'Your first real repository', d: 'Move the budget tracker to a professional setup and rewrite it in TypeScript.',
  todo: ['Create a Vite project with the TypeScript template', 'Move the budget tracker code in', 'Define a type for an entry', 'Make at least ten small commits', 'Do one feature on a branch and merge it by pull request', 'Write a README: what it does, a screenshot, how to run it', 'Publish it free with GitHub Pages'],
  stretch: 'Turn on strict mode in tsconfig.json and fix every error.' },
res: [
['Pro Git', 'https://git-scm.com/book/en/v2', 'Book', 'Free. Chapters 1 to 3 cover daily work.'],
['Learn Git Branching', 'https://learngitbranching.js.org/', 'Game', 'See branches move as you type commands.'],
['TypeScript handbook', 'https://www.typescriptlang.org/docs/handbook/intro.html', 'Reference', 'The official guide.'],
['The Missing Semester of Your CS Education', 'https://missing.csail.mit.edu/', 'Course', 'MIT lectures on the shell, editors and Git.']]
});

STAGES.push({
id: 'fs5', track: 'fs', title: 'React', hours: 60,
sum: 'Build interfaces from components that redraw themselves when data changes.',
skills: ['Split a screen into components', 'Manage state and lift it when needed', 'Load data and show loading and error states', 'Add routes and controlled forms'],
lessons: [
['Components and props', String.raw`
A React component is a function that returns what should be on screen.

~~~
function Product({ name, price }) {
  return (
    <li>
      {name}: £{price.toFixed(2)}
    </li>
  );
}

function ProductList({ products }) {
  return (
    <ul>
      {products.map(p =>
        <Product key={p.id} name={p.name} price={p.price} />)}
    </ul>
  );
}
~~~

- **Props** flow down, from parent to child. A child never changes its props.
- Lists need a stable ~key~, usually the record's id. Using the array index causes bugs when the order changes.
- The HTML-like syntax is JSX. Curly braces drop you back into JavaScript.

Look at any screen and draw boxes around its parts. Those boxes are your components.`],
['State', String.raw`
**State** is data that changes over time. When you set it, React calls your component again and updates the page.

~~~
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Clicked {count} times
    </button>
  );
}
~~~

**Never change state directly.** React notices a change because it gets a *new* object or array:

~~~
todos.push(todo);              // wrong: same array
setTodos([...todos, todo]);    // right: new array
~~~

- If two components need the same state, move it to their closest shared parent.
- If you can calculate a value from existing state, calculate it. Don't store it twice.`],
['Effects and loading data', String.raw`
An **effect** syncs your component with something outside React, such as a timer or a server.

~~~
useEffect(() => {
  let ignore = false;
  fetch('/api/products?q=' + encodeURIComponent(query))
    .then(r => r.json())
    .then(data => { if (!ignore) setProducts(data); });
  return () => { ignore = true; };
}, [query]);
~~~

The array at the end lists what the effect depends on. The function you return cleans up, so a slow old response can't overwrite a newer one.

Every screen that loads data has four states: **loading**, **error**, **empty** and **ready**. Design all four.

In real apps you will usually let a library or framework do this: TanStack Query, or Next.js, which can load data on the server. Learn the plain version first, so you know what they do for you.`]],
challenges: [
{ t: 'Toggle a to-do without mutating', k: 'js', d: String.raw`
Write ~toggle(todos, id)~ as you would for a React state update. Return a **new array** in which the matching to-do has its ~done~ value flipped.

The original array and its objects must not change.`,
  seed: 'function toggle(todos, id) {\n  // your code\n}',
  sol: 'function toggle(todos, id) {\n  return todos.map(t => t.id === id ? { ...t, done: !t.done } : t);\n}',
  hint: 'map over the list. For the match, return { ...todo, done: !todo.done }. For the rest, return the same object.',
  tests: [
    ['The matching to-do should flip.', 'toggle([{id:1,done:false}],1)[0].done === true'],
    ['Other to-dos should be the very same objects.', '(()=>{const a=[{id:1,done:false},{id:2,done:false}];return toggle(a,1)[1]===a[1]})()'],
    ['A new array should be returned.', '(()=>{const a=[{id:1,done:false}];return Array.isArray(toggle(a,1)) && toggle(a,1)!==a})()'],
    ['The original should not change.', '(()=>{const a=[{id:1,done:false}];toggle(a,1);return a[0].done===false})()']] },
{ t: 'A basket reducer', k: 'js', d: String.raw`
~useReducer~ keeps complicated state in one function. Write ~reducer(basket, action)~, where the basket is an object of product id to quantity.

- ~{ type: 'add', id }~ adds one of that product
- ~{ type: 'remove', id }~ removes one, and deletes the key when it reaches 0
- anything else returns the basket unchanged

Never mutate the basket.`,
  seed: 'function reducer(basket, action) {\n  switch (action.type) {\n    // your code\n    default:\n      return basket;\n  }\n}',
  sol: 'function reducer(basket, action) {\n  switch (action.type) {\n    case \'add\':\n      return { ...basket, [action.id]: (basket[action.id] || 0) + 1 };\n    case \'remove\': {\n      const next = { ...basket };\n      next[action.id] = (next[action.id] || 0) - 1;\n      if (next[action.id] <= 0) delete next[action.id];\n      return next;\n    }\n    default:\n      return basket;\n  }\n}',
  hint: 'Copy first with { ...basket }, then change the copy. Square brackets set a key held in a variable.',
  tests: [
    ['Adding to an empty basket should give 1.', 'reducer({},{type:"add",id:"rye"}).rye === 1'],
    ['Adding again should give 2.', 'reducer({rye:1},{type:"add",id:"rye"}).rye === 2'],
    ['Removing the last one should delete the key.', '!("rye" in reducer({rye:1,bun:1},{type:"remove",id:"rye"}))'],
    ['Removing one of three should leave 2.', 'reducer({rye:3},{type:"remove",id:"rye"}).rye === 2'],
    ['The original should not change.', '(()=>{const b={rye:1};reducer(b,{type:"add",id:"rye"});reducer(b,{type:"remove",id:"rye"});return b.rye===1})()'],
    ['An unknown action should return the same basket.', '(()=>{const b={rye:1};return reducer(b,{type:"??"})===b})()']] }],
quiz: [
['todos.push(x); setTodos(todos) does not update the screen. Why?', ['It is the same array, so React sees no change', 'push is an asynchronous method in React', 'setTodos needs to be called twice in a row', 'Arrays cannot be stored in React state'], 'React compares references. Pass a new array: setTodos([...todos, x]).'],
['What makes a good list key?', ['The record\'s own id', 'The array index', 'A random number', 'The item\'s label'], 'It must be stable and unique. A random key makes React rebuild the item every time.'],
['Two sibling components need the same value. Where does it live?', ['In their closest shared parent', 'In both, kept in sync by effects', 'In whichever one renders first', 'In a global variable on window'], 'This is called lifting state up. There is then one source of truth.'],
['You have items in state and need their total. What do you do?', ['Calculate it while rendering', 'Store it in a second useState', 'Update it from a useEffect', 'Save it to localStorage'], 'Stored copies fall out of step. Derive what you can.'],
['What is the function returned from useEffect for?', ['Cleaning up before the next run', 'Returning data to the component', 'Handling errors from the effect', 'Running the effect a second time'], 'It cancels timers, subscriptions and stale requests.']],
project: { t: 'Recipe finder', d: 'Search a public recipe API, open a recipe, and keep favourites.',
  todo: ['Draw the component tree before you code', 'Search with a controlled input', 'Show loading, error, empty and ready states', 'Give each recipe its own route with React Router', 'Save favourites and show them on their own page', 'Make it work on a phone and by keyboard', 'Deploy it'],
  stretch: 'Rebuild one page in Next.js and compare what the browser receives.' },
res: [
['React: Learn', 'https://react.dev/learn', 'Course', 'The official tutorial. Read all of it, including "You might not need an effect".'],
['Full Stack Open', 'https://fullstackopen.com/en/', 'Course', 'University of Helsinki. Parts 1 and 2 go with this stage.'],
['freeCodeCamp: Front-End Development Libraries', 'https://www.freecodecamp.org/learn/front-end-development-libraries-v9/', 'Course', 'Guided React practice.'],
['Vite guide', 'https://vite.dev/guide/', 'Reference', 'The tool that runs your project.']]
});

STAGES.push({
id: 'fs6', track: 'fs', title: 'Node.js and APIs', hours: 50,
sum: 'Write the server: receive requests, check them, and send the right answer.',
skills: ['Build a REST API with Express', 'Validate input and return the right status codes', 'Structure routes, middleware and services', 'Keep configuration and secrets out of code'],
lessons: [
['Your first server', String.raw`
Node.js runs JavaScript outside the browser. **Express** is a small library for handling requests.

~~~
import express from 'express';

const app = express();
app.use(express.json());

const products = [{ id: 1, name: 'Rye' }];

app.get('/products', (req, res) => {
  res.json(products);
});

app.get('/products/:id', (req, res) => {
  const p = products.find(p => p.id === Number(req.params.id));
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json(p);
});

app.listen(3000);
~~~

- ~req.params~ comes from the path, ~req.query~ from after the ~?~, and ~req.body~ from the JSON that was sent.
- Values from the URL are always strings. Convert them.
- ~return~ after an error response, or the code below it runs too.`],
['REST and status codes', String.raw`
REST is a naming habit: **nouns** in the path, the **verb** in the method.

~~~
GET    /products       list
POST   /products       create
GET    /products/7     read one
PATCH  /products/7     change part of it
DELETE /products/7     remove
~~~

Status codes tell the client what to do next:

- **200** fine, **201** created, **204** fine with nothing to send
- **400** your request is malformed
- **401** I don't know who you are
- **403** I know who you are, and you may not
- **404** no such thing
- **409** it clashes with something that exists
- **500** my fault

Never send a 200 with an error message inside. The client's code will believe the 200.`],
['Validation, middleware and secrets', String.raw`
**Never trust the request.** Check every field for presence, type and range before you use it.

**Middleware** is a function that runs before your route. It suits jobs that many routes share: logging, signing in, checking.

~~~
function requireUser(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: 'Sign in first' });
  }
  next();
}

app.post('/orders', requireUser, createOrder);
~~~

Settings that differ between your laptop and the live server go in **environment variables**:

~~~
const key = process.env.STRIPE_SECRET_KEY;
if (!key) throw new Error('STRIPE_SECRET_KEY is not set');
~~~

Fail at start-up, with a clear message, when one is missing. Anything you put in front-end code is public, so secret keys live only on the server.`]],
challenges: [
{ t: 'Validate a new product', k: 'js', d: String.raw`
Write ~validate(body)~. Return an **array of error messages**; an empty array means the data is fine.

- ~name~ must be a non-empty string (spaces only doesn't count): ~"name is required"~
- ~price~ must be a number above 0: ~"price must be above 0"~`,
  seed: 'function validate(body) {\n  const errors = [];\n  // your code\n  return errors;\n}',
  sol: 'function validate(body) {\n  const errors = [];\n  if (typeof body.name !== \'string\' || !body.name.trim()) {\n    errors.push(\'name is required\');\n  }\n  if (typeof body.price !== \'number\' || !(body.price > 0)) {\n    errors.push(\'price must be above 0\');\n  }\n  return errors;\n}',
  hint: 'Check typeof first. Calling trim() on something that isn\'t a string throws an error.',
  tests: [
    ['Valid data should give an empty array.', 'validate({name:"Rye",price:4}).length === 0'],
    ['An empty body should give both errors.', 'JSON.stringify(validate({})) === \'["name is required","price must be above 0"]\''],
    ['A name of spaces should be rejected.', 'validate({name:"   ",price:4})[0] === "name is required"'],
    ['A price sent as text should be rejected.', 'validate({name:"Rye",price:"4"})[0] === "price must be above 0"'],
    ['A price of ~NaN~ should be rejected.', 'validate({name:"Rye",price:NaN}).length === 1']] },
{ t: 'Build a tiny router', k: 'js', d: String.raw`
See how Express matches routes. Write ~match(pattern, path)~. Return an object of the parameters, or ~null~ if the path doesn't match.

~~~
match('/users/:id', '/users/42')   // { id: '42' }
match('/users/:id', '/orders/42')  // null
~~~`,
  seed: 'function match(pattern, path) {\n  // your code\n}',
  sol: 'function match(pattern, path) {\n  const a = pattern.split(\'/\');\n  const b = path.split(\'/\');\n  if (a.length !== b.length) return null;\n  const params = {};\n  for (let i = 0; i < a.length; i++) {\n    if (a[i].startsWith(\':\')) params[a[i].slice(1)] = b[i];\n    else if (a[i] !== b[i]) return null;\n  }\n  return params;\n}',
  hint: 'Split both on "/". Different lengths can\'t match. Then compare piece by piece.',
  tests: [
    ['It should read one parameter.', 'match("/users/:id","/users/42").id === "42"'],
    ['It should read two parameters.', 'JSON.stringify(match("/u/:a/p/:b","/u/1/p/2")) === \'{"a":"1","b":"2"}\''],
    ['A different path should give ~null~.', 'match("/users/:id","/orders/42") === null'],
    ['A longer path should give ~null~.', 'match("/users/:id","/users/42/edit") === null'],
    ['A path with no parameters should give an empty object.', 'JSON.stringify(match("/users","/users")) === "{}"']] }],
quiz: [
['A signed-in user tries to delete someone else\'s post. Which status?', ['403', '401', '400', '500'], '403 means "I know who you are, and no". 401 means "I don\'t know who you are".'],
['Which request creates a product in a REST API?', ['POST /products', 'GET /products/create', 'POST /createProduct', 'PATCH /products/new'], 'The method is the verb, so the path needs only the noun.'],
['Your React app checks the form. Must the server check too?', ['Yes, requests can skip your form', 'No, the data is already clean', 'Only when a payment is involved', 'Only for users on old browsers'], 'Anyone can call your API directly. The server check is the one that protects you.'],
['Where does a secret payment key belong?', ['In an environment variable on the server', 'In a front-end config file, minified', 'In the README so the team can find it', 'In localStorage on the user\'s device'], 'Everything sent to the browser can be read by its user.'],
['What does calling next() do in middleware?', ['Passes control to the next handler', 'Sends the response to the client', 'Restarts the request from the top', 'Skips every remaining handler'], 'If you neither call next() nor send a response, the request hangs.']],
project: { t: 'Bookings API', d: 'The back end for a small business that takes appointments. Data stays in memory until the next stage.',
  todo: ['Create, list, read, change and cancel a booking', 'Validate every field on the server', 'Refuse a double booking with a 409', 'Return one consistent shape for errors', 'Add a middleware that logs method, path and time taken', 'Read the port from an environment variable', 'Document each endpoint in the README with an example'],
  stretch: 'Add filtering and pages: /bookings?date=2027-01-10&page=2' },
res: [
['Node.js: Learn', 'https://nodejs.org/en/learn', 'Course', 'Official introduction.'],
['Express documentation', 'https://expressjs.com/', 'Reference', 'Routing and middleware guides.'],
['freeCodeCamp: Back-End Development and APIs', 'https://www.freecodecamp.org/learn/back-end-development-and-apis-v9/', 'Course', 'Guided practice with projects.'],
['MDN: HTTP', 'https://developer.mozilla.org/en-US/docs/Web/HTTP', 'Reference', 'Every method, header and status code.']]
});

STAGES.push({
id: 'fs7', track: 'fs', title: 'Databases and SQL', hours: 40,
sum: 'Store data so that it survives, stays correct, and comes back quickly.',
skills: ['Design tables with keys and relationships', 'Query with filters, joins and grouping', 'Prevent SQL injection', 'Use indexes, transactions and migrations'],
lessons: [
['Tables and keys', String.raw`
A relational database stores rows in tables. Each table describes one kind of thing.

~~~
CREATE TABLE customers (
  id    SERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE
);

CREATE TABLE orders (
  id          SERIAL PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  total_pence INTEGER NOT NULL CHECK (total_pence >= 0)
);
~~~

- The **primary key** identifies a row.
- A **foreign key** points to a row in another table. The database refuses an order for a customer who doesn't exist.
- Store each fact once. If an email is copied into every order, one day the copies will disagree.
- Store money as whole pence. Decimals in most languages can't hold 0.1 exactly.

Learn **PostgreSQL**. It is free, widely used, and what you learn carries over to other databases.`],
['Asking questions with SQL', String.raw`
You describe the result you want. The database decides how to get it.

~~~
SELECT name, price
FROM products
WHERE price > 3
ORDER BY price DESC
LIMIT 10;
~~~

**JOIN** follows a foreign key to combine tables:

~~~
SELECT customers.email, orders.total_pence
FROM orders
JOIN customers ON customers.id = orders.customer_id;
~~~

**GROUP BY** gives one row for each group:

~~~
SELECT customer_id, COUNT(*) AS orders, SUM(total_pence)
FROM orders
GROUP BY customer_id;
~~~

A plain ~JOIN~ drops customers with no orders. ~LEFT JOIN~ keeps them, with empty values.`],
['Safe, fast and changeable', String.raw`
**Never build SQL by gluing in user input.** It lets an attacker rewrite your query. Send the values separately:

~~~
// dangerous
db.query("SELECT * FROM users WHERE email = '" + email + "'");

// safe
db.query('SELECT * FROM users WHERE email = $1', [email]);
~~~

An **index** is like the index of a book: it finds rows without reading the whole table. Add one to columns that you filter or join on often. Each index makes writing a little slower.

A **transaction** makes several changes succeed or fail together. Use one when money leaves one place and arrives in another.

A **migration** is a file that changes the database's structure. Keep them in Git so every copy of the app has the same tables.

An **ORM** such as Prisma or Drizzle writes SQL for you. Learn SQL first; you will need it when a page is slow.`]],
challenges: [
{ t: 'Your first query', k: 'sql', d: String.raw`
The ~products~ table has the columns ~id~, ~name~, ~category~ and ~price~.

Select the ~name~ and ~price~ of products that cost more than ~3~, with the most expensive first.

(This practice engine understands ~SELECT~, ~WHERE~, ~GROUP BY~, ~ORDER BY~ and ~LIMIT~ on one table.)`,
  seed: 'SELECT *\nFROM products;',
  sol: 'SELECT name, price\nFROM products\nWHERE price > 3\nORDER BY price DESC;',
  hint: 'The order of the clauses is fixed: SELECT, FROM, WHERE, ORDER BY.',
  tests: [
    ['The result should have only ~name~ and ~price~.', 'rows.length > 0 && Object.keys(rows[0]).join() === "name,price"'],
    ['Every price should be above 3.', 'rows.length > 0 && rows.every(r => r.price > 3)'],
    ['There should be 4 rows.', 'rows.length === 4'],
    ['The most expensive should be first.', 'rows.length > 1 && rows.every((r,i) => !i || rows[i-1].price >= r.price)']] },
{ t: 'Count by category', k: 'sql', d: String.raw`
The shop owner asks: "How many products do we have in each category?"

Return the ~category~ and the count, naming the count ~total~, with the biggest category first.`,
  seed: 'SELECT category\nFROM products;',
  sol: 'SELECT category, COUNT(*) AS total\nFROM products\nGROUP BY category\nORDER BY total DESC;',
  hint: 'COUNT(*) AS total names the column. GROUP BY goes before ORDER BY.',
  tests: [
    ['There should be one row for each of the 3 categories.', 'rows.length === 3 && new Set(rows.map(r=>r.category)).size === 3'],
    ['Each row should have a ~total~.', 'rows.every(r => typeof r.total === "number")'],
    ['~bread~ should come first with ~4~.', 'rows[0].category === "bread" && rows[0].total === 4']] },
{ t: 'Join by hand', k: 'js', d: String.raw`
To understand a ~JOIN~, write one. ~join(orders, customers)~ should return one ~{ email, total }~ for each order, by matching ~order.customerId~ to ~customer.id~.

Leave out orders whose customer doesn't exist, as an inner join does.`,
  seed: 'function join(orders, customers) {\n  // your code\n}',
  sol: 'function join(orders, customers) {\n  const byId = new Map(customers.map(c => [c.id, c]));\n  return orders\n    .filter(o => byId.has(o.customerId))\n    .map(o => ({ email: byId.get(o.customerId).email, total: o.total }));\n}',
  hint: 'Put customers in a Map keyed by id first. That is what a database index does for you.',
  tests: [
    ['It should pair an order with its customer.', 'JSON.stringify(join([{customerId:1,total:9}],[{id:1,email:"a@x.com"}])) === \'[{"email":"a@x.com","total":9}]\''],
    ['Two orders by one customer should give two rows.', 'join([{customerId:1,total:9},{customerId:1,total:5}],[{id:1,email:"a"}]).length === 2'],
    ['An order without a customer should be left out.', 'join([{customerId:3,total:9}],[{id:1,email:"a"}]).length === 0']] }],
quiz: [
['How do you stop SQL injection?', ['Send values as query parameters', 'Check the input length in React', 'Hide the SQL error messages', 'Use only POST requests'], 'With parameters, user input can never become part of the command.'],
['You want every customer, including those with no orders. Which join?', ['LEFT JOIN', 'JOIN', 'GROUP BY', 'UNION'], 'A plain JOIN keeps only rows that match on both sides.'],
['Why store £4.50 as 450?', ['Decimals can carry rounding errors', 'Whole numbers sort alphabetically', 'Databases cannot store decimals', 'It hides prices from customers'], 'In JavaScript, 0.1 + 0.2 is 0.30000000000000004. Whole pence avoid that.'],
['What does an index cost you?', ['Slightly slower writes and more storage', 'Slower reads on the indexed column', 'It locks the table for all readers', 'It removes the primary key'], 'Each insert has to update the index too. Index what you search by, not everything.'],
['Money moves between two accounts in two updates. What do you need?', ['A transaction', 'An index', 'A LEFT JOIN', 'A second database'], 'Either both updates happen or neither does.']],
project: { t: 'Bookings with a real database', d: 'Connect the bookings API to PostgreSQL.',
  todo: ['Draw the tables and their relationships', 'Write migrations that create them', 'Replace the in-memory data with parameterised queries', 'Use a constraint so that double bookings are impossible', 'Add an endpoint for bookings per week using GROUP BY', 'Write a script that fills in sample data', 'Add an index and compare with EXPLAIN ANALYZE'],
  stretch: 'Set up an automatic backup, then practise restoring from it.' },
res: [
['SQLBolt', 'https://sqlbolt.com/', 'Practice', 'Short interactive lessons. Finish all of them.'],
['PostgreSQL tutorial', 'https://www.postgresql.org/docs/current/tutorial.html', 'Reference', 'From the official manual.'],
['freeCodeCamp: Relational Databases', 'https://www.freecodecamp.org/learn/relational-databases-v9/', 'Course', 'Also teaches Bash and Git along the way.'],
['Use The Index, Luke', 'https://use-the-index-luke.com/', 'Book', 'Why queries are slow, and how to fix them.']]
});

STAGES.push({
id: 'fs8', track: 'fs', title: 'Accounts, security and going live', hours: 45,
sum: 'Add sign-in, close the common holes, and put your app where people can use it.',
skills: ['Add sign-in with sessions', 'Defend against the OWASP Top 10 basics', 'Deploy an app with a database', 'Monitor errors and back up data'],
lessons: [
['Signing people in', String.raw`
Two different questions: **authentication** asks who you are, and **authorisation** asks what you may do.

Passwords are never stored. You store a slow, salted **hash** made for the job, such as Argon2 or bcrypt, and compare hashes at sign-in.

After sign-in, the server makes a random session id and sends it in a cookie:

~~~
Set-Cookie: session=9f2c...; HttpOnly; Secure; SameSite=Lax
~~~

- ~HttpOnly~: JavaScript can't read it, so injected scripts can't steal it.
- ~Secure~: sent only over HTTPS.
- ~SameSite~: not sent with most requests that start on other sites.

For a real product, use an established library or service in place of your own. Build it once by hand while learning, so you understand what it does.

Say "Email or password is wrong". Don't reveal which one.`],
['The mistakes attackers look for', String.raw`
OWASP keeps a list of the most common web security risks. **Broken access control** is at the top: the app checks that you are signed in, but not that the thing is *yours*.

~~~
// anyone signed in can read any invoice
const inv = await getInvoice(req.params.id);

// check who owns it
if (inv.userId !== req.user.id) {
  return res.status(404).json({ error: 'Not found' });
}
~~~

Your checklist before launch:

- Every query limited to the current user
- Parameterised SQL
- User text escaped on output (React does this unless you override it)
- Rate limits on sign-in and password reset
- HTTPS everywhere
- Packages updated: run ~npm audit~
- No secrets in the repository or front end`],
['Deploying', String.raw`
Deploying means running your app on a computer that is always on.

- **Static front end:** GitHub Pages, Netlify, Cloudflare Pages, Vercel
- **Server and database:** Render, Railway, Fly.io, or a cloud such as AWS

Plans and prices change, so check them before you commit.

A **container** packs your app with everything it needs, so it runs the same everywhere:

~~~
FROM node:lts-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["node", "server.js"]
~~~

Once it is live, you need to know when it breaks: a health check that something pings, a log you can search, and error alerts.

Back up the database automatically. **A backup you have never restored is only a hope.**`]],
challenges: [
{ t: 'Who may edit?', k: 'js', d: String.raw`
Write ~canEdit(user, doc)~ for a document app. Return ~true~ or ~false~.

- Nobody signed in (~user~ is ~null~): no
- An ~admin~ role: yes
- The owner (~doc.ownerId~ equals ~user.id~): yes
- Someone whose id is in ~doc.editors~: yes
- Everyone else: no. ~doc.editors~ may be missing.`,
  seed: 'function canEdit(user, doc) {\n  // your code\n}',
  sol: 'function canEdit(user, doc) {\n  if (!user) return false;\n  if (user.role === \'admin\') return true;\n  if (doc.ownerId === user.id) return true;\n  return (doc.editors || []).includes(user.id);\n}',
  hint: 'Deal with null first. End with a value that is false by default: deny unless a rule allows.',
  tests: [
    ['A signed-out visitor should get ~false~.', 'canEdit(null,{ownerId:1}) === false'],
    ['The owner should get ~true~.', 'canEdit({id:1},{ownerId:1}) === true'],
    ['An admin should get ~true~.', 'canEdit({id:9,role:"admin"},{ownerId:1}) === true'],
    ['An invited editor should get ~true~.', 'canEdit({id:2},{ownerId:1,editors:[2]}) === true'],
    ['A stranger should get ~false~, even with no ~editors~.', 'canEdit({id:3},{ownerId:1}) === false']] },
{ t: 'Rate limiter', k: 'js', d: String.raw`
Slow down password guessing. Write ~createLimiter(max, windowMs)~. It returns a function ~allow(key, now)~ that gives ~true~ for at most ~max~ calls per key within the last ~windowMs~ milliseconds, and ~false~ after that.

Refused attempts don't count.`,
  seed: 'function createLimiter(max, windowMs) {\n  // your code\n  return function allow(key, now) {\n    \n  };\n}',
  sol: 'function createLimiter(max, windowMs) {\n  const hits = new Map();\n  return function allow(key, now) {\n    const recent = (hits.get(key) || []).filter(t => now - t < windowMs);\n    const ok = recent.length < max;\n    if (ok) recent.push(now);\n    hits.set(key, recent);\n    return ok;\n  };\n}',
  hint: 'Keep a Map of key to timestamps. On each call, drop the old ones, then count what is left.',
  tests: [
    ['The first ~max~ calls should be allowed.', '(()=>{const a=createLimiter(2,1000);return a("x",0)===true&&a("x",1)===true})()'],
    ['The next call should be refused.', '(()=>{const a=createLimiter(2,1000);a("x",0);a("x",1);return a("x",2)===false})()'],
    ['Each key should have its own count.', '(()=>{const a=createLimiter(1,1000);a("x",0);return a("y",0)===true})()'],
    ['Calls should be allowed again after the window.', '(()=>{const a=createLimiter(1,1000);a("x",0);return a("x",1000)===true})()']] }],
quiz: [
['How should passwords be stored?', ['As a slow, salted hash', 'Encrypted with a secret key', 'As a fast SHA-256 hash', 'In plain text, in a private table'], 'Slow hashes such as Argon2 make guessing expensive. Encrypted data can be decrypted if the key leaks.'],
['Changing /invoices/12 to /invoices/13 shows someone else\'s invoice. What failed?', ['Access control', 'Authentication', 'Encryption', 'Validation'], 'The user is signed in, but nobody checked that the invoice belongs to them.'],
['What does HttpOnly do for a cookie?', ['Stops JavaScript from reading it', 'Sends it only over plain HTTP', 'Encrypts the value it contains', 'Deletes it when the tab closes'], 'An injected script then can\'t steal the session.'],
['What proves that your backups work?', ['Restoring one', 'A green tick in the dashboard', 'The size of the backup file', 'Running them twice a day'], 'Practise the restore before you need it.'],
['What is a container good for?', ['Running the same way on every machine', 'Making JavaScript run much faster', 'Storing your database permanently', 'Hiding source code from users'], 'It bundles the app with its runtime and dependencies.']],
project: { t: 'Full stack capstone', d: 'A complete product that solves a problem for a real person you know. This is your portfolio centrepiece, and the product you will price and market in the business track.',
  todo: ['Pick a problem and write it in one sentence', 'List the smallest set of features that solves it', 'React front end, Node API, PostgreSQL', 'Sign-up, sign-in and sign-out', 'Every record private to its owner', 'Deploy it on its own address', 'Add error alerts and a daily backup', 'Watch three people use it, then fix what confused them'],
  stretch: 'Take a test payment with Stripe in test mode.' },
res: [
['OWASP Top 10', 'https://owasp.org/www-project-top-ten/', 'Reference', 'The security risks to know by name.'],
['OWASP Cheat Sheet Series', 'https://cheatsheetseries.owasp.org/', 'Reference', 'What to do about each one.'],
['Docker: Get started', 'https://docs.docker.com/get-started/', 'Course', 'Official hands-on introduction.'],
['The Twelve-Factor App', 'https://12factor.net/', 'Book', 'How to build apps that deploy cleanly.']]
});
