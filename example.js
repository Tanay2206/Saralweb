const { mergeTimeRanges } = require("./index");
const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500],
];
const threshold = 200;

// const ranges = [
//   [0, 10],
//   [15, 20],
//   [25, 30],
// ];
// const threshold = 4;

// const ranges = [
//   [0, 10],
//   [12, 15],
//   [17, 25],
//   [27, 35],
// ];
// const threshold = 3;

console.log(mergeTimeRanges(ranges, threshold));
