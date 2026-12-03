section("Basics", [
{
  id: "print",
  title: "Print your first line",
  text: `<p><code>print()</code> shows something on the screen. Text goes inside quotes and is called a <b>string</b>. Numbers don't need quotes.</p>
<p>Python runs your program from top to bottom, one line at a time. Lines starting with <code>#</code> are <b>comments</b>. Python ignores them, so use them to leave notes for people.</p>
<p>You can give <code>print</code> several values separated by commas. It puts a space between them.</p>`,
  example: `# This is a comment
print("Good morning")
print(42)
print("I have", 3, "cats")
print("a", "b", "c", sep="-")`,
  starter: `# Write your code below
`,
  solution: `print("Hello, Python!")
print(2026)
print("2 + 3 =", 2 + 3)`,
  tasks: [
    ["Print exactly <code>Hello, Python!</code>", x => printed(x, "Hello, Python!")],
    ["On another line, print the number <code>2026</code>", x => printed(x, "2026")],
    ["Print <code>2 + 3 = 5</code>, letting Python calculate the 5", x => printed(x, "2 + 3 = 5") && has(x.code, /2\s*\+\s*3\s*\)/)]
  ],
  points: ["Strings need matching quotes, single or double.", "<code>sep</code> changes what goes between values."],
  mistakes: ["Writing <code>Print</code> with a capital P. Python is case-sensitive.", "Forgetting a closing quote or bracket."],
  quiz: { q: "What does <code>print(\"4 + 4\")</code> show?", options: ["8", "4 + 4", "An error"], answer: 1, why: "Anything inside quotes is text, so it isn't calculated." }
},
{
  id: "variables",
  title: "Variables",
  text: `<p>A <b>variable</b> is a name for a value. Create one with <code>=</code>. You can use it later or give it a new value.</p>
<p>Names can contain letters, digits and underscores, but can't start with a digit. Python programmers write long names like <code>total_price</code>.</p>
<p><code>+=</code> adds to a variable's current value. <code>-=</code> and <code>*=</code> work the same way.</p>`,
  example: `city = "Lisbon"
visits = 3
visits += 1
print(city, visits)

a, b = 1, 2
a, b = b, a
print(a, b)`,
  starter: `name = ""
left = "tea"
right = "coffee"
`,
  solution: `name = "Ada"
left = "tea"
right = "coffee"
age = 36
age += 1
left, right = right, left
print(name, age)`,
  tasks: [
    ["Set <code>name</code> to <code>\"Ada\"</code>", x => x.get("name") === "Ada"],
    ["Create <code>age</code> as 36, then add 1 using <code>+=</code>", x => x.get("age") === 37 && has(x.code, /age\s*\+=/)],
    ["Swap the values of <code>left</code> and <code>right</code>", x => x.get("left") === "coffee" && x.get("right") === "tea"],
    ["Print <code>name</code> and <code>age</code> together", x => printed(x, "Ada 37")]
  ],
  points: ["A variable must be created before it is used.", "<code>a, b = b, a</code> swaps two values."],
  mistakes: ["Reading <code>=</code> as \"equals\". It means \"store the right side under the left name\".", "Using spaces in a name."],
  quiz: { q: "After <code>x = 5</code> then <code>x = x * 2</code>, what is x?", options: ["5", "10", "x * 2"], answer: 1, why: "The right side is calculated first, then stored." }
},
{
  id: "math",
  title: "Numbers and math",
  text: `<p>Python does arithmetic with <code>+ - * /</code>. It also has <code>//</code> (divide and drop the remainder), <code>%</code> (the remainder) and <code>**</code> (power).</p>
<p>Whole numbers are <b>integers</b> (<code>int</code>). Numbers with a decimal point are <b>floats</b>. Division with <code>/</code> always gives a float.</p>
<p>Multiplication happens before addition. Use brackets to change the order. <code>round(value, 2)</code> keeps two decimal places.</p>`,
  example: `print(7 / 2)    # 3.5
print(7 // 2)   # 3
print(7 % 2)    # 1
print(2 ** 5)   # 32
print((2 + 3) * 4)
print(round(10 / 3, 2))`,
  starter: `eggs = 40
box_size = 6
bill = 100
people = 3
`,
  solution: `eggs = 40
box_size = 6
bill = 100
people = 3
boxes = eggs // box_size
spare = eggs % box_size
square = 12 ** 2
share = round(bill / people, 2)`,
  tasks: [
    ["Store the number of full boxes in <code>boxes</code>", x => x.get("boxes") === 6 && has(x.code, /\/\//)],
    ["Store the eggs left over in <code>spare</code>", x => x.get("spare") === 4 && has(x.code, /%/)],
    ["Store 12 to the power of 2 in <code>square</code>", x => x.get("square") === 144 && has(x.code, /\*\*/)],
    ["Split the bill into <code>share</code>, rounded to 2 places", x => x.get("share") === 33.33 && has(x.code, /round\(/)]
  ],
  points: ["<code>n % 2 == 0</code> tests whether a number is even.", "Floats are approximations, so <code>0.1 + 0.2</code> isn't exactly 0.3."],
  mistakes: ["Using <code>^</code> for powers. Use <code>**</code>.", "Dividing by zero, which raises an error."],
  quiz: { q: "What is <code>17 % 5</code>?", options: ["3", "2", "3.4"], answer: 1, why: "5 fits into 17 three times, leaving 2." }
},
{
  id: "types",
  title: "Types and conversion",
  text: `<p>Every value has a <b>type</b>, such as <code>str</code>, <code>int</code>, <code>float</code> or <code>bool</code>. <code>type(value)</code> tells you which.</p>
<p>You can convert between them with <code>int()</code>, <code>float()</code> and <code>str()</code>. This matters because <code>"2" + "3"</code> joins text, while <code>2 + 3</code> adds numbers.</p>`,
  example: `text = "25"
number = int(text)
print(number + 5)
print(text + "5")
print(float("2.5") * 2)
print("Age: " + str(number))
print(type(number))`,
  starter: `quantity = "4"
price = "2.50"
year = 2026
`,
  solution: `quantity = "4"
price = "2.50"
year = 2026
total = int(quantity) * float(price)
label = "Year " + str(year)
joined = quantity + quantity`,
  tasks: [
    ["Convert both strings and store quantity times price in <code>total</code>", x => x.get("total") === 10 && has(x.code, /float\(/)],
    ["Make <code>label</code> equal <code>\"Year 2026\"</code> using <code>str()</code>", x => x.get("label") === "Year 2026" && has(x.code, /str\(/)],
    ["Make <code>joined</code> equal <code>\"44\"</code> using <code>quantity</code> twice", x => x.get("joined") === "44"]
  ],
  points: ["Text from files or users arrives as strings.", "<code>int(3.9)</code> gives 3. It cuts, it doesn't round."],
  mistakes: ["Adding a string to a number without converting.", "Calling <code>int(\"2.5\")</code>. Convert with <code>float</code> first."],
  quiz: { q: "What is <code>\"3\" * 3</code>?", options: ["9", "\"333\"", "An error"], answer: 1, why: "Multiplying a string repeats it." }
},
{
  id: "strings",
  title: "Strings and f-strings",
  text: `<p>Join strings with <code>+</code>. <code>len()</code> counts characters. Strings have <b>methods</b> such as <code>.upper()</code>, <code>.lower()</code>, <code>.strip()</code> and <code>.replace()</code>.</p>
<p>An <b>f-string</b> puts values inside text: write <code>f</code> before the quote and wrap expressions in <code>{ }</code>.</p>
<p>Methods return a new string. The original never changes.</p>`,
  example: `pet = "  Cat  "
clean = pet.strip()
print(clean.upper())
print(clean.replace("C", "B"))
print(len(pet), len(clean))
print(f"My {clean} is {2 + 3} years old")`,
  starter: `lang = "  python  "
`,
  solution: `lang = "  python  "
clean = lang.strip()
loud = clean.upper()
size = len(clean)
print(f"I love {clean}")`,
  tasks: [
    ["Remove the outer spaces into <code>clean</code>", x => x.get("clean") === "python" && has(x.code, /\.strip\(/)],
    ["Make <code>loud</code> the uppercase version of <code>clean</code>", x => x.get("loud") === "PYTHON" && has(x.code, /\.upper\(/)],
    ["Store the length of <code>clean</code> in <code>size</code>", x => x.get("size") === 6 && has(x.code, /len\(/)],
    ["Use an f-string to print <code>I love python</code>", x => printed(x, "I love python") && has(x.code, /\bf["']/)]
  ],
  points: ["Chain methods: <code>text.strip().lower()</code>.", "<code>\"a\" in text</code> checks whether text contains something."],
  mistakes: ["Calling a method and ignoring the result.", "Leaving out the <code>f</code>, so the braces print literally."],
  quiz: { q: "If <code>s = \"hi\"</code>, what is s after <code>s.upper()</code> alone?", options: ["\"HI\"", "\"hi\"", "None"], answer: 1, why: "The result must be stored to keep it." }
},
{
  id: "slicing",
  title: "Indexing and slicing",
  text: `<p>Each character has a position called an <b>index</b>, starting at 0. Negative indexes count from the end.</p>
<p>A <b>slice</b> <code>text[start:stop]</code> takes part of a string. The stop position isn't included. Leave a side empty to go to the edge. A third number is the step.</p>`,
  example: `word = "notebook"
print(word[0], word[-1])
print(word[0:4])
print(word[4:])
print(word[::2])
print(word[::-1])`,
  starter: `code = "PY-2026-KT"
`,
  solution: `code = "PY-2026-KT"
prefix = code[:2]
year = code[3:7]
suffix = code[-2:]
backwards = code[::-1]`,
  tasks: [
    ["Slice the first two characters into <code>prefix</code>", x => x.get("prefix") === "PY" && has(x.code, /code\[/)],
    ["Slice the four digits into <code>year</code>", x => x.get("year") === "2026" && has(x.code, /code\[/)],
    ["Use a negative index to get the last two into <code>suffix</code>", x => x.get("suffix") === "KT" && has(x.code, /code\[\s*-/)],
    ["Reverse the whole string into <code>backwards</code>", x => x.get("backwards") === "TK-6202-YP"]
  ],
  points: ["<code>len(text[a:b])</code> is usually <code>b - a</code>.", "Slicing works on lists too."],
  mistakes: ["Expecting the stop index to be included.", "Indexing past the end, which raises <code>IndexError</code>."],
  quiz: { q: "What is <code>\"python\"[1:3]</code>?", options: ["yt", "yth", "py"], answer: 0, why: "Positions 1 and 2 are included, 3 is not." }
}
]);
