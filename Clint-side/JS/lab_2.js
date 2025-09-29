// 1. Convert the string "258.90" to: (a) integer, (b) floating number.
var s = "258.90";
var asInt = parseInt(s, 10);
var asFloat = parseFloat(s);

// 2. Format the number 7.45678 to exactly 2 decimal places (string) then convert it back to a number.
var n = 7.45678;
var fixedStr = n.toFixed(2);
var fixedNum = parseFloat(fixedStr);

// 3. Check if the value 'abc' is NaN. Also show a case where isNaN returns false for a non-number.
var check1 = isNaN('abc');
var check2 = isNaN('123');

// 4. Floating point: Show that (0.1 + 0.2) != 0.3. Produce a corrected decimal string with exactly 1 decimal place using toFixed.
var bad = (0.1 + 0.2);
var corrected = bad.toFixed(1);

// 5. Write a function to safely parse a string that may contain trailing text returning the integer part or null if it starts with non-digit.
function safeParseInt(str) {
  var n = parseInt(str, 10);
  if (isNaN(n)) return null;
  return n;
}

// 6. Implement isFiniteNumber(value) without using Number.isFinite.
function isFiniteNumber(value) {
  return typeof value === "number" && isFinite(value);
}

// 7. Remove leading and trailing spaces from the string "   hello world  ".
var strTrimmed = "   hello world  ".replace(/^\s+|\s+$/g, "");

// 8. Get the substring "script" from "javascript" using two different methods.
var lang = "javascript";
var sub1 = lang.slice(4, 10);
var sub2 = lang.substring(4, 10);

// 9. Count how many times the letter 'a' appears in "Banana Mania" (case-insensitive).
var text = "Banana Mania";
var countA = (text.match(/a/gi) || []).length;

// 10. Write a function reverseString(s) without using array reverse.
function reverseString(s) {
  var out = "";
  for (var i = s.length - 1; i >= 0; i--) {
    out += s.charAt(i);
  }
  return out;
}

// 11. Write a function capitalizeWords(sentence).
function capitalizeWords(sentence) {
  var words = sentence.split(" ");
  for (var i = 0; i < words.length; i++) {
    var w = words[i];
    if (w.length > 0) {
      words[i] = w.charAt(0).toUpperCase() + w.substr(1);
    }
  }
  return words.join(" ");
}

// 12. Extract the domain from a URL string.
function extractDomain(url) {
  var start = url.indexOf("//") + 2;
  var end = url.indexOf("/", start);
  if (end === -1) end = url.length;
  return url.slice(start, end);
}

// 13. Implement a simple substring search function naiveIndexOf(haystack, needle).
function naiveIndexOf(haystack, needle) {
  for (var i = 0; i <= haystack.length - needle.length; i++) {
    var match = true;
    for (var j = 0; j < needle.length; j++) {
      if (haystack.charAt(i+j) !== needle.charAt(j)) {
        match = false; break;
      }
    }
    if (match) return i;
  }
  return -1;
}

// 14. Buggy code fix.
var s2 = 'hello';
if (s2.toUpperCase() === 'HELLO') {
  console.log('match');
}

// 15. Create an array of the numbers 1..5, then push 6 and unshift 0.
var arr = [1,2,3,4,5];
arr.push(6);
arr.unshift(0);

// 16. Remove the last element and store it. Remove the first element and store it.
var last = arr.pop();
var first = arr.shift();

// 17. Use slice to copy the first 3 elements of [10,20,30,40,50].
var a = [10,20,30,40,50];
var first3 = a.slice(0,3);

// 18. Use splice on [1,2,3,4,5] to remove 3 and 4 and insert 'a','b'.
var b = [1,2,3,4,5];
b.splice(2,2,'a','b');

// 19. Demonstrate the difference between slice and splice.
var c = [1,2,3,4,5];
var cSlice = c.slice(1,3);
var cSplice = c.splice(1,2);

// 20. Create a sparse array by assigning index 7 on a fresh [] then log length.
var sparse = [];
sparse[7] = "x";
console.log(sparse.length);

