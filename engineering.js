// Software engineering track. Same format as fullstack.js.
STAGES.push({
id: 'se1', track: 'se', title: 'Data structures and Big O', hours: 50,
sum: 'Choose the right container for your data, and predict how code behaves as data grows.',
skills: ['Estimate time and memory with Big O', 'Choose between arrays, maps, sets, stacks and queues', 'Work with linked lists, trees and graphs', 'Spot a slow loop inside a loop'],
lessons: [
['Big O: how work grows', String.raw`
Big O describes how the work grows when the input grows. It ignores exact timings.

- **O(1)**: the same work at any size. Reading ~list[5]~.
- **O(log n)**: doubling the data adds one step. Binary search.
- **O(n)**: twice the data, twice the work. One loop.
- **O(n log n)**: good sorting.
- **O(n²)**: twice the data, four times the work. A loop inside a loop.

~~~
// O(n²): for each item, look through all of them
list.some((a, i) => list.indexOf(a) !== i);

// O(n): remember what you have seen
new Set(list).size !== list.length;
~~~

With 1,000 items the first does up to a million steps, and the second about a thousand. With 20 items nobody will notice, so write the clear version until the size matters.`],
['The everyday structures', String.raw`
- **Array**: ordered. Fast to read by position, slow to insert at the front.
- **Map**: finds a value by key, in O(1) on average. Your most useful tool.
- **Set**: answers "have I seen this?" in O(1) on average.
- **Stack**: last in, first out. Undo, nested brackets, function calls.
- **Queue**: first in, first out. Jobs waiting their turn.

~~~
const stack = [];
stack.push('a');
stack.push('b');
stack.pop();       // 'b'

const seen = new Map();
seen.set('rye', 3);
seen.get('rye');   // 3
~~~

When a solution feels slow, ask: **"What am I looking up again and again?"** Put that in a Map. It fixes a surprising number of problems, in interviews and at work.`],
['Trees and graphs', String.raw`
A **tree** has one root, and every other node has one parent. You know several already: folders, the DOM, comment threads.

~~~
function countNodes(node) {
  if (!node) return 0;
  return 1 + node.children
    .map(countNodes)
    .reduce((a, b) => a + b, 0);
}
~~~

That is **recursion**: a function that calls itself on a smaller piece. It needs a **base case** that stops it.

A **graph** is any set of things with connections: roads, friends, pages and links. Two ways to explore one:

- **Depth first**: follow one path to its end, then back up. Uses a stack or recursion.
- **Breadth first**: visit all the neighbours, then their neighbours. Uses a queue, and finds the shortest path when every step costs the same.

Graphs can loop back on themselves, so keep a Set of visited nodes.`]],
challenges: [
{ t: 'Two numbers that add up', k: 'js', d: String.raw`
A classic interview question. Write ~twoSum(nums, target)~ that returns the **indexes** of the two numbers that add up to the target, smaller index first, or ~null~.

The last test uses 60,000 numbers, so a loop inside a loop may be too slow.`,
  seed: 'function twoSum(nums, target) {\n  // your code\n}',
  sol: 'function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return null;\n}',
  hint: 'For each number, you know exactly which partner it needs. Keep a Map of numbers you have passed, with their indexes.',
  tests: [
    ['~twoSum([2, 7, 11], 9)~ should return ~[0, 1]~.', 'twoSum([2,7,11],9).join() === "0,1"'],
    ['~twoSum([3, 3], 6)~ should return ~[0, 1]~.', 'twoSum([3,3],6).join() === "0,1"'],
    ['It should not use the same number twice.', 'twoSum([3,4],6) === null'],
    ['It should be quick with 60,000 numbers.', '(()=>{const n=Array.from({length:60000},(_,i)=>i*2);const t=Date.now();return twoSum(n,1)===null && Date.now()-t<400})()']] },
{ t: 'Balanced brackets', k: 'js', d: String.raw`
Code editors do this all day. Write ~balanced(text)~ that returns ~true~ if every ~(~, ~[~ and ~{~ is closed by the right bracket in the right order.

Ignore all other characters.`,
  seed: 'function balanced(text) {\n  // your code\n}',
  sol: 'function balanced(text) {\n  const pairs = { \')\': \'(\', \']\': \'[\', \'}\': \'{\' };\n  const stack = [];\n  for (const c of text) {\n    if (\'([{\'.includes(c)) stack.push(c);\n    else if (pairs[c] && stack.pop() !== pairs[c]) return false;\n  }\n  return stack.length === 0;\n}',
  hint: 'Push each opening bracket on a stack. A closing bracket must match whatever you pop.',
  tests: [
    ['~balanced("f(a[1])")~ should return ~true~.', 'balanced("f(a[1])") === true'],
    ['~balanced("(]")~ should return ~false~.', 'balanced("(]") === false'],
    ['~balanced("([)]")~ should return ~false~.', 'balanced("([)]") === false'],
    ['An unclosed ~(~ should return ~false~.', 'balanced("((1)") === false'],
    ['An extra ~)~ should return ~false~.', 'balanced("1)") === false']] }],
quiz: [
['A loop over n items contains another loop over n items. What is it?', ['O(n²)', 'O(2n)', 'O(n log n)', 'O(log n)'], 'n times n. Doubling the input makes it four times the work.'],
['You keep checking whether an id has been seen. What do you use?', ['A Set', 'An array with includes', 'A stack', 'A sorted string'], 'has() on a Set takes about the same time at any size. includes() reads the array each time.'],
['Which structure suits an undo button?', ['Stack', 'Queue', 'Set', 'Graph'], 'You undo the most recent action first: last in, first out.'],
['What must every recursive function have?', ['A base case', 'A loop', 'A global variable', 'Two parameters'], 'Without one it calls itself until the call stack overflows.'],
['Each step costs the same and you want the shortest route. Which search?', ['Breadth first', 'Depth first', 'Binary search', 'Linear search'], 'It explores in rings outwards, so it first reaches the target by a shortest path.']],
project: { t: 'Build your own data structures', d: 'Write a small tested library: LinkedList, Queue, BinarySearchTree and Graph.',
  todo: ['Write each as a TypeScript class', 'Note the Big O of each method in a comment', 'Test empty, one-item and many-item cases', 'Make a queue whose dequeue is O(1)', 'Add breadth-first search to the graph', 'Time your queue against array.shift() with 100,000 items', 'Explain the results in the README'],
  stretch: 'Draw each structure on a web page and animate an insert.' },
res: [
['CS50x: Introduction to Computer Science', 'https://cs50.harvard.edu/x/', 'Course', 'Harvard, free. If you take one outside course in this track, take this one.'],
['NeetCode roadmap', 'https://neetcode.io/roadmap', 'Practice', 'Interview problems in a sensible order.'],
['VisuAlgo', 'https://visualgo.net/en', 'Tool', 'Watch data structures move.'],
['freeCodeCamp: Data Structures and Algorithms with Python', 'https://www.freecodecamp.org/learn/algorithms-and-data-structures/', 'Course', 'Good for picking up a second language too.']]
});

