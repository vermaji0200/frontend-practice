// Print 1 to 5 after in delays like 1 then after 1 sec 2 then after 2sec 3
function x() {
  for (var i = 0; i < 5; i++) {
    setTimeout(() => {
      console.log(i);
    }, i * 1000);
  }
}

// x();
/*
   it will Print somthing like this 
   5
   5
   5
   5
   5

   because of reference pointing of var 
*/

// How to fix this
function x1() {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      console.log(i);
    }, i * 1000);
  }
}

// x1();

/*
   Now it will give you the correct answer Just because we are using Let instead on Var and Let always gives a new refrence of variable means it creates a new variable at every time in loop
   so it will print
   0
   1
   2
   3
   4

   BUT :- What is anyone/interviewr says do this without using let like with var only
*/

// So Now the solution is Closures

function printNumber() {
  for (var i = 1; i <= 5; i++) {
    function inner(i) {
      setTimeout(() => {
        console.log(i);
      }, i * 1000);
    }
    inner(i);
  }
}
printNumber()

/*
   Now it will Print in right order Like - 
   1
   2
   3
   4
   5

  because at every iteration we are creating a new function with a new refrence i 
*/

// So Final Solution is Closures