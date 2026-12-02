// Sum of Squares 8kyu 12/1/26

function squareSum(numbers){
  let sumOfSquares = 0;
  for (let i = 0; i < numbers.length; i++){
    sumOfSquares = sumOfSquares + (numbers[i] * numbers[i]);
  }
  return sumOfSquares;
}

//Complete the square sum function so that it squares each number passed into it and then sums the results together.

// For example, for [1, 2, 2] it should return 9 because 
// 1 squared plus 2 squared plus 2 squared = 9

//
