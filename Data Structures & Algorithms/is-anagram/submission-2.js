class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (t.length !== s.length) {
            return false;
        }
        const s1 = [...t].sort();
        const s2 = [...s].sort();
        for (let i = 0; i < s1.length; i++) {
            if (s1[i] !== s2[i]) return false;
        }
        return true;
    }
}
