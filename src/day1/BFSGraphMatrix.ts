export default function bfs(
    graph: WeightedAdjacencyMatrix, 
    source: number, 
    needle: number): number[] | null {
    // setting up a graph traversal 
    //Initialize a seen array with all false values 
    // and a previous array with all values set to -1. 
    // Mark the source node as seen in the seen array 
    // and add it to the queue to begin traversal.
    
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
    // meaning it won't add the source.
    //When the previous node is -1, it means the current node 
    //is the source node, and the path reconstruction is complete.
    while (prev[curr] !== -1) {
        out.push(curr);
        curr = prev[curr];
    }
    if (out.length) {
        return [source].concat(out.reverse());
    }
    return null;
}