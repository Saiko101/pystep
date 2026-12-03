section("Errors and modules", [
{
  id: "errors",
  title: "Handling errors",
  text: `<p>Some operations fail, such as dividing by zero or turning <code>"abc"</code> into a number. Put risky code in <code>try</code> and say what to do in <code>except</code>.</p>
<p>Name the error you expect, so that other bugs stay visible.</p>`,
  example: `try:
    print(10 / 0)
except ZeroDivisionError:
    print("Can't divide by zero")`,
  starter: `def to_number(text):
    return int(text)

def divide(a, b):
    return a / b
`,
  solution: `def to_number(text):
    try:
        return int(text)
    except ValueError:
        return 0

def divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None`,
  tasks: [
    ["<code>to_number(\"15\")</code> returns 15", x => x.call("to_number", "15") === 15],
    ["<code>to_number(\"abc\")</code> returns 0", x => x.call("to_number", "abc") === 0 && has(x.code, /except\s+ValueError/)],
    ["<code>divide(1, 0)</code> returns <code>None</code>", x => x.call("divide", 1, 0) === null && x.call("divide", 8, 2) === 4]
  ],
  points: ["Common errors: <code>ValueError</code>, <code>TypeError</code>, <code>KeyError</code>, <code>IndexError</code>."],
  mistakes: ["Using a bare <code>except:</code> that hides every problem."],
  quiz: { q: "Which error does <code>[1][5]</code> raise?", options: ["KeyError", "IndexError", "ValueError"], answer: 1, why: "The position doesn't exist." }
},
{
  id: "raise",
  title: "Raising errors",
  text: `<p>Use <code>raise</code> to report that something is wrong. <code>finally</code> runs whether or not an error happened.</p>`,
  example: `def set_age(age):
    if age < 0:
        raise ValueError("age can't be negative")
    return age

try:
    set_age(-1)
except ValueError as e:
    print(e)
finally:
    print("done")`,
  starter: `def withdraw(balance, amount):
    return balance - amount
`,
  solution: `def withdraw(balance, amount):
    if amount > balance:
        raise ValueError("not enough money")
    return balance - amount

try:
    withdraw(10, 50)
except ValueError as e:
    message = str(e)`,
  tasks: [
    ["Make <code>withdraw</code> raise <code>ValueError(\"not enough money\")</code> when amount is too big", x => has(x.code, /raise\s+ValueError/) && x.call("withdraw", 50, 20) === 30],
    ["Call it with 10 and 50, catch the error and store its text in <code>message</code>", x => x.get("message") === "not enough money"]
  ],
  points: ["Write error messages that say what to fix."],
  mistakes: ["Returning a special number to signal failure. Callers may miss it."],
  quiz: { q: "When does <code>finally</code> run?", options: ["Only on errors", "Only on success", "Always"], answer: 2, why: "It is used for clean-up." }
},
{
  id: "modules",
  title: "Using modules",
  text: `<p>A <b>module</b> is a collection of ready-made code. <code>import math</code> gives you <code>math.sqrt</code>, <code>math.pi</code> and more. <code>from module import name</code> brings in one item.</p>
<p>The <code>random</code> module picks random values.</p>`,
  example: `import math
from random import randint

print(math.sqrt(49))
print(math.floor(3.8), math.ceil(3.2))
print(randint(1, 6))`,
  starter: `radius = 3
`,
  solution: `import math
import random

radius = 3
circle = round(math.pi * radius ** 2, 2)
root = math.sqrt(144)
roll = random.randint(1, 6)`,
  tasks: [
    ["Store the circle's area, rounded to 2, in <code>circle</code>", x => x.get("circle") === 28.27 && has(x.code, /math\.pi/)],
    ["Store the square root of 144 in <code>root</code>", x => x.get("root") === 12 && has(x.code, /sqrt/)],
    ["Roll a die into <code>roll</code> with <code>random.randint</code>", x => x.get("roll") >= 1 && x.get("roll") <= 6 && has(x.code, /randint/)]
  ],
  points: ["Imports go at the top of a file."],
  mistakes: ["Naming your own file <code>random.py</code>, which hides the real module."],
  quiz: { q: "Can <code>randint(1, 6)</code> return 6?", options: ["Yes", "No"], answer: 0, why: "Unlike range, both ends are included." }
}
]);

