function factorial(n) {
  if (n < 2)
    return 1
  return n * factorial(n-1);
}

console.log(factorial(-1));
console.log(factorial(0));
console.log(factorial(1));
console.log(factorial(5));
console.log(factorial(50));

function fib(n) {
  if (n < 2)
    return n
  return fib(n-1) + fib(n-2);
}

console.log(fib(-1));
console.log(fib(0));
console.log(fib(1));
console.log(fib(5));
console.log(fib(40));
