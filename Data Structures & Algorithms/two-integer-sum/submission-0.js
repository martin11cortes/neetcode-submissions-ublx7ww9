class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const hash = new Map();
        for (let i = 0; i < nums.length; i++) {
            const complement = target - nums[i];
            if (hash.has(complement)) {
                return [hash.get(complement), i];
            }
            hash.set(nums[i], i);
        }
    }
}