section("Objects", [
{
  id: "classes",
  title: "Classes",
  text: `<p>A <b>class</b> is a template for objects. <code>__init__</code> sets up each new object, and <code>self</code> refers to that object. Functions inside a class are called <b>methods</b>.</p>`,
  example: `class Dog:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return self.name + " says woof"

print(Dog("Rex").speak())`,
  starter: `class Counter:
    pass
`,
  solution: `class Counter:
    def __init__(self):
        self.count = 0

    def click(self):
        self.count += 1

c = Counter()
c.click()
c.click()
print(c.count)`,
  tasks: [
    ["Give <code>Counter</code> an <code>__init__</code> that sets <code>count</code> to 0", x => x.method("Counter", [], [], "count") === 0],
    ["Add a <code>click()</code> method that adds 1", x => x.method("Counter", [], [["click"], ["click"], ["click"]], "count") === 3],
    ["Create <code>c</code>, click twice and print <code>c.count</code>", x => printed(x, "2") && x.attr("c", "count") === 2]
  ],
  points: ["Each object keeps its own attributes."],
  mistakes: ["Leaving <code>self</code> out of a method's parameters."],
  quiz: { q: "When does <code>__init__</code> run?", options: ["When the class is defined", "When an object is created", "Never by itself"], answer: 1, why: "Calling the class runs it." }
},
{
  id: "str",
  title: "Special methods",
  text: `<p>Methods with double underscores let your objects work with Python's own features. <code>__str__</code> controls how an object prints, and <code>__len__</code> makes <code>len()</code> work.</p>`,
  example: `class Money:
    def __init__(self, amount):
        self.amount = amount

    def __str__(self):
        return f"{self.amount} coins"

print(Money(5))`,
  starter: `class Playlist:
    def __init__(self, name):
        self.name = name
        self.songs = []
`,
  solution: `class Playlist:
    def __init__(self, name):
        self.name = name
        self.songs = []

    def add(self, song):
        self.songs.append(song)

    def __len__(self):
        return len(self.songs)

    def __str__(self):
        return f"{self.name}: {len(self)} songs"

mix = Playlist("Road")
mix.add("One")
mix.add("Two")
size = len(mix)
print(mix)`,
  tasks: [
    ["Add <code>add(song)</code> and <code>__len__</code>, then create <code>mix = Playlist(\"Road\")</code> with two songs", x => (x.attr("mix", "songs") || []).length === 2],
    ["Store <code>len(mix)</code> in <code>size</code>", x => x.get("size") === 2 && has(x.code, /__len__/)],
    ["Add <code>__str__</code> so printing mix shows <code>Road: 2 songs</code>", x => printed(x, "Road: 2 songs")]
  ],
  points: ["<code>__str__</code> must return a string."],
  mistakes: ["Printing inside <code>__str__</code> instead of returning."],
  quiz: { q: "Which method does <code>print(obj)</code> use?", options: ["__init__", "__str__", "__len__"], answer: 1, why: "It asks for a readable string." }
},
{
  id: "inheritance",
  title: "Inheritance",
  text: `<p>A class can <b>inherit</b> from another, reusing its methods and replacing some. Write the parent in brackets.</p>
<p>A child can call the parent's setup with <code>Parent.__init__(self, ...)</code>, often written <code>super().__init__(...)</code>.</p>`,
  example: `class Animal:
    def __init__(self, name):
        self.name = name

    def sound(self):
        return "..."

    def intro(self):
        return self.name + " says " + self.sound()

class Cat(Animal):
    def sound(self):
        return "meow"

print(Cat("Tom").intro())`,
  starter: `class Shape:
    def __init__(self, name):
        self.name = name

    def area(self):
        return 0

    def describe(self):
        return f"{self.name} with area {self.area()}"
`,
  solution: `class Shape:
    def __init__(self, name):
        self.name = name

    def area(self):
        return 0

    def describe(self):
        return f"{self.name} with area {self.area()}"

class Square(Shape):
    def __init__(self, side):
        Shape.__init__(self, "Square")
        self.side = side

    def area(self):
        return self.side * self.side

s = Square(4)
print(s.describe())`,
  tasks: [
    ["Make <code>Square(side)</code> inherit from <code>Shape</code> and set the name to <code>\"Square\"</code>", x => has(x.code, /class\s+Square\s*\(\s*Shape\s*\)/) && x.method("Square", [2], [], "name") === "Square"],
    ["Replace <code>area</code>, then create <code>s = Square(4)</code> and print its description", x => printed(x, "Square with area 16")]
  ],
  points: ["Replacing a parent method is called overriding."],
  mistakes: ["Writing a new <code>__init__</code> and forgetting to run the parent's."],
  quiz: { q: "If a child lacks a method, where does Python look?", options: ["The parent", "Nowhere", "Global functions"], answer: 0, why: "Methods are inherited." }
}
]);
