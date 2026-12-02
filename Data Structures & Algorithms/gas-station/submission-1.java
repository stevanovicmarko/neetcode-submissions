class Solution {
    public int canCompleteCircuit(int[] gas, int[] cost) {
        int total = 0;
        int minPrefix = 0;
        int start = 0;

        for (int i = 0; i < gas.length; i++) {
            total += gas[i] - cost[i];

            if (total < minPrefix) {
                minPrefix = total;
                start = i + 1;
            }
        }

        return total >= 0 ? start : -1;
    }
}
