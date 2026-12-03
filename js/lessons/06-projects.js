section("Projects", [
{
  id: "fizzbuzz",
  title: "Project: FizzBuzz",
  text: `<p>Combine loops, conditions and functions in a classic exercise. For multiples of 3 say <code>Fizz</code>, for multiples of 5 say <code>Buzz</code>, and for both say <code>FizzBuzz</code>. Otherwise use the number itself.</p>`,
  example: `print(15 % 3 == 0)
print(str(7))`,
  starter: `def fizzbuzz(n):
    pass
`,
  solution: `def fizzbuzz(n):
    if n % 15 == 0:
        return "FizzBuzz"
    if n % 3 == 0:
        return "Fizz"
    if n % 5 == 0:
        return "Buzz"
    return str(n)

for i in range(1, 16):
    print(fizzbuzz(i))`,
  tasks: [
    ["<code>fizzbuzz(n)</code> returns the right word for 3, 5 and 15", x => x.call("fizzbuzz", 9) === "Fizz" && x.call("fizzbuzz", 10) === "Buzz" && x.call("fizzbuzz", 30) === "FizzBuzz"],
    ["Other numbers come back as strings", x => x.call("fizzbuzz", 7) === "7"],
    ["Print the results for 1 to 15", x => printed(x, "1", "2", "Fizz", "4", "Buzz") && printed(x, "FizzBuzz")]
  ],
  points: ["Test the most specific case first."],
  mistakes: ["Checking 3 before 15, so FizzBuzz never appears."],
  quiz: { q: "Which test finds multiples of both 3 and 5?", options: ["n % 8 == 0", "n % 15 == 0", "n % 35 == 0"], answer: 1, why: "15 is their smallest shared multiple." }
},
{
  id: "textstats",
  title: "Project: Text analyser",
  text: `<p>Build functions that describe a piece of text. Ignore capital letters, and treat words as the pieces separated by spaces.</p>`,
  example: `text = "To be or not"
print(text.lower().split())
print("o" in "aeiou")`,
  starter: `def word_count(text):
    pass

def vowel_count(text):
    pass

def longest_word(text):
    pass
`,
  solution: `def word_count(text):
    return len(text.split())

def vowel_count(text):
    return len([c for c in text.lower() if c in "aeiou"])

def longest_word(text):
    return max(text.split(), key=len)`,
  tasks: [
    ["<code>word_count(text)</code>", x => x.call("word_count", "one two three") === 3 && x.call("word_count", "") === 0],
    ["<code>vowel_count(text)</code>, counting a, e, i, o, u", x => x.call("vowel_count", "Apple Pie") === 4],
    ["<code>longest_word(text)</code>", x => x.call("longest_word", "a giraffe ran") === "giraffe"]
  ],
  points: ["Small functions are easier to check one at a time."],
  mistakes: ["Forgetting capital vowels."],
  quiz: { q: "Which makes a comparison ignore case?", options: [".strip()", ".lower()", ".split()"], answer: 1, why: "Lowercase both sides." }
},
{
  id: "bank",
  title: "Project: Bank account",
  text: `<p>Design a class that protects its own data. It keeps a balance and a history, and refuses invalid operations.</p>`,
  example: `history = []
history.append(("deposit", 50))
print(history)`,
  starter: `class Account:
    def __init__(self, owner):
        self.owner = owner
`,
  solution: `class Account:
    def __init__(self, owner):
        self.owner = owner
        self.balance = 0
        self.history = []

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self.balance += amount
        self.history.append(amount)

    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("not enough money")
        self.balance -= amount
        self.history.append(-amount)

acct = Account("Ada")
acct.deposit(100)
acct.withdraw(30)
try:
    acct.withdraw(500)
except ValueError as e:
    print(e)`,
  tasks: [
    ["Start with <code>balance</code> 0 and add <code>deposit(amount)</code>", x => x.method("Account", ["a"], [["deposit", 40]], "balance") === 40],
    ["Add <code>withdraw(amount)</code>", x => x.method("Account", ["a"], [["deposit", 40], ["withdraw", 15]], "balance") === 25],
    ["Record deposits as positive and withdrawals as negative numbers in <code>history</code>", x => same(x.method("Account", ["a"], [["deposit", 9], ["withdraw", 4]], "history"), [9, -4])],
    ["Create <code>acct</code>, deposit 100, withdraw 30, then try 500 and print the error <code>not enough money</code>", x => x.attr("acct", "balance") === 70 && printed(x, "not enough money")]
  ],
  points: ["Checking inputs inside the class keeps the data valid everywhere."],
  mistakes: ["Changing the balance before checking the amount."],
  quiz: { q: "Why raise instead of printing inside withdraw?", options: ["The caller can decide what to do", "It is faster", "print doesn't work in classes"], answer: 0, why: "Errors can be caught and handled." }
},
{
  id: "inventory",
  title: "Final project: Shop inventory",
  text: `<p>Bring everything together. The inventory is a dictionary from item name to a dictionary with <code>price</code> and <code>qty</code>.</p>`,
  example: `item = {"price": 3, "qty": 4}
print(item["price"] * item["qty"])`,
  starter: `shop = {
    "tea": {"price": 4, "qty": 10},
    "jam": {"price": 6, "qty": 0},
    "oats": {"price": 3, "qty": 7},
}
`,
  solution: `shop = {
    "tea": {"price": 4, "qty": 10},
    "jam": {"price": 6, "qty": 0},
    "oats": {"price": 3, "qty": 7},
}

def stock_value(items):
    return sum([i["price"] * i["qty"] for i in items.values()])

def sold_out(items):
    return sorted([n for n in items if items[n]["qty"] == 0])

def sell(items, name, amount):
    if name not in items or items[name]["qty"] < amount:
        return False
    items[name]["qty"] -= amount
    return True

worth = stock_value(shop)
ok = sell(shop, "tea", 3)`,
  tasks: [
    ["<code>stock_value(items)</code> totals price times quantity. Store it for the shop in <code>worth</code> before selling", x => x.get("worth") === 61],
    ["<code>sold_out(items)</code> returns a sorted list of names with no stock", x => same(x.call("sold_out", { b: { price: 1, qty: 0 }, a: { price: 1, qty: 0 }, c: { price: 1, qty: 2 } }), ["a", "b"])],
    ["<code>sell(items, name, amount)</code> reduces stock and returns True, or returns False if it can't", x => x.call("sell", { a: { price: 1, qty: 2 } }, "a", 5) === false && x.call("sell", { a: { price: 1, qty: 2 } }, "z", 1) === false && x.call("sell", { a: { price: 1, qty: 2 } }, "a", 2) === true],
    ["Sell 3 tea and store the result in <code>ok</code>", x => x.get("ok") === true && x.get("shop").tea.qty === 7]
  ],
  points: ["You've now used most of core Python. Next, install Python on a computer and build something of your own."],
  mistakes: ["Changing stock before checking there is enough."],
  quiz: { q: "Which structure suits looking up items by name?", options: ["List", "Dictionary", "Tuple"], answer: 1, why: "Keys give direct lookup." }
}
]);