STAGES.push({
id: 'se2', track: 'se', title: 'Algorithms and problem solving', hours: 50,
sum: 'A handful of patterns that solve most problems, and a calm way to attack new ones.',
skills: ['Break a new problem into steps', 'Use binary search and two pointers', 'Recognise sliding window and recursion problems', 'Explain your thinking out loud'],
lessons: [
['A method for new problems', String.raw`
Beginners start typing. Engineers start asking.

- **Restate it** in your own words. What goes in, and what comes out?
- **Work an example** by hand. Then an awkward one: empty, one item, duplicates, negative numbers.
- **Say the simple solution**, even if it is slow, and give its Big O.
- **Find the waste.** What is repeated? What do you know that you aren't using, such as the data being sorted?
- **Write it** in small pieces.
- **Walk through it** line by line with your example.

If you are stuck for 25 minutes, look at the first idea of a solution, close it, and write it yourself. Come back in three days and do it again from memory. That second attempt is where the learning is.

One problem a day beats ten on a Sunday.`],
['Binary search', String.raw`
If data is **sorted**, look in the middle and throw away the half that can't contain the answer.

~~~
function find(sorted, target) {
  let low = 0;
  let high = sorted.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}
~~~

A million items take about 20 steps.

The idea goes well beyond lists. ~git bisect~ uses it to find the commit that broke something: test the middle commit, drop half the history, repeat.

The usual bugs are ~<~ in place of ~<=~, and forgetting the ~+ 1~, which makes it loop forever.`],
['Two pointers and sliding window', String.raw`
Both patterns replace a loop inside a loop with one careful pass.

**Two pointers:** start at both ends and move inwards.

~~~
function isPalindrome(s) {
  let i = 0, j = s.length - 1;
  while (i < j) {
    if (s[i++] !== s[j--]) return false;
  }
  return true;
}
~~~

**Sliding window:** keep a running result for a stretch of data. When the window moves, add what enters and subtract what leaves.

~~~
let sum = first k values added up;
for each next value:
  sum = sum + entering - leaving;
~~~

Hints in the question: "sorted" suggests binary search or two pointers. "Consecutive", "substring" and "in a row" suggest a window. "All combinations" suggests recursion. "Have we seen" suggests a Map.`]],
challenges: [
{ t: 'First bad version', k: 'js', d: String.raw`
Versions 1 to ~n~ exist. At some point one broke, and every later version is broken too. ~isBad(v)~ tells you about one version.

Write ~firstBad(n, isBad)~ that finds the first broken version **using as few checks as possible**.`,
  seed: 'function firstBad(n, isBad) {\n  // your code\n}',
  sol: 'function firstBad(n, isBad) {\n  let low = 1;\n  let high = n;\n  while (low < high) {\n    const mid = Math.floor((low + high) / 2);\n    if (isBad(mid)) high = mid;\n    else low = mid + 1;\n  }\n  return low;\n}',
  hint: 'If the middle version is bad, the answer is that one or earlier. If it is good, the answer is later.',
  tests: [
    ['It should find version 4 of 10.', 'firstBad(10, v => v >= 4) === 4'],
    ['It should work when version 1 is bad.', 'firstBad(5, v => v >= 1) === 1'],
    ['It should work when only the last is bad.', 'firstBad(5, v => v >= 5) === 5'],
    ['A million versions should take at most 21 checks.', '(()=>{let c=0;const r=firstBad(1e6,v=>{c++;return v>=777777});return r===777777&&c<=21})()']] },
{ t: 'Best run of days', k: 'js', d: String.raw`
Given daily sales, find the best total for any ~k~ days in a row. Write ~bestRun(sales, k)~.

~~~
bestRun([1, 5, 2, 8], 2)  // 10, from 2 + 8
~~~

You can assume there are at least ~k~ days. Slide the window; don't add everything up again each time.`,
  seed: 'function bestRun(sales, k) {\n  // your code\n}',
  sol: 'function bestRun(sales, k) {\n  let sum = 0;\n  for (let i = 0; i < k; i++) sum += sales[i];\n  let best = sum;\n  for (let i = k; i < sales.length; i++) {\n    sum += sales[i] - sales[i - k];\n    best = Math.max(best, sum);\n  }\n  return best;\n}',
  hint: 'The value leaving the window is sales[i - k]. Start best at the first window, not at 0.',
  tests: [
    ['~bestRun([1, 5, 2, 8], 2)~ should return ~10~.', 'bestRun([1,5,2,8],2) === 10'],
    ['A window as long as the list should add everything.', 'bestRun([1,2,3],3) === 6'],
    ['It should cope with refunds (negative days).', 'bestRun([-5,-2,-9],1) === -2'],
    ['It should be quick with a large window.', '(()=>{const a=Array(100000).fill(1);const t=Date.now();return bestRun(a,50000)===50000 && Date.now()-t<400})()']] }],
quiz: [
['What does binary search require?', ['Sorted data', 'Unique data', 'Numeric data', 'An even number of items'], 'It discards half by knowing which side the target must be on.'],
['About how many steps does binary search need for a million items?', ['20', '1,000', '500,000', '1,000,000'], 'Each step halves the data, and 2 to the power 20 is just over a million.'],
['"Longest substring with no repeated letters" hints at which pattern?', ['Sliding window', 'Binary search', 'Sorting', 'Breadth-first search'], 'A substring is a run of neighbours. Grow the window, and shrink it on a repeat.'],
['In an interview, you see a slow solution first. What is best?', ['Say it, give its Big O, then improve it', 'Stay silent until you find the fast one', 'Write it up without mentioning it is slow', 'Ask to be given a different question'], 'Interviewers assess how you think. A working solution is also a safe base.'],
['You looked up the answer. What makes it stick?', ['Rewriting it from memory days later', 'Copying it into your notes neatly', 'Reading it slowly several times', 'Watching a video of the solution'], 'Recalling something strengthens memory far more than re-reading it.']],
project: { t: 'Route finder', d: 'A grid where you draw walls and watch algorithms look for a path.',
  todo: ['Draw a clickable grid', 'Set a start, an end and walls', 'Animate breadth-first search', 'Highlight the shortest path', 'Add Dijkstra with cells that cost more to cross', 'Compare how many cells each one visits', 'Say clearly when there is no route'],
  stretch: 'Add A* and explain in the README why it visits fewer cells.' },
res: [
['LeetCode', 'https://leetcode.com/problemset/', 'Practice', 'Filter by Easy. One a day.'],
['Tech Interview Handbook', 'https://www.techinterviewhandbook.org/', 'Book', 'Free guide to patterns and study plans.'],
['Khan Academy: Algorithms', 'https://www.khanacademy.org/computing/computer-science/algorithms', 'Course', 'Gentle introduction with visuals.']]
});

