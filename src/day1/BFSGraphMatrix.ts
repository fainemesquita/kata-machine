export default function bfs(graph: WeightedAdjacencyMatrix, source: number, needle: number): number[] | null {
    const seen = new Array(graph.length).fill(false);
    const prev = new Array(graph.length).fill(-1);

    seen[source] = true;
    const q: number[] = [source];

    do {
        const curr = q.shift() as number;
        if (curr === needle) {
            break;
        }
        const adjacencies = graph[curr];
        for (let i=0; i < adjacencies.length; ++i) {
            if (adjacencies[i] === 0) {
                continue;
            }
            if (seen[i]) {
                continue;
            }

            seen[i] = true;
            prev[i] = curr;
            q.push(i);
        }
        seen[curr] = true;
    } while (q.length);

    //build it backwards
    let curr = needle;
    const out: number[] = [];

    //stay in the loop until we find a point without a parent
    // if it has no needle, it will be -1 from the start,
    // and imediatelly stop and return out and an empty array
    // meaning it won't add the source
    while (prev[curr] !== -1) {
        out.push(curr);
        curr = prev[curr];
    }
    if (out.length) {
        return [source].concat(out.reverse());
    }
    return null;
}