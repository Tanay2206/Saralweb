/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  // Your code here
  // BASE CASE
  if (!Array.isArray(ranges) || ranges.length === 0) {
    return [];
  }

  // STEP 1: Firstly, We will Sort ranges by their start time
  ranges.sort((a, b) => a[0] - b[0]);

  const merged = [];
  let [currentStart, currentEnd] = ranges[0];

  // STEP 2: Secondly, We will Iterate each range Using For Loop
  for (let i = 1; i < ranges.length; i++) {
    const [nextStart, nextEnd] = ranges[i];

    if (nextStart <= currentEnd + threshold) {
      currentEnd = Math.max(currentEnd, nextEnd);
    } else {
      merged.push([currentStart, currentEnd]);
      currentStart = nextStart;
      currentEnd = nextEnd;
    }
  }

  // STEP 3: Thirdly, We will Push the final merged range
  merged.push([currentStart, currentEnd]);
  return merged;
};

module.exports = {
  mergeTimeRanges,
};