STAGES.push({
id: 'se3', track: 'se', title: 'Clean code and software design', hours: 35,
sum: 'Write code that the next person can change without fear. The next person is usually you.',
skills: ['Name things well and keep functions small', 'Separate logic from input and output', 'Use composition and simple patterns', 'Refactor in safe steps'],
lessons: [
['Readable beats clever', String.raw`
Code is read far more often than it is written.

~~~
// before
function p(d, t) {
  if (t == 1) { return d * 0.9; } else { return d; }
}

// after
const MEMBER_DISCOUNT = 0.1;

function priceFor(price, isMember) {
  if (!isMember) return price;
  return price * (1 - MEMBER_DISCOUNT);
}
~~~

- Names say what something is: ~unpaidOrders~, not ~data2~.
- A function does one thing. If you need "and" to describe it, split it.
- Deal with special cases early and return. Avoid deep nesting.
- Comments explain **why**. The code already says what.
- Duplicating something twice is fine. On the third time, extract it. The wrong shared function is harder to fix than a copy.`],
['Keep the core pure', String.raw`
A **pure function** depends only on its inputs and changes nothing else. It is easy to test and hard to break.

~~~
// tangled: maths, database and email together
async function checkout(id) {
  const items = await db.items(id);
  let total = 0;
  for (const i of items) total += i.price * i.qty;
  await mailer.send('Total: ' + total);
}

// separated
const totalOf = items =>
  items.reduce((s, i) => s + i.price * i.qty, 0);

async function checkout(id, { db, mailer }) {
  const total = totalOf(await db.items(id));
  await mailer.send('Total: ' + total);
}
~~~

Now the maths needs no database to test. And ~checkout~ is *given* its database and mailer, so a test can pass in fakes. That is **dependency injection**, and it is only that: passing in what you need.`],
['Design principles without the jargon', String.raw`
You will hear **SOLID** in interviews. In plain words:

- **S**ingle responsibility: one reason to change.
- **O**pen/closed: add behaviour without editing code that works.
- **L**iskov substitution: a replacement must keep the original's promises.
- **I**nterface segregation: don't make people depend on what they don't use.
- **D**ependency inversion: depend on a shape, not on a particular tool.

The third one in practice is a map in place of a growing ~if~:

~~~
const shipping = {
  standard: kg => 3 + kg,
  express: kg => 8 + kg * 2,
};
const cost = shipping[method](kg);
~~~

Prefer **composition** (combining small pieces) to deep inheritance.

**Refactoring** means changing the structure without changing the behaviour. Do it in tiny steps, with tests passing after each one, and never in the same commit as a new feature.`]],
challenges: [
{ t: 'Flatten the nesting', k: 'js', d: String.raw`
This works, but nobody wants to change it. Refactor it so that it behaves the same with **no** ~else~ and with early returns.

The tests check the behaviour, and that ~else~ is gone.`,
  seed: 'function shippingCost(order) {\n  let cost;\n  if (order.items > 0) {\n    if (order.total >= 50) {\n      cost = 0;\n    } else {\n      if (order.express) {\n        cost = 9;\n      } else {\n        cost = 4;\n      }\n    }\n  } else {\n    cost = 0;\n  }\n  return cost;\n}',
  sol: 'function shippingCost(order) {\n  if (order.items <= 0) return 0;\n  if (order.total >= 50) return 0;\n  if (order.express) return 9;\n  return 4;\n}',
  hint: 'Turn each special case into one line that returns, and leave the ordinary case for last.',
  tests: [
    ['No items should cost ~0~.', 'shippingCost({items:0,total:10,express:true}) === 0'],
    ['A total of 50 should ship free.', 'shippingCost({items:1,total:50,express:true}) === 0'],
    ['Express should cost ~9~.', 'shippingCost({items:1,total:10,express:true}) === 9'],
    ['Standard should cost ~4~.', 'shippingCost({items:1,total:10}) === 4'],
    ['The function should not contain ~else~.', '!/\\belse\\b/.test(shippingCost.toString())']] },
{ t: 'Compose small functions', k: 'js', d: String.raw`
Write ~pipe(...fns)~. It returns a function that passes a value through each function from left to right.

~~~
const slug = pipe(
  s => s.trim(),
  s => s.toLowerCase(),
  s => s.replaceAll(' ', '-'),
);
slug(' My First Post ')  // 'my-first-post'
~~~`,
  seed: 'function pipe(...fns) {\n  // your code\n}',
  sol: 'function pipe(...fns) {\n  return value => fns.reduce((v, fn) => fn(v), value);\n}',
  hint: 'Return a function. Inside, reduce over fns, starting from the value.',
  tests: [
    ['It should return a function.', 'typeof pipe(x=>x) === "function"'],
    ['It should apply functions left to right.', 'pipe(x=>x+1, x=>x*2)(3) === 8'],
    ['The slug example should work.', 'pipe(s=>s.trim(),s=>s.toLowerCase(),s=>s.replaceAll(" ","-"))(" My First Post ") === "my-first-post"'],
    ['With no functions it should return the value unchanged.', 'pipe()(5) === 5']] }],
quiz: [
['What should a comment explain?', ['Why the code is this way', 'What each line does', 'Who wrote the function', 'How the language works'], 'The code shows what happens. Only a person can record the reason.'],
['Why are pure functions easy to test?', ['Same input always gives same output', 'They run faster than other functions', 'They never need any parameters', 'They cannot contain mistakes'], 'No database, clock or network has to be set up first.'],
['Refactoring changes which of these?', ['Structure, but not behaviour', 'Behaviour, but not structure', 'Both, in a single commit', 'Neither, only the formatting'], 'If the behaviour changes, it is a feature or a fix, and it belongs in another commit.'],
['Passing the database into a function is called what?', ['Dependency injection', 'Inheritance', 'Recursion', 'Memoisation'], 'The function receives what it needs, so a test can hand it a fake.'],
['When is it worth extracting shared code?', ['When the third copy appears', 'As soon as two lines look alike', 'Never, copies are always safer', 'Only when a manager asks for it'], 'Wait until you can see what is truly the same. The wrong abstraction costs more than a copy.']],
project: { t: 'Refactor your capstone', d: 'Take the messiest part of your full stack app and make it something you would show in an interview.',
  todo: ['Find the three hardest files to read', 'Write tests that pin down today\'s behaviour', 'Move business rules into pure functions', 'Pass the database and mailer in from outside', 'Rename anything that needed a comment to explain it', 'Keep each step in its own small commit', 'Write a before-and-after page in the README'],
  stretch: 'Ask another developer for a review, and act on what they say.' },
res: [
['Refactoring Guru', 'https://refactoring.guru/', 'Reference', 'Patterns and code smells, with pictures.'],
['Patterns.dev', 'https://www.patterns.dev/', 'Book', 'Design patterns for JavaScript and React. Free.'],
['Google: Code review practices', 'https://google.github.io/eng-practices/', 'Reference', 'What reviewers look for, and how to write a good change.']]
});

