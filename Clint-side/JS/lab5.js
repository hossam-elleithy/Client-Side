//1. Predict (in comments) the output order of this code, then run to verify.
//After verifying, explain (one short line) why a works before definition and b does not.
console.log(a()); //A
var b = function(){ return 'B'; };
function a(){ return 'A'; }
console.log(b()); //B
// a is hoisted, b is not


//2. Rewrite a function declaration sum(a,b) into a function expression stored in a variable named add and confirm both produce same result for (3,4).
function sum(a,b){ return a+b; }
var add = function(a,b){ return a+b; }
console.log(sum(3,4), add(3,4));


//3. Create a named function expression assigned to var factorial. Use the internal name ONLY for recursion. Log factorial(5). Show (comment) that the internal name is not global.
var factorial = function fact(n){
    if(n<=1) return 1;
    return n * fact(n-1);
}
console.log(factorial(5));
// console.log(fact) // ReferenceError, not global


//4. Write a function showInfo that logs arguments.length and each argument. Call it with 0, then 2, then 5 arguments.
function showInfo(){
    console.log("len:", arguments.length);
    for(let i=0;i<arguments.length;i++){
        console.log(arguments[i]);
    }
}
showInfo();
showInfo(1,2);
showInfo(1,2,3,4,5);


//5. Write a function mutate(x,y) that changes x and y inside and shows arguments[0] / arguments[1] before and after. Explain result in a comment.
function mutate(x,y){
    console.log("before:", arguments[0], arguments[1]);
    x=99; y=100;
    console.log("after:", arguments[0], arguments[1]);
}
mutate(5,10);
// primitives not linked to arguments array


//6. Implement sumAll() using only the arguments object (no arrays) to total all numeric arguments. Test sumAll(2,5,3) and sumAll().
function sumAll(){
    let total=0;
    for(let i=0;i<arguments.length;i++) total+=arguments[i];
    return total;
}
console.log(sumAll(2,5,3));
console.log(sumAll());


//7. Implement sumAll() using only the arguments object but with the Array method reduce.
function sumAll2(){
    return Array.prototype.reduce.call(arguments,(a,b)=>a+b,0);
}
console.log(sumAll2(2,5,3));
console.log(sumAll2());


//8. Write describeValue that returns different strings based on number of args.
function describeValue(){
    if(arguments.length==0) return 'none';
    if(arguments.length==1) return 'one:'+arguments[0];
    if(arguments.length==2) return 'two:'+arguments[0]+','+arguments[1];
    return 'too many';
}
console.log(describeValue());
console.log(describeValue(5));
console.log(describeValue(1,2));
console.log(describeValue(1,2,3));


//9. Create an array funcs of three small anonymous functions that transform a number. Apply them in order to start = 10 (loop). Log final result.
var funcs = [
    n=>n+2,
    n=>n*3,
    n=>n-1
];
let start=10;
for(let f of funcs){ start=f(start); }
console.log(start);


//10. Write makeMultiplier(factor) returning a function(n) that multiplies. Create double and triple; test with 7.
function makeMultiplier(factor){
    return n=>n*factor;
}
var double=makeMultiplier(2);
var triple=makeMultiplier(3);
console.log(double(7), triple(7));


//11. Implement once(fn) runs fn only first time, returns its return value. Test with a function that logs and returns a string.
function once(fn){
    let done=false,res;
    return function(){
        if(!done){ done=true; res=fn.apply(this,arguments); }
        return res;
    }
}
var hiOnce=once(()=>{console.log("run"); return "hi";});
console.log(hiOnce(), hiOnce());


//12. (Bonus) Modify once so subsequent calls return the FIRST result (like a memo of zero-arg function).
// above already returns first result


//13. (Bonus) Implement makeCounter(start) that returns { inc: fn, dec: fn, value: fn }. State stays private. Demonstrate two independent counters.
function makeCounter(start){
    let n=start;
    return {
        inc:()=>++n,
        dec:()=>--n,
        value:()=>n
    };
}
var c1=makeCounter(5), c2=makeCounter(10);
console.log(c1.inc(), c1.inc(), c1.dec(), c1.value());
console.log(c2.value());


//14. makeAdder(start) returns a function that adds its argument to internal total and returns current total each call.
function makeAdder(start){
    let total=start;
    return function(n){ total+=n; return total; }
}
var a1=makeAdder(0), a2=makeAdder(10);
console.log(a1(5), a1(3));
console.log(a2(2));


//15. Implement memoize1(fn). Show it caches slowSquare(9) twice (timing optional comment).
function memoize1(fn){
    let cache={};
    return function(x){
        if(cache[x]!=undefined) return cache[x];
        return cache[x]=fn(x);
    }
}
function slowSquare(n){ return n*n; }
var m= memoize1(slowSquare);
console.log(m(9), m(9));


//16. (Bonus) Implement memoizeN(fn) that supports any number of primitive args by joining them with '|' as a key.
function memoizeN(fn){
    let cache={};
    return function(){
        let key=[...arguments].join('|');
        if(key in cache) return cache[key];
        return cache[key]=fn.apply(this,arguments);
    }
}
function add3(a,b,c){ return a+b+c; }
var mm=memoizeN(add3);
console.log(mm(1,2,3), mm(1,2,3));


//17. Make object user with name and method sayHi logging 'Hi NAME'. Call sayHi, then assign var f = user.sayHi; call f(). Explain (comment) output difference.
var user={ name:"Omar", sayHi(){ console.log("Hi "+this.name); } };
user.sayHi();
var f=user.sayHi;
f(); // undefined, this lost


