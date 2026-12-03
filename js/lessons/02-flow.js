section("Control flow", [
{
  id: "if",
  title: "Decisions with if",
  text: `<p>Comparisons such as <code>==</code>, <code>!=</code>, <code>&lt;</code> and <code>&gt;=</code> give <code>True</code> or <code>False</code>. <code>if</code>, <code>elif</code> and <code>else</code> choose which code runs.</p>
<p>The indented lines (4 spaces) belong to the branch above them. Python checks branches in order and runs only the first one that is true.</p>`,
  example: `hour = 14
if hour < 12:
    print("Morning")
elif hour < 18:
    print("Afternoon")
else:
    print("Evening")`,
  starter: `score = 73
grade = ""
`,
  solution: `score = 73
if score >= 80:
    grade = "A"
elif score >= 60:
    grade = "B"
else:
    grade = "C"
passed = score >= 50
print(grade, passed)`,
  tasks: [
    ["Using <code>if / elif / else</code>: 80 and up is <code>\"A\"</code>, 60 and up is <code>\"B\"</code>, otherwise <code>\"C\"</code>. Keep score at 73", x => x.get("score") === 73 && x.get("grade") === "B" && has(x.code, /\belif\b/) && has(x.code, /\belse\b/)],
    ["Set <code>passed</code> to the result of <code>score >= 50</code>", x => x.get("passed") === true && has(x.code, />=\s*50/)],
    ["Print <code>grade</code> and <code>passed</code> together", x => printed(x, "B True")]
  ],
  points: ["Put the strictest condition first.", "A comparison is a value you can store."],
  mistakes: ["Using <code>=</code> where you mean <code>==</code>.", "Forgetting the colon at the end of the line."],
  quiz: { q: "How many branches of one if/elif/else chain can run?", options: ["Exactly one", "All true ones", "At most two"], answer: 0, why: "With an else present, exactly one branch runs." }
},
{
  id: "logic",
  title: "Combining conditions",
  text: `<p><code>and</code> needs both sides to be true. <code>or</code> needs at least one. <code>not</code> flips a result.</p>
<p>You can chain comparisons, such as <code>0 &lt; x &lt; 10</code>. Empty values like <code>0</code>, <code>""</code> and <code>[]</code> count as false.</p>`,
  example: `age = 20
member = False
print(age >= 18 and member)
print(age >= 18 or member)
print(not member)
print(13 <= age <= 19)

name = ""
print(name or "Guest")`,
  starter: `temp = 22
raining = False
nickname = ""
`,
  solution: `temp = 22
raining = False
nickname = ""
comfortable = 18 <= temp <= 26
picnic = comfortable and not raining
shown = nickname or "Anonymous"`,
  tasks: [
    ["Set <code>comfortable</code> to whether temp is from 18 to 26", x => x.get("comfortable") === true && has(x.code, /18\s*<=|>=\s*18/)],
    ["Set <code>picnic</code> to comfortable and not raining", x => x.get("picnic") === true && has(x.code, /\bnot\b/)],
    ["Use <code>or</code> so <code>shown</code> falls back to <code>\"Anonymous\"</code>", x => x.get("shown") === "Anonymous" && has(x.code, /\bor\b/)]
  ],
  points: ["<code>not</code> is applied before <code>and</code>, which is applied before <code>or</code>.", "Brackets make complex conditions readable."],
  mistakes: ["Writing <code>x == 1 or 2</code>. Use <code>x == 1 or x == 2</code>."],
  quiz: { q: "What is <code>True or False and False</code>?", options: ["True", "False", "An error"], answer: 0, why: "and is evaluated first." }
},
{
  id: "for",
  title: "For loops",
  text: `<p>A <code>for</code> loop runs once for each item. <code>range(1, 5)</code> produces 1, 2, 3, 4. The end number isn't included. A third argument sets the step.</p>
<p>A common pattern is to start a variable before the loop and build it up inside.</p>`,
  example: `for letter in "hey":
    print(letter)

for n in range(10, 0, -3):
    print(n)`,
  starter: `prices = [5, 12, 8]
total = 0
`,
  solution: `prices = [5, 12, 8]
total = 0
for p in prices:
    total += p
for n in range(1, 6):
    print(n)
evens = []
for n in range(2, 11, 2):
    evens.append(n)`,
  tasks: [
    ["Loop over <code>prices</code> and add each one to <code>total</code>", x => x.get("total") === 25 && has(x.code, /\bin\s+prices/)],
    ["Use <code>range</code> to print 1 to 5, one per line", x => printed(x, "1", "2", "3", "4", "5") && has(x.code, /range\(/)],
    ["Build <code>evens</code> with the even numbers from 2 to 10", x => same(x.get("evens"), [2, 4, 6, 8, 10])]
  ],
  points: ["<code>range(5)</code> starts at 0.", "The loop variable takes each item in turn."],
  mistakes: ["Resetting the total inside the loop.", "Expecting <code>range(1, 5)</code> to include 5."],
  quiz: { q: "How many times does <code>for i in range(4)</code> run?", options: ["3", "4", "5"], answer: 1, why: "It produces 0, 1, 2 and 3." }
},
{
  id: "while",
  title: "While loops",
  text: `<p>A <code>while</code> loop repeats as long as its condition is true. Change something inside the loop so that it eventually stops.</p>
<p>Use <code>for</code> when you know what you're looping over, and <code>while</code> when you're waiting for something to happen.</p>`,
  example: `battery = 3
while battery > 0:
    print("Playing", battery)
    battery -= 1
print("Empty")`,
  starter: `savings = 10
weeks = 0
number = 4096
`,
  solution: `savings = 10
weeks = 0
number = 4096
while savings < 100:
    savings *= 2
    weeks += 1
digits = 0
while number > 0:
    number //= 10
    digits += 1`,
  tasks: [
    ["Double <code>savings</code> until it is at least 100", x => x.get("savings") === 160 && has(x.code, /\bwhile\b/)],
    ["Count the doublings in <code>weeks</code>", x => x.get("weeks") === 4],
    ["Count the digits of <code>number</code> into <code>digits</code> by repeatedly using <code>//= 10</code>", x => x.get("digits") === 4 && x.get("number") === 0]
  ],
  points: ["This course stops code that runs for more than 3 seconds."],
  mistakes: ["Forgetting to update the variable in the condition, which loops forever."],
  quiz: { q: "When is a while condition checked?", options: ["Before each pass", "After each pass only", "Once"], answer: 0, why: "If it's false at the start, the body never runs." }
},
{
  id: "break",
  title: "Break and continue",
  text: `<p><code>break</code> leaves a loop immediately. <code>continue</code> skips to the next pass.</p>
<p>They work in both <code>for</code> and <code>while</code> loops.</p>`,
  example: `for n in range(1, 10):
    if n == 3:
        continue
    if n == 6:
        break
    print(n)`,
  starter: `readings = [4, 7, -1, 9, 120, 3]
`,
  solution: `readings = [4, 7, -1, 9, 120, 3]
total = 0
for r in readings:
    if r < 0:
        continue
    if r > 100:
        break
    total += r
first_big = None
for r in readings:
    if r > 5:
        first_big = r
        break`,
  tasks: [
    ["Sum into <code>total</code>: skip negatives with <code>continue</code>", x => x.get("total") === 20 && has(x.code, /\bcontinue\b/)],
    ["In that loop, stop at the first value over 100 with <code>break</code>", x => x.get("total") === 20 && has(x.code, /\bbreak\b/)],
    ["Find the first reading above 5 and store it in <code>first_big</code>", x => x.get("first_big") === 7]
  ],
  points: ["<code>None</code> is a good starting value for \"not found yet\"."],
  mistakes: ["Placing code after <code>break</code> in the same block. It never runs."],
  quiz: { q: "In nested loops, what does <code>break</code> leave?", options: ["All loops", "The innermost loop", "The program"], answer: 1, why: "It only exits the loop that directly contains it." }
},
{
  id: "nested",
  title: "Nested loops",
  text: `<p>A loop inside another loop runs completely for every pass of the outer one. This is how you work through grids and combinations.</p>
<p><code>print(value, end="")</code> stays on the same line.</p>`,
  example: `for row in range(1, 4):
    for col in range(row):
        print("*", end="")
    print()`,
  starter: `sizes = ["S", "M"]
colors = ["red", "blue"]
`,
  solution: `sizes = ["S", "M"]
colors = ["red", "blue"]
combos = []
for s in sizes:
    for c in colors:
        combos.append(s + " " + c)
for i in range(1, 5):
    print("#" * i)`,
  tasks: [
    ["Fill <code>combos</code> with every size and color, like <code>\"S red\"</code>", x => same(x.get("combos"), ["S red", "S blue", "M red", "M blue"])],
    ["Print a triangle of <code>#</code> that is 4 rows tall", x => printed(x, "#", "##", "###", "####")]
  ],
  points: ["Two loops of 10 passes each run the inner body 100 times."],
  mistakes: ["Reusing the same variable name for both loops."],
  quiz: { q: "Outer loop runs 3 times, inner 4. Inner body runs how often?", options: ["7", "12", "4"], answer: 1, why: "3 times 4." }
}
]);
