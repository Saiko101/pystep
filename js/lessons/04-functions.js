section("Functions", [
{
  id: "functions",
  title: "Writing functions",
  text: `<p>A <b>function</b> is reusable code. Define it with <code>def</code>, take inputs as parameters and send back a result with <code>return</code>.</p>
<p>A function without <code>return</code> gives back <code>None</code>. Printing and returning are different things.</p>`,
  example: `def double(n):
    return n * 2

result = double(4)
print(result + double(1))`,
  starter: `# Define your functions here
`,
  solution: `def area(width, height):
    return width * height

def is_even(n):
    return n % 2 == 0

def biggest(a, b):
    if a > b:
        return a
    return b`,
  tasks: [
    ["Write <code>area(width, height)</code>", x => x.call("area", 3, 4) === 12 && x.call("area", 7, 5) === 35],
    ["Write <code>is_even(n)</code> returning True or False", x => x.call("is_even", 10) === true && x.call("is_even", 7) === false],
    ["Write <code>biggest(a, b)</code> without using <code>max</code>", x => x.call("biggest", 2, 9) === 9 && x.call("biggest", 8, 1) === 8 && !has(x.code, /max\(/)]
  ],
  points: ["<code>return</code> ends the function immediately."],
  mistakes: ["Printing inside the function when the caller needs the value back."],
  quiz: { q: "What does a function with no return give?", options: ["0", "None", "An error"], answer: 1, why: "None is the default result." }
},
{
  id: "arguments",
  title: "Default and keyword arguments",
  text: `<p>A parameter can have a <b>default value</b>, used when the caller leaves it out. Callers can also name arguments, which makes their meaning clear.</p>`,
  example: `def greet(name, word="Hello", mark="!"):
    return f"{word}, {name}{mark}"

print(greet("Sam"))
print(greet("Sam", "Hi"))
print(greet("Sam", mark="?"))`,
  starter: `# price with an optional tax rate and discount
`,
  solution: `def final_price(price, tax=0.1, discount=0):
    return round((price - discount) * (1 + tax), 2)

a = final_price(100)
b = final_price(100, discount=20)`,
  tasks: [
    ["Write <code>final_price(price, tax=0.1, discount=0)</code>: subtract the discount, add tax, round to 2", x => x.call("final_price", 50) === 55 && x.call("final_price", 50, 0) === 50],
    ["Set <code>a</code> to the final price of 100", x => x.get("a") === 110],
    ["Set <code>b</code> for 100 with a discount of 20, naming the argument", x => x.get("b") === 88 && has(x.code, /discount\s*=\s*20/)]
  ],
  points: ["Parameters with defaults go after those without."],
  mistakes: ["Using a list as a default value. It is shared between calls."],
  quiz: { q: "With <code>def f(a, b=2)</code>, what is b in <code>f(1)</code>?", options: ["1", "2", "None"], answer: 1, why: "The default applies." }
},
{
  id: "varargs",
  title: "Any number of arguments",
  text: `<p><code>*args</code> collects extra positional arguments into a tuple. <code>**kwargs</code> collects extra named ones into a dictionary.</p>`,
  example: `def show(*args, **kwargs):
    print(args)
    print(kwargs)

show(1, 2, color="red")`,
  starter: `# Define total and profile
`,
  solution: `def total(*numbers):
    return sum(numbers)

def profile(name, **details):
    details["name"] = name
    return details`,
  tasks: [
    ["Write <code>total(*numbers)</code> returning their sum", x => x.call("total", 1, 2, 3) === 6 && x.call("total") === 0 && has(x.code, /\*numbers/)],
    ["Write <code>profile(name, **details)</code> returning a dictionary that includes the name", x => has(x.code, /\*\*details/) && same(x.call("profile", "Ann"), { name: "Ann" })]
  ],
  points: ["The names args and kwargs are a convention. The stars do the work."],
  mistakes: ["Forgetting the star, so only one value is accepted."],
  quiz: { q: "What type is <code>args</code>?", options: ["List", "Tuple", "Set"], answer: 1, why: "Extra positional arguments arrive as a tuple." }
},
{
  id: "scope",
  title: "Scope",
  text: `<p>A variable created inside a function is <b>local</b>: it exists only there. A function can read outer variables, but assigning creates a new local one.</p>
<p>Prefer passing values in and returning results over changing global variables.</p>`,
  example: `message = "outer"

def change():
    message = "inner"
    return message

print(change())
print(message)`,
  starter: `count = 5

def add_one():
    count = count + 1
`,
  solution: `count = 5

def add_one(value):
    return value + 1

count = add_one(count)`,
  tasks: [
    ["The starter fails when called. Rewrite <code>add_one(value)</code> to return value plus 1", x => x.call("add_one", 10) === 11],
    ["Update <code>count</code> to 6 by using the function", x => x.get("count") === 6 && has(x.code, /count\s*=\s*add_one\(/)]
  ],
  points: ["Functions that only use their inputs are easier to test."],
  mistakes: ["Expecting a local change to affect the outer variable."],
  quiz: { q: "Is a function's local variable visible outside?", options: ["Yes", "No", "After it returns"], answer: 1, why: "Locals disappear when the call ends." }
},
{
  id: "lambda",
  title: "Lambdas and sort keys",
  text: `<p>A <b>lambda</b> is a small unnamed function: <code>lambda x: x * 2</code>. It's often passed as the <code>key</code> to <code>sorted</code>, <code>min</code> or <code>max</code>.</p>
<p>The key function says what to compare.</p>`,
  example: `words = ["pear", "fig", "banana"]
print(sorted(words, key=len))
print(sorted(words, key=lambda w: w[-1]))`,
  starter: `players = [("Kim", 42), ("Lee", 77), ("Max", 59)]
`,
  solution: `players = [("Kim", 42), ("Lee", 77), ("Max", 59)]
ranking = sorted(players, key=lambda p: p[1], reverse=True)
winner = ranking[0][0]
square = lambda n: n * n`,
  tasks: [
    ["Sort players by score, highest first, into <code>ranking</code>", x => (x.get("ranking") || [])[0][0] === "Lee" && x.get("ranking")[2][0] === "Kim" && has(x.code, /lambda/)],
    ["Store the winner's name in <code>winner</code>", x => x.get("winner") === "Lee"],
    ["Create a lambda called <code>square</code>", x => x.call("square", 9) === 81]
  ],
  points: ["For anything longer than one expression, use <code>def</code>."],
  mistakes: ["Writing <code>return</code> inside a lambda."],
  quiz: { q: "<code>(lambda a, b: a + b)(2, 3)</code> is?", options: ["5", "23", "A function"], answer: 0, why: "The lambda is called right away." }
},
{
  id: "enumerate",
  title: "Enumerate and zip",
  text: `<p><code>enumerate</code> gives each item with its position. <code>zip</code> walks through two lists side by side.</p>`,
  example: `tools = ["saw", "axe"]
for i, tool in enumerate(tools, 1):
    print(i, tool)

for tool, price in zip(tools, [9, 15]):
    print(tool, price)`,
  starter: `names = ["Ana", "Ben", "Cy"]
marks = [88, 72, 95]
`,
  solution: `names = ["Ana", "Ben", "Cy"]
marks = [88, 72, 95]
for i, n in enumerate(names, 1):
    print(f"{i}. {n}")
report = dict(zip(names, marks))`,
  tasks: [
    ["Print a numbered list such as <code>1. Ana</code> using <code>enumerate</code>", x => printed(x, "1. Ana", "2. Ben", "3. Cy") && has(x.code, /enumerate\(/)],
    ["Build <code>report</code> from names to marks using <code>zip</code>", x => same(x.get("report"), { Ana: 88, Ben: 72, Cy: 95 }) && has(x.code, /zip\(/)]
  ],
  points: ["<code>zip</code> stops at the end of the shorter list."],
  mistakes: ["Using <code>range(len(items))</code> where <code>enumerate</code> is clearer."],
  quiz: { q: "Where does <code>enumerate</code> start counting by default?", options: ["0", "1", "-1"], answer: 0, why: "Pass a second argument to change it." }
},
{
  id: "recursion",
  title: "Recursion",
  text: `<p>A <b>recursive</b> function calls itself on a smaller problem. It needs a <b>base case</b> that stops the calls.</p>`,
  example: `def countdown(n):
    if n == 0:
        print("Go")
        return
    print(n)
    countdown(n - 1)

countdown(3)`,
  starter: `# factorial(n) and total(items)
`,
  solution: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

def total(items):
    if not items:
        return 0
    return items[0] + total(items[1:])`,
  tasks: [
    ["Write a recursive <code>factorial(n)</code>", x => x.call("factorial", 5) === 120 && x.call("factorial", 0) === 1 && (x.code.match(/factorial\(/g) || []).length > 1],
    ["Write a recursive <code>total(items)</code> that adds a list without <code>sum</code>", x => x.call("total", [4, 5, 6]) === 15 && x.call("total", []) === 0 && !has(x.code, /sum\(/)]
  ],
  points: ["Every recursive call must move closer to the base case."],
  mistakes: ["Leaving out the base case, so the calls never end."],
  quiz: { q: "What stops recursion?", options: ["A loop", "The base case", "print"], answer: 1, why: "It returns without calling again." }
},
{
  id: "generators",
  title: "Generators",
  text: `<p>A function containing <code>yield</code> is a <b>generator</b>. It produces values one at a time and pauses in between, so it doesn't build a whole list in memory.</p>`,
  example: `def letters():
    yield "a"
    yield "b"

for x in letters():
    print(x)`,
  starter: `# squares(limit) yields 1, 4, 9 ...
`,
  solution: `def squares(limit):
    for n in range(1, limit + 1):
        yield n * n

first_four = list(squares(4))
grand = sum(squares(10))`,
  tasks: [
    ["Write generator <code>squares(limit)</code> yielding squares from 1 to limit", x => has(x.code, /\byield\b/) && same(x.get("first_four"), [1, 4, 9, 16])],
    ["Store the sum of the first ten squares in <code>grand</code>", x => x.get("grand") === 385]
  ],
  points: ["A generator can be looped over only once."],
  mistakes: ["Using <code>return</code> inside the loop, which ends after one value."],
  quiz: { q: "What does <code>yield</code> do?", options: ["Ends the function", "Gives a value and pauses", "Prints"], answer: 1, why: "The function resumes from there next time." }
}
]);
