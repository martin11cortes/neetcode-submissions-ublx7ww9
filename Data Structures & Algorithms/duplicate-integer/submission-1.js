class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        for (let i = 0; i < nums.length; i++) {
            const el = nums[i];
            for (let j = i + 1; j < nums.length; j++) {
                const el2 = nums[j];
                if (el === el2) {
                    return true;
                }
            }
        }
        return false;
    }
}