STAGES.push({
id: 'se4', track: 'se', title: 'Testing, CI and working in a team', hours: 35,
sum: 'Prove that your code works, let machines check it, and collaborate like a professional.',
skills: ['Write unit, integration and end-to-end tests', 'Run checks on every pull request', 'Review code kindly and usefully', 'Debug with a method'],
lessons: [
['What to test', String.raw`
A test runs your code and checks the result.

~~~
import { expect, test } from 'vitest';
import { totalOf } from './basket.js';

test('adds up price times quantity', () => {
  const items = [{ price: 4, qty: 2 }];
  expect(totalOf(items)).toBe(8);
});
~~~

- **Unit tests** check one function. Fast, so have many.
- **Integration tests** check parts together, such as a route and its database. These catch the most real bugs in web apps.
- **End-to-end tests** drive a real browser. Slow, so cover only the journeys that matter: sign up, pay.

Test **behaviour, not internals**. If a refactor breaks a test although nothing changed for users, the test was looking at the wrong thing.

Every time you fix a bug, first write a test that fails because of it.`],
['Continuous integration', String.raw`
**CI** runs your checks on every push, so broken code is stopped before it reaches ~main~.

~~~
name: checks
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: lts/* }
      - run: npm ci
      - run: npm run lint
      - run: npm test
~~~

Save that as ~.github/workflows/checks.yml~ and GitHub does the rest. Newer versions of those actions may exist; check their pages.

**Continuous delivery** goes one step further: when ~main~ passes, it deploys. Small, frequent releases are safer than big ones, because when something breaks there is less to search through.`],
['Working with others', String.raw`
**Debugging is a method, not a mood:**

- Reproduce it reliably.
- Read the whole error, including the first line that mentions your own file.
- Cut the problem in half until you find it.
- Change one thing at a time.
- Fix the cause, and add a test.

**A good pull request** is small, says why, and shows how to check it. Under about 300 lines gets a real review; 2,000 gets "looks good to me".

**A good review** asks questions and explains reasons: "Could this be null when the basket is empty?" Praise what is good. Mark small points as optional.

**A good question** says what you want, what you tried, what happened, and what you expected. Writing it out often solves it.

You will also meet **agile** words: a sprint is a fixed period of work, a stand-up is a short daily update, and a retro is a look back at how the team works.`]],
challenges: [
{ t: 'Fix the bug the test found', k: 'js', d: String.raw`
A user reports that the average rating of a new product shows as ~NaN~. The tests below reproduce it.

Fix ~average(ratings)~ so that an empty list gives ~0~, and results are rounded to **one decimal place**.`,
  seed: 'function average(ratings) {\n  let sum = 0;\n  for (let i = 0; i <= ratings.length; i++) {\n    sum += ratings[i];\n  }\n  return sum / ratings.length;\n}',
  sol: 'function average(ratings) {\n  if (ratings.length === 0) return 0;\n  let sum = 0;\n  for (let i = 0; i < ratings.length; i++) {\n    sum += ratings[i];\n  }\n  return Math.round((sum / ratings.length) * 10) / 10;\n}',
  hint: 'There are two bugs. Look closely at <= in the loop, then at dividing by zero.',
  tests: [
    ['~average([4, 5])~ should return ~4.5~.', 'average([4,5]) === 4.5'],
    ['An empty list should return ~0~.', 'average([]) === 0'],
    ['~average([5, 4, 4])~ should return ~4.3~.', 'average([5,4,4]) === 4.3']] },
{ t: 'Write a tiny test runner', k: 'js', d: String.raw`
Test tools feel like magic until you write one. ~run(tests)~ gets an object of test name to function. A test **fails** if its function throws.

Return ~{ passed, failed }~, where ~passed~ is a count and ~failed~ is an array of the failing names.`,
  seed: 'function run(tests) {\n  // your code\n}',
  sol: 'function run(tests) {\n  let passed = 0;\n  const failed = [];\n  for (const [name, fn] of Object.entries(tests)) {\n    try {\n      fn();\n      passed++;\n    } catch (err) {\n      failed.push(name);\n    }\n  }\n  return { passed, failed };\n}',
  hint: 'Object.entries(tests) gives [name, fn] pairs. Wrap each call in try and catch.',
  tests: [
    ['Two good tests should give ~passed: 2~.', 'run({a(){},b(){}}).passed === 2'],
    ['A throwing test should be listed by name.', 'run({a(){},b(){throw new Error("x")}}).failed.join() === "b"'],
    ['It should carry on after a failure.', 'run({a(){throw 1},b(){}}).passed === 1'],
    ['No tests should give zero and an empty list.', '(()=>{const r=run({});return r.passed===0&&r.failed.length===0})()']] }],
quiz: [
['A bug is reported. What do you write first?', ['A test that fails because of it', 'The fix, then a test if there is time', 'An apology in the pull request', 'A comment that marks the line'], 'The failing test proves you understand the bug, and proves that the fix works.'],
['Which journey most deserves an end-to-end test?', ['Paying for an order', 'Rounding a price', 'The footer links', 'Formatting a date'], 'End-to-end tests are slow, so spend them where a failure costs most.'],
['You refactor and tests fail, but users see no difference. What is likely?', ['Tests check internals, not behaviour', 'The test runner is out of date', 'The refactor was too small', 'Users have not looked closely'], 'Tests tied to internals punish improvements.'],
['Why release small changes often?', ['A failure is easier to trace and undo', 'It uses less memory on the server', 'It means that tests are not needed', 'It makes version numbers go up faster'], 'With one change per release, you know what caused the problem.'],
['Which review comment is most useful?', ['"Could this be null when the basket is empty?"', '"This is wrong."', '"Looks good to me."', '"I would have done it differently."'], 'It is specific, explains the risk, and leaves room for an answer.']],
project: { t: 'Contribute to open source', d: 'Make a real change in a project that other people use.',
  todo: ['Add unit and integration tests to your capstone', 'Add one end-to-end test with Playwright', 'Run everything in GitHub Actions on each pull request', 'Find a project with a "good first issue" label', 'Read its contributing guide', 'Open a small pull request (documentation counts)', 'Respond to the review politely, even if it is declined'],
  stretch: 'Do it three times. Ongoing contributions stand out on a CV.' },
res: [
['Vitest guide', 'https://vitest.dev/guide/', 'Reference', 'The test runner used in these examples.'],
['Playwright documentation', 'https://playwright.dev/docs/intro', 'Reference', 'Tests in a real browser.'],
['GitHub Actions documentation', 'https://docs.github.com/en/actions', 'Reference', 'Automate your checks.'],
['Good First Issue', 'https://goodfirstissue.dev/', 'Tool', 'Projects that welcome beginners.']]
});

