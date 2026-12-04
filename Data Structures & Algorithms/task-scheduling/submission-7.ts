class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks: string[], n: number): number {
        const frequencyMap = new Map<string, number>();

        for (const task of tasks) {
            if (!frequencyMap.has(task)) {
                frequencyMap.set(task, 1);
            } else {
                frequencyMap.set(task, frequencyMap.get(task) + 1);
            }
        }
        let highestFreq = 0;

        for (const frequency of frequencyMap.values()) {
            highestFreq = Math.max(highestFreq, frequency);
        }

        let repetitionCount = 0;
        for (const frequency of frequencyMap.values()) {
            if (frequency == highestFreq) {
                repetitionCount++;
            }
        }
        const skeleton = (n + 1) * (highestFreq - 1) + repetitionCount;
        const idleSlots = Math.max(0, skeleton - tasks.length);

        return tasks.length + idleSlots;
    }
}