// 21. Write a function compact(array).
function compact(array) {
  var out = [];
  for (var i = 0; i < array.length; i++) {
    if (array[i]) out.push(array[i]);
  }
  return out;
}

// 22. Implement a manual array clone deepClone1D(a).
function deepClone1D(a) {
  var out = [];
  for (var i = 0; i < a.length; i++) {
    out[i] = a[i];
  }
  return out;
}

// 23. Map [1,2,3] to their squares using map.
var squares = [1,2,3].map(function(x){ return x*x; });

// 24. Filter [5,10,15,20] to keep values >= 12.
var filtered = [5,10,15,20].filter(function(x){ return x >= 12; });

// 25. Reduce [2,4,6] to product.
var product = [2,4,6].reduce(function(acc, x){ return acc * x; }, 1);

// 26. Implement arraySum(a) and arraySumLoop(a).
function arraySum(a) {
  return a.reduce(function(acc, x){ return acc + x; }, 0);
}
function arraySumLoop(a) {
  var sum = 0;
  for (var i=0;i<a.length;i++) sum += a[i];
  return sum;
}

// 27. Given ['Ali','Sara','Kareem'] produce ['A','S','K'].
var names = ['Ali','Sara','Kareem'];
var initials = [];
for (var i=0;i<names.length;i++) {
  initials.push(names[i].charAt(0));
}

// 28. Implement unique(a).
function unique(a) {
  var out = [];
  for (var i=0;i<a.length;i++) {
    if (out.indexOf(a[i]) === -1) {
      out.push(a[i]);
    }
  }
  return out;
}

// 29. Flatten one level.
function flatten1(arr) {
  var out = [];
  for (var i=0;i<arr.length;i++) {
    if (arr[i] instanceof Array) {
      for (var j=0;j<arr[i].length;j++) {
        out.push(arr[i][j]);
      }
    } else {
      out.push(arr[i]);
    }
  }
  return out;
}

// 31. Create object person with name and age; add a new property city after creation.
var person = {name:"John", age:30};
person.city = "Cairo";

// 32. Access a property via bracket notation with a dynamic key variable.
var key = "age";
var val = person[key];

// 33. Write function countKeys(obj).
function countKeys(obj) {
  var cnt = 0;
  for (var k in obj) {
    if (obj.hasOwnProperty(k)) cnt++;
  }
  return cnt;
}

// 39. List 5 different values that coerce to false in ES5.
// false, 0, "", null, undefined, NaN

// 40. safeToBoolean(v).
function safeToBoolean(v) {
  return v === true || v === "true" || v === 1 || v === "1";
}

// 41. Create a Date for Jan 1, 2025 00:00 local.
var d2025 = new Date(2025,0,1,0,0,0);

// 42. Get the current year from new Date().
var currentYear = (new Date()).getFullYear();

// 43. Write function daysBetween(d1, d2).
function daysBetween(d1, d2) {
  var ms = Math.abs(d2.getTime() - d1.getTime());
  return Math.floor(ms / (1000*60*60*24));
}

// 44. Generate a random integer 1..100.
var rand100 = Math.floor(Math.random()*100)+1;

// 45. Round 4.567 to nearest integer, round down, and round up.
var num = 4.567;
var roundNearest = Math.round(num);
var roundDown = Math.floor(num);
var roundUp = Math.ceil(num);

// 46. randomIntArray(n, min, max).
function randomIntArray(n, min, max) {
  var out = [];
  for (var i=0;i<n;i++) {
    var r = Math.floor(Math.random()*(max-min+1)) + min;
    out.push(r);
  }
  return out;
}

// 56. parsePriceList(str).
function parsePriceList(str) {
  var items = str.split(";");
  var obj = {};
  for (var i=0;i<items.length;i++) {
    var parts = items[i].split(":");
    obj[parts[0]] = parseFloat(parts[1]);
  }
  return obj;
}

// 57. filterAndSortNumbers(mixedArray).
function filterAndSortNumbers(arr) {
  var nums = [];
  for (var i=0;i<arr.length;i++) {
    if (typeof arr[i] === "number" && isFinite(arr[i])) {
      nums.push(arr[i]);
    }
  }
  nums.sort(function(a,b){ return a-b; });
  return nums;
}
