/* (delete this block comment once you are done)

  your PPTASK:

  First, familiarize yourself with the given html file for this work.

      then...

  Test drive each bit of code in this file,
  and insert comments galore, indicating anything
  you discover,
  have questions about,
  or otherwise deem notable.

  A few comments have been pre-filled for you...

  PROTIPS:
  Have the given html file open as you work.

  Write with your future self or teammates in mind.

  If you find yourself falling out of flow mode, consult
  - other teams
  - MDN

   (delete this block comment once you are done)
*/
/*
Saxon Rassner
Software Development
K46 -- Crash Test DOMmies
2026-12-7
*/


//send diagnostic output to console
//(Ctrl-Shift-K in Firefox to reveal console)
console.log("AYO");

let i = "hello";
let j = 20;
/*
Q: differences in using let/var/const?
- Const variables can't be reassigned while let and var do allow you too.
- All three always print the same value (if assigned the same value)
- Const must be defined by var and let can be created without a value
--------------------------------------------------*/



//assign an anonymous fxn to a var
const f = function(x)
{
    let j=30;
    return j+x;
};
/*
Q: How did you call this in console?
   What happened? Did you predict it?
   What did other Devoen notice?
- I did f(5)
- I predict it will return 35

--------------------------------------------------*/


//instantiate an object
const o = { 'name' : 'Thluffy',
          age : 1024,
          items : [10, 20, 30, 40],
          morestuff : {a : 1, b : 'ayo'},
          func : function(x) {
              return x+30;
          }
        };
/*
Q: Can you see this in console? Can you extract Thluffy's parts?
- By typing o I can see all the parts of the function
- o."part" extracts (returns the part). o.name --> "Thluffy"
--------------------------------------------------*/


//create a new node in the tree
const addItem = function(text)
{
    let list = document.getElementById("thelist");
    let newitem = document.createElement("li");
    newitem.innerHTML = text;
    list.appendChild(newitem);
};
/*
PREDICTIONS before running this:
- Creates a list, creates a new element and assigns the parameter text
as its HTML, and then adds the item to the list on the website.
OBSERVATIONS (& reconciliations):
- Added a new item to the list. Was originally 8 items (0-7) and item 8 (line 9) was added.
--------------------------------------------------*/


//prune a node from the tree
const removeItem = function(n)
{
    let listitems = document.getElementsByTagName('li');
    listitems[n].remove();
};
/*
Q: Any surprises?
- Removes item of index n (n = 0 is the first item)
--------------------------------------------------*/


//color selected elements red
const red = function()
{
    let items = document.getElementsByTagName("li");
    for(let i = 0; i < items.length; i++) {
	items[i].classList.add('red');
    }
};
/*
Q: Prediction?
- adds red to the class of every item. Items on the webpage will turn red
Observation? Reconciliation?
- Only item 7 and 8 (newItem) turned red because it previously had no class (color)

--------------------------------------------------*/


//color a collection in alternating colors
const stripe = function()
{
    let items = document.getElementsByTagName("li");
    for(let i = 0; i < items.length; i++) {
	if (i%2==0) {
	    items[i].classList.add('red');
	} else {
	    items[i].classList.add('blue');
	}
    }
};
/*
Q: Any surprises?
- Change the i++ to i+=n where n-1 is how many rows you want to skip

--------------------------------------------------*/


// insert your implementations here for...
function fib(n) {
  if (n < 2)
    return n
  return fib(n-1) + fib(n-2);
}

function fac(n) {
  if (n < 2)
    return 1
  return n * fac(n-1);
}

function gcd(a, b) {
  if (b == 0)
    return a;
  return gcd(b, a % b)
}


// Now that you have dealt with one form of fn declaration,
// you are encouraged to test drive the "arrow function syntax" as shown below.
// Note anything notable as you pass over your code and replace the old version with the new...
const factorial = (n) => {
    if (n < 2)
      return 1
    return n * factorial(n-1);
};
// New way of writing functions but is still tested the right way


let element = document.createElement("div");
element.innerHTML = "fib(10) = " + fib(10);
document.body.appendChild(element);

element = document.createElement("div");
element.innerHTML = "fac(10) = " + fac(10);
document.body.appendChild(element);

element = document.createElement("div");
element.innerHTML = "gcd(25, 10) = " + gcd(25, 10);
document.body.appendChild(element);