//18. Re-use sayHi but call it with another object { name: 'Sara' } using two different ways.
user.sayHi.call({name:"Sara"});
user.sayHi.apply({name:"Sara"});


//19. Create greeter.greet(greeting,sign). Use apply to invoke it on { name: 'Ali' } with 'Hello','!'.
var greeter={ greet:function(g,s){ console.log(g+" "+this.name+ s); } };
greeter.greet.apply({name:"Ali"},["Hello","!"]);


//20. Bind greet to { name:'Lara' } as greetLara (no preset greeting). Call with different greetings.
var greetLara=greeter.greet.bind({name:"Lara"});
greetLara("Hi","!!");
greetLara("Hey","?");


//21. Bind greet to produce a sayHello(obj) that always uses greeting 'Hello' but variable sign(!,*,!!,<#).
function sayHello(obj){
    return greeter.greet.bind(obj,"Hello");
}
sayHello({name:"Sara"})("!");
sayHello({name:"Sara"})("**");


//22. Use slice inside a function to convert its arguments to a real array and log reversed copy without mutating original.
function toArr(){
    let arr=[].slice.call(arguments);
    console.log(arr.slice().reverse());
}
toArr(1,2,3,4);


//23. Given arr = [5,2,11,7] find max WITHOUT loop using max(). Then show an alternative with a loop.
let arr=[5,2,11,7];
console.log(Math.max.apply(null,arr));
let max=arr[0]; for(let v of arr){ if(v>max) max=v; } console.log(max);


//24. Demonstrate calling Math.max with individual numbers using call and explain why apply is better.
console.log(Math.max.call(null,1,5,3));
// apply works with arrays directly


//25. Convert string concatenation 'User: '+name+' Age: '+(age+1) into a template literal equivalent.
let name="Ali", age=20;
console.log(`User: ${name} Age: ${age+1}`);


//26. Create a multi-line template with variables title and body and log it; show classical \n build version for contrast.
let title="Hello", body="World";
console.log(`${title}
${body}`);
console.log(title+"\n"+body);


//27. Write a block with var i and let j inside if(true) and log both inside and outside. Comment which leaks.
if(true){
    var i=1; let j=2;
    console.log(i,j);
}
console.log(i);
// console.log(j); // ReferenceError, let is block scoped


//28. Write code that tries to log x before let x = 5;.
// console.log(x); // ReferenceError
let x=5;


//29. Show that pushing to a const array works but reassigning it does not.
const nums=[1,2];
nums.push(3);
console.log(nums);
// nums=[4,5]; // TypeError


//30. Rewrite a normal function square(n) { return n*n; } as arrow in three forms.
function square(n){ return n*n; }
const square1=(n)=>{return n*n;}
const square2=n=>n*n;
console.log([1,2,3].map(n=>n*n));


//31. Create object timer with count:0 and method startClassic using setInterval(function(){...}) and startArrow using setInterval(()=>{...}). Show difference.
var timer={
    count:0,
    startClassic:function(){
        var self=this;
        this.id=setInterval(function(){ self.count++; console.log("classic",self.count); if(self.count==3) clearInterval(self.id); },500);
    },
    startArrow:function(){
        this.count=0;
        this.id=setInterval(()=>{ this.count++; console.log("arrow",this.count); if(this.count==3) clearInterval(this.id); },500);
    }
}
timer.startClassic();
setTimeout(()=>timer.startArrow(),2000);


//32. Write an arrow function that returns an object {v:10}. Show the need for parentheses.
const f=()=>({v:10});
console.log(f());


//33. Give one example where arrow is a bad choice (e.g., method needing dynamic this).
var obj={ n:1, bad:()=>console.log(this.n) };
obj.bad(); // undefined


//34. Start with function greet(name){ return 'Hi '+name+'!'; } Convert to arrow function using Const not let ya habeby :).
const greet=name=>'Hi '+name+'!';
console.log(greet("Ali"));


//35. Build pipeline functions: add2, times3, minus1 (all arrows). Write runPipeline(n, fnsArray) that loops through and applies each.
const add2=x=>x+2, times3=x=>x*3, minus1=x=>x-1;
function runPipeline(n,fns){ for(let f of fns) n=f(n); return n; }
console.log(runPipeline(5,[add2,times3,minus1]));


//36. (write answers BEFORE running):
var obj = { n: 1, inc: function(){ this.n++; return this.n; } };
var inc = obj.inc;
console.log(obj.inc()); // 2
console.log(inc()); // NaN (this is global)


//37. Create many counters in a loop (e.g. 1000) and store them in an array. Comment on potential memory considerations of large closure arrays.
let counters=[];
for(let i=0;i<1000;i++){
    counters.push(makeCounter(i));
}
// many closures keep private state, may use memory


//38. Write safeFirst() that returns undefined if called with zero args else return array of the args.
function safeFirst(){
    if(arguments.length==0) return undefined;
    return [...arguments];
}
console.log(safeFirst());
console.log(safeFirst(1,2,3));


//39. factory(namesArray) returns object with a counter function for each name (all independent).
function factory(names){
    let obj={};
    names.forEach(n=>{
        let c=0;
        obj[n]=()=>++c;
    });
    return obj;
}
var counters=factory(['a','b']);
console.log(counters.a(), counters.a());
console.log(counters.b());


//40. Write 2 things that were new or tricky today (comment).
// closures, hoisting
