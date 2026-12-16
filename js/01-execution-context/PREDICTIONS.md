# Predictions

## 1. Call before definition

```js
func()
fn()

function func(){
    console.log(15)
}

var fn = function (){
    console.log(10)
}
```

**Prediction:** 1. 15 2. error - fn is not a function

**Why:** Everything is fine with func function because function declaration can be hoisted, so we can run function before actual declaration. In second case I assume that we will have error because function declaration can not be hoisted, but because of var value we will have undefined value for it and if we try to execute it we will get an error.

## 2. var inside if (false)

```js
var name = 'Anton'

function print (){
    console.log('hi, ' + name)
    if(false){
        var name = 'Viktor'
    }
}

print()
```

**Prediction:** undefined

**Why:** In that case we will get "hi, undefined". That happened because of several execution contexts. So here in functional execution context we have new declaration on name variable, and it is declared with var word that means that this variable is hoisted, so we can reach this variable but in that moment we will have undefined there.

## 3. Caller with its own x

```js
var x = 10;

function first () {
    console.log(x)
}

function second () {
    var x = 15
    first()
}

second()
```

**Prediction:** 10

**Why:** Because outer variables are defined not in the place of function execution, but in the place of function declaration.

## 4. Call stack: a → b → c

```js
function a (){
    b()
}

function b (){
    c()
}

function c (){
    console.log(15)
}

a()
```

**Prediction:** When function c will be executing we will have this picture console.log on tope and down to bottom c, b ,a

**Why:** Stacks works like FILO - first in last out, so the last received instruction would be executed in first step.

## 5. Parameter and var with the same name

```js
var x = 10

function f (x){
    console.log(x)
    var x = 2
    console.log(x)
}

f(x)
```

**Prediction:** We will see undefined and then 2

**Why:** Okay so in first console.log we will see undefined because in function execution context we register new variable x, and it is hoisted with variable undefined. And in second case I think it is really obvious that we will print value of the nearest variable

## 6. Recursion without a base case

```js
var counter = 0

function recursion (){
    counter++;
    recursion ()
}

try{
    recursion()
} catch (e){
    console.log(e)
}
```

**Prediction:** We will receive error about memory lick

**Why:** It will happen because this recursion does not have stop condition, so it will be continuing infinitely, in our case till we have memory.
