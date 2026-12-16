class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses: number, prerequisites: number[][]): boolean {
        const adjacencyList: number[][] = Array.from({ length: numCourses }, () => []);
        const incomingEdgeCount = new Array<number>(numCourses).fill(0);

        
        for (const [course, prereq] of prerequisites) {
            adjacencyList[prereq].push(course);
            incomingEdgeCount[course]++;
        }

        const queue: number[] = [];
        for (let i = 0; i < numCourses; i++) {
            if (incomingEdgeCount[i] === 0) {
                queue.push(i);
            }
        }

        let completed = 0;
        let head = 0;

        while (head < queue.length) {
            const curr = queue[head++];
            completed++;

            for (const next of adjacencyList[curr]) {
                incomingEdgeCount[next]--;
                if (incomingEdgeCount[next] === 0) {
                    queue.push(next);
                }
            }
        }

        return completed === numCourses;
    }
}
