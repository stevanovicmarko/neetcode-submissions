class Solution {
    /**
     * @param {number[][]} isConnected
     * @return {number}
     */
    findCircleNum(isConnected: number[][]): number {
        const visited: boolean[] = Array(isConnected.length).fill(false);

        function dfs (currentCity: number) {
            visited[currentCity] = true;

            for (let neighborCity = 0; neighborCity < isConnected.length; neighborCity++) {
                // Visit unvisited neighbors that are directly connected
                if (!visited[neighborCity] && isConnected[currentCity][neighborCity] === 1) {
                    dfs(neighborCity);
                }
            }
        };

        let result = 0;

        for (let city = 0; city < isConnected.length; city++) {
            if (!visited[city]) {
                dfs(city);
                result++;
            }
        }

        return result;
    }
}
