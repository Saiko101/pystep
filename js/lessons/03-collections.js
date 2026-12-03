section("Collections", [
{
  id: "lists",
  title: "Lists",
  text: `<p>A <b>list</b> holds several values in order. Positions start at 0, and -1 means the last item.</p>
<p>Lists can change: <code>.append()</code> adds to the end, <code>.insert()</code> adds at a position, <code>.remove()</code> deletes a value and <code>.pop()</code> removes and returns an item.</p>`,
  example: `colors = ["red", "green"]
colors.append("blue")
colors.insert(0, "black")
colors.remove("green")
last = colors.pop()
print(colors, last)`,
  starter: `fruits = ["mango", "banana", "papaya"]
`,
  solution: `fruits = ["mango", "banana", "papaya"]
first = fruits[0]
fruits.append("kiwi")
fruits.remove("banana")
count = len(fruits)`,
  tasks: [
    ["Store the first fruit in <code>first</code>", x => x.get("first") === "mango" && has(x.code, /fruits\[\s*0\s*\]/)],
    ["Append <code>\"kiwi\"</code> and remove <code>\"banana\"</code>", x => same(x.get("fruits"), ["mango", "papaya", "kiwi"]) && has(x.code, /\.remove\(/)],
    ["Store the final length in <code>count</code>", x => x.get("count") === 3 && has(x.code, /len\(/)]
  ],
  points: ["<code>value in my_list</code> checks membership."],
  mistakes: ["Writing <code>x = x.append(1)</code>. <code>append</code> returns <code>None</code>."],
  quiz: { q: "What does <code>[1, 2, 3].pop()</code> return?", options: ["1", "3", "[1, 2]"], answer: 1, why: "With no index, pop removes the last item." }
},
{
  id: "sorting",
  title: "Sorting and summarising",
  text: `<p><code>sorted(list)</code> returns a new sorted list. <code>list.sort()</code> sorts the list itself. Both accept <code>reverse=True</code>.</p>
<p><code>min()</code>, <code>max()</code> and <code>sum()</code> summarise numbers.</p>`,
  example: `times = [31, 12, 25]
print(sorted(times))
print(times)
times.sort(reverse=True)
print(times)
print(min(times), max(times), sum(times))`,
  starter: `scores = [67, 91, 45, 83, 74]
`,
  solution: `scores = [67, 91, 45, 83, 74]
ranked = sorted(scores, reverse=True)
top_three = ranked[:3]
spread = max(scores) - min(scores)
average = sum(scores) / len(scores)`,
  tasks: [
    ["Make <code>ranked</code> high to low, leaving <code>scores</code> unchanged", x => same(x.get("ranked"), [91, 83, 74, 67, 45]) && same(x.get("scores"), [67, 91, 45, 83, 74])],
    ["Put the best three in <code>top_three</code>", x => same(x.get("top_three"), [91, 83, 74])],
    ["Store highest minus lowest in <code>spread</code>", x => x.get("spread") === 46],
    ["Store the mean in <code>average</code>", x => x.get("average") === 72]
  ],
  points: ["Use <code>sorted</code> when you still need the original order."],
  mistakes: ["Assigning the result of <code>.sort()</code>, which is <code>None</code>."],
  quiz: { q: "Which one changes the original list?", options: ["sorted(a)", "a.sort()", "Both"], answer: 1, why: "sort works in place." }
},
{
  id: "tuples",
  title: "Tuples and unpacking",
  text: `<p>A <b>tuple</b> is like a list that can't be changed. It's written with round brackets and suits fixed groups such as coordinates.</p>
<p><b>Unpacking</b> assigns each item to its own name. A starred name collects the rest.</p>`,
  example: `point = (3, 7)
x, y = point
print(x, y)

first, *others = [1, 2, 3, 4]
print(first, others)`,
  starter: `book = ("Dune", "Herbert", 1965)
queue = ["Ann", "Bo", "Cy"]
`,
  solution: `book = ("Dune", "Herbert", 1965)
queue = ["Ann", "Bo", "Cy"]
title, author, year = book
head, *waiting = queue
pair = (title, year)`,
  tasks: [
    ["Unpack <code>book</code> into <code>title</code>, <code>author</code> and <code>year</code>", x => x.get("title") === "Dune" && x.get("author") === "Herbert" && x.get("year") === 1965],
    ["Split <code>queue</code> into <code>head</code> and <code>waiting</code> using <code>*</code>", x => x.get("head") === "Ann" && same(x.get("waiting"), ["Bo", "Cy"]) && has(x.code, /\*\s*waiting/)],
    ["Make a tuple <code>pair</code> of title and year", x => same(x.get("pair"), ["Dune", 1965])]
  ],
  points: ["A one-item tuple needs a comma: <code>(5,)</code>."],
  mistakes: ["Trying to assign to <code>point[0]</code>."],
  quiz: { q: "Can you append to a tuple?", options: ["Yes", "No", "Only numbers"], answer: 1, why: "Tuples are immutable." }
},
{
  id: "dicts",
  title: "Dictionaries",
  text: `<p>A <b>dictionary</b> stores values under keys. Read and write with <code>d[key]</code>. <code>.get(key, fallback)</code> avoids an error when a key is missing.</p>
<p><code>.items()</code> loops over pairs, and <code>del d[key]</code> removes one.</p>`,
  example: `ages = {"Ana": 31, "Ben": 25}
ages["Cleo"] = 40
del ages["Ben"]
for name, age in ages.items():
    print(name, age)
print(ages.get("Zed", "unknown"))`,
  starter: `stock = {"pens": 12, "books": 5, "glue": 0}
`,
  solution: `stock = {"pens": 12, "books": 5, "glue": 0}
stock["bags"] = 3
stock["pens"] -= 2
del stock["glue"]
rulers = stock.get("rulers", 0)
units = sum(stock.values())`,
  tasks: [
    ["Add <code>\"bags\"</code> with 3 and reduce <code>\"pens\"</code> to 10", x => (x.get("stock") || {}).bags === 3 && x.get("stock").pens === 10],
    ["Delete <code>\"glue\"</code>", x => same(x.get("stock"), { pens: 10, books: 5, bags: 3 }) && has(x.code, /\bdel\b/)],
    ["Use <code>.get</code> to set <code>rulers</code>, defaulting to 0", x => x.get("rulers") === 0 && has(x.code, /\.get\(/)],
    ["Total all quantities into <code>units</code>", x => x.get("units") === 18]
  ],
  points: ["Keys are unique. Assigning again replaces the value."],
  mistakes: ["Reading a missing key with square brackets, which raises <code>KeyError</code>."],
  quiz: { q: "What does <code>\"a\" in {\"a\": 1}</code> check?", options: ["Keys", "Values", "Both"], answer: 0, why: "in looks at keys." }
},
{
  id: "counting",
  title: "Counting with dictionaries",
  text: `<p>A dictionary is ideal for tallies. For each item, take the current count (or 0) and add 1.</p>
<p><code>.split()</code> cuts a sentence into a list of words.</p>`,
  example: `votes = ["tea", "coffee", "tea"]
tally = {}
for v in votes:
    tally[v] = tally.get(v, 0) + 1
print(tally)`,
  starter: `sentence = "the cat saw the dog and the bird"
`,
  solution: `sentence = "the cat saw the dog and the bird"
words = sentence.split()
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
common = max(counts, key=counts.get)`,
  tasks: [
    ["Split the sentence into <code>words</code>", x => (x.get("words") || []).length === 8 && has(x.code, /\.split\(/)],
    ["Count each word into <code>counts</code>", x => x.get("counts").the === 3 && x.get("counts").cat === 1],
    ["Store the most frequent word in <code>common</code>", x => x.get("common") === "the"]
  ],
  points: ["<code>max(d, key=d.get)</code> returns the key with the largest value."],
  mistakes: ["Adding to a key before it exists."],
  quiz: { q: "What is <code>\"a b  c\".split()</code>?", options: ["Three items", "Four items", "One item"], answer: 0, why: "With no argument, runs of spaces count once." }
},
{
  id: "sets",
  title: "Sets",
  text: `<p>A <b>set</b> keeps only unique values and has no fixed order. It's fast at answering \"is this in here?\".</p>
<p><code>.intersection()</code> finds shared items, <code>.union()</code> combines and <code>.difference()</code> finds items only in the first.</p>`,
  example: `a = set([1, 2, 2, 3])
b = set([3, 4])
print(len(a))
print(sorted(a.union(b)))
print(sorted(a.intersection(b)))`,
  starter: `monday = ["ann", "bo", "cy", "ann"]
tuesday = ["bo", "dee", "bo"]
`,
  solution: `monday = ["ann", "bo", "cy", "ann"]
tuesday = ["bo", "dee", "bo"]
unique = len(set(monday))
both = sorted(set(monday).intersection(set(tuesday)))
everyone = sorted(set(monday).union(set(tuesday)))
only_monday = sorted(set(monday).difference(set(tuesday)))`,
  tasks: [
    ["Count the different Monday visitors into <code>unique</code>", x => x.get("unique") === 3 && has(x.code, /set\(/)],
    ["Make <code>both</code>: a sorted list of people seen on both days", x => same(x.get("both"), ["bo"])],
    ["Make <code>everyone</code>: a sorted list of all people", x => same(x.get("everyone"), ["ann", "bo", "cy", "dee"])],
    ["Make <code>only_monday</code>, sorted", x => same(x.get("only_monday"), ["ann", "cy"])]
  ],
  points: ["<code>list(set(items))</code> removes duplicates but may reorder."],
  mistakes: ["Using <code>{}</code> for an empty set. That is an empty dictionary."],
  quiz: { q: "<code>len(set(\"hello\"))</code> is?", options: ["5", "4", "2"], answer: 1, why: "The two l characters count once." }
},
{
  id: "records",
  title: "Nested data",
  text: `<p>Lists and dictionaries can hold each other. A list of dictionaries is a common way to represent records, much like rows in a table.</p>
<p>Read inner values one step at a time: <code>people[0]["name"]</code>.</p>`,
  example: `people = [
    {"name": "Ana", "tags": ["admin"]},
    {"name": "Ben", "tags": []},
]
print(people[0]["tags"][0])
for p in people:
    print(p["name"], len(p["tags"]))`,
  starter: `movies = [
    {"title": "Up", "year": 2009, "rating": 8},
    {"title": "Heat", "year": 1995, "rating": 9},
    {"title": "Cars", "year": 2006, "rating": 7},
]
`,
  solution: `movies = [
    {"title": "Up", "year": 2009, "rating": 8},
    {"title": "Heat", "year": 1995, "rating": 9},
    {"title": "Cars", "year": 2006, "rating": 7},
]
titles = [m["title"] for m in movies]
recent = []
for m in movies:
    if m["year"] > 2000:
        recent.append(m["title"])
best = max(movies, key=lambda m: m["rating"])["title"]`,
  tasks: [
    ["Collect every title into <code>titles</code>", x => same(x.get("titles"), ["Up", "Heat", "Cars"])],
    ["Put titles released after 2000 in <code>recent</code>", x => same(x.get("recent"), ["Up", "Cars"])],
    ["Store the highest rated title in <code>best</code>", x => x.get("best") === "Heat"]
  ],
  points: ["This shape matches JSON, which many web services use."],
  mistakes: ["Using a number index on a dictionary."],
  quiz: { q: "How do you read the second movie's year?", options: ["movies[1][\"year\"]", "movies[\"year\"][1]", "movies.year[2]"], answer: 0, why: "Pick the item first, then the key." }
},
{
  id: "comprehensions",
  title: "Comprehensions",
  text: `<p>A <b>list comprehension</b> builds a list in one line: <code>[expression for item in items if condition]</code>. The <code>if</code> part is optional.</p>
<p>Curly braces with <code>key: value</code> build a dictionary the same way.</p>`,
  example: `nums = [1, 2, 3, 4]
print([n * n for n in nums])
print([n for n in nums if n > 2])
print({n: n * n for n in nums})`,
  starter: `temps = [18, 25, 31, 22, 29]
names = ["ann", "bo"]
`,
  solution: `temps = [18, 25, 31, 22, 29]
names = ["ann", "bo"]
hot = [t for t in temps if t > 24]
doubled = [t * 2 for t in temps]
lengths = {n: len(n) for n in names}`,
  tasks: [
    ["Make <code>hot</code>: temperatures above 24", x => same(x.get("hot"), [25, 31, 29]) && has(x.code, /\[[^\]]*\bfor\b/)],
    ["Make <code>doubled</code>: every temperature times 2", x => same(x.get("doubled"), [36, 50, 62, 44, 58])],
    ["Make a dictionary <code>lengths</code> from each name to its length", x => same(x.get("lengths"), { ann: 3, bo: 2 }) && has(x.code, /\{[^}]*\bfor\b/)]
  ],
  points: ["If a comprehension gets hard to read, use a normal loop."],
  mistakes: ["Putting the filter before the <code>for</code>."],
  quiz: { q: "<code>[x for x in range(3)]</code> is?", options: ["[1, 2, 3]", "[0, 1, 2]", "[0, 1, 2, 3]"], answer: 1, why: "range(3) starts at 0." }
}
]);
