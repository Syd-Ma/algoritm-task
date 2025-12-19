function twoSum(nums: number[], target: number): number {
    const map = new Map<number, number>();

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];

        if (map.has(complement)) {
            return [map.get(complement)!, i]
        }

        map.set(nums[i], i);
    }
    return [];
}

function testTwoSum(nums: number[], target: number, expected: number[]) {
    const result = twoSum(nums, target);
    console.log(
        JSON.stringify(result) === JSON.stringify(expected)
            ? "PASS"
            : `FAIL → got ${result}, expected ${expected}`
    );
}

testTwoSum([2, 7, 11, 15], 9, [0, 1]);
testTwoSum([3, 2, 4], 6, [1, 2]);
testTwoSum([3, 3], 6, [0, 1]);