STAGES.push({
id: 'se5', track: 'se', title: 'System design and getting hired', hours: 45,
sum: 'Think about whole systems, then show an employer that you can.',
skills: ['Sketch a system and explain the trade-offs', 'Use caching, queues and replicas sensibly', 'Present projects on a CV and GitHub', 'Handle technical and behavioural interviews'],
lessons: [
['From one server to many', String.raw`
Start simple: one server and one database handle more traffic than most products ever see. Add a part only when you can name the problem it solves.

- **Load balancer**: spreads requests over several servers. Those servers must be **stateless**: sessions live in a shared store, not in memory.
- **Cache**: keeps results that are expensive to work out. The hard part is deciding when they are out of date.
- **CDN**: copies of images and scripts close to the user.
- **Read replica**: a copy of the database that answers reads. It may lag a little behind.
- **Queue**: puts slow work, such as sending email, in the background, so that the user doesn't wait.

~~~
browser -> CDN -> load balancer -> app servers
                                     |      |
                                  cache   queue -> workers
                                     |
                                  database -> replica
~~~

When the network can fail, and it can, retries happen. Make important actions **idempotent**: doing them twice has the same result as once.`],
['Answering a design question', String.raw`
"Design a link shortener." There is no single right answer. They are listening to how you decide.

- **Ask about needs.** How many links a day? Do they expire? Is analytics needed?
- **Estimate.** 1 million new links a day is about 12 a second. If each is opened 10 times, that is about 120 reads a second. One database can do this.
- **Sketch the API:** ~POST /links~ and ~GET /:code~.
- **Sketch the data:** ~code~, ~url~, ~created_at~, with ~code~ as the key.
- **Draw the parts** and follow one request through them.
- **Go deep on one thing**, such as how codes stay unique.
- **Name the trade-offs.** "A cache makes reads fast, but a changed link may be stale for a minute."

Say what you would *not* build yet, and why. That shows judgement.`],
['Portfolio, CV and interviews', String.raw`
**Portfolio:** two or three finished, live projects beat twenty tutorials. Each one needs a working link, a README with a screenshot, and a paragraph on one hard decision.

**CV:** one page. Say what you did, how, and what changed:

- Weak: "Worked on website using React."
- Strong: "Built a booking app in React and Node that replaced a paper diary for a local salon."

Only write what is true and what you can talk about for five minutes.

**Behavioural questions:** prepare four stories using **STAR**: situation, task, action, result. Cover a disagreement, a mistake, something you learned quickly, and something you are proud of.

**Applying:** start when you meet about 60% of the requirements; most adverts describe a wish list. Ask people for a short chat about their work. Many jobs are filled through someone who knows you.

If you use AI tools, be ready to explain every line. Interviewers check.`]],
challenges: [
{ t: 'An LRU cache', k: 'js', d: String.raw`
A cache has limited room. **Least recently used** means that when it is full, the item untouched for longest goes.

Write a class ~LRU~ with ~constructor(size)~, ~get(key)~ (returns ~undefined~ if missing) and ~set(key, value)~. Both ~get~ and ~set~ count as use.

A ~Map~ remembers the order in which keys were inserted.`,
  seed: 'class LRU {\n  constructor(size) {\n    this.size = size;\n    this.map = new Map();\n  }\n  get(key) {\n    // your code\n  }\n  set(key, value) {\n    // your code\n  }\n}',
  sol: 'class LRU {\n  constructor(size) {\n    this.size = size;\n    this.map = new Map();\n  }\n  get(key) {\n    if (!this.map.has(key)) return undefined;\n    const value = this.map.get(key);\n    this.map.delete(key);\n    this.map.set(key, value);\n    return value;\n  }\n  set(key, value) {\n    this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size > this.size) {\n      this.map.delete(this.map.keys().next().value);\n    }\n  }\n}',
  hint: 'Deleting a key and setting it again moves it to the end. The oldest key is map.keys().next().value.',
  tests: [
    ['It should return a stored value.', '(()=>{const c=new LRU(2);c.set("a",1);return c.get("a")===1})()'],
    ['A missing key should give ~undefined~.', 'new LRU(2).get("x") === undefined'],
    ['The oldest item should go when it is full.', '(()=>{const c=new LRU(2);c.set("a",1);c.set("b",2);c.set("c",3);return c.get("a")===undefined&&c.get("c")===3})()'],
    ['~get~ should count as use.', '(()=>{const c=new LRU(2);c.set("a",1);c.set("b",2);c.get("a");c.set("c",3);return c.get("a")===1&&c.get("b")===undefined})()'],
    ['Setting an existing key should not push anything out.', '(()=>{const c=new LRU(2);c.set("a",1);c.set("b",2);c.set("a",9);return c.get("b")===2&&c.get("a")===9})()']] },
{ t: 'Retry with back-off', k: 'js', d: String.raw`
Networks fail. Write an async function ~retry(fn, times, wait)~ that calls ~fn()~ and returns its result. If it rejects, call ~await wait(ms)~ and try again, up to ~times~ attempts in all.

Wait ~100~ ms after the first failure and double it each time: 100, 200, 400. If the last attempt fails, throw its error without waiting.`,
  seed: 'async function retry(fn, times, wait) {\n  // your code\n}',
  sol: 'async function retry(fn, times, wait) {\n  let delay = 100;\n  for (let i = 1; ; i++) {\n    try {\n      return await fn();\n    } catch (err) {\n      if (i >= times) throw err;\n      await wait(delay);\n      delay *= 2;\n    }\n  }\n}',
  hint: 'Use "return await fn()" inside try. Without await, the rejection escapes your catch.',
  tests: [
    ['A call that works should run once.', '(async()=>{let n=0;const r=await retry(async()=>{n++;return "ok"},3,async()=>{});return r==="ok"&&n===1})()'],
    ['It should succeed on the third try.', '(async()=>{let n=0;const r=await retry(async()=>{if(++n<3)throw new Error("no");return n},3,async()=>{});return r===3})()'],
    ['The waits should be 100 then 200.', '(async()=>{const w=[];let n=0;await retry(async()=>{if(++n<3)throw 1;return 1},3,async ms=>{w.push(ms)});return w.join()==="100,200"})()'],
    ['It should throw after the last attempt.', '(async()=>{let n=0;try{await retry(async()=>{n++;throw new Error("down")},2,async()=>{})}catch(e){return e.message==="down"&&n===2}return false})()']] }],
quiz: [
['When should you add a cache?', ['When you can name what is slow', 'At the start of every project', 'When you add a second page', 'Whenever you use a database'], 'A cache adds a new problem, stale data, so it has to earn its place.'],
['Sign-up is slow because it sends an email. What helps?', ['Put the email on a queue', 'Add a read replica', 'Use a larger database', 'Add a CDN'], 'The user gets an answer straight away, and a worker sends the email.'],
['A payment request is retried after a timeout. What must be true?', ['Doing it twice charges only once', 'The second request must be faster', 'The user has to enter the card again', 'It goes to a different server'], 'That is idempotency. Payment services support it with an idempotency key.'],
['1 million requests a day is about how many a second?', ['12', '120', '1,200', '12,000'], 'A day has 86,400 seconds. Peaks will be higher than the average.'],
['Which CV line is strongest?', ['Built a booking app that replaced a salon\'s paper diary', 'Passionate developer with many skills', 'Responsible for various front-end tasks', 'Familiar with React, Node, SQL and Docker'], 'It says what you made and what changed for someone.']],
project: { t: 'Link shortener at scale', d: 'Small enough to finish and rich enough for a whole interview.',
  todo: ['Create short links and redirect from them', 'Handle two links that would get the same code', 'Count clicks without slowing the redirect', 'Add a cache and measure before and after', 'Load test it and write down the limit', 'Draw the design and list three trade-offs', 'Update your CV and GitHub profile, and apply to five jobs'],
  stretch: 'Present the design to a friend in 30 minutes and answer their questions.' },
res: [
['System Design Primer', 'https://github.com/donnemartin/system-design-primer', 'Book', 'The standard free introduction.'],
['OSSU Computer Science', 'https://github.com/ossu/computer-science', 'Course', 'A full degree-level curriculum if you want more theory.'],
['roadmap.sh', 'https://roadmap.sh/', 'Reference', 'Visual maps of each role, to check what you have missed.'],
['The Architecture of Open Source Applications', 'https://aosabook.org/en/', 'Book', 'How real systems were designed, by their authors.']]
});
