#lang racket

(define factorial
  (lambda (n)
    (if (< n 2)
        1
        (* n (factorial (- n 1))))))

(factorial -1);
(factorial 0);
(factorial 1);
(factorial 5);
(factorial 50);

(define fib
  (lambda (n)
    (if (< n 2)
        n
        (+ (fib(- n 1)) (fib(- n 2))))))

(fib -1);
(fib 0);
(fib 1);
(fib 5);
(fib 6);
(fib 40);
      
    