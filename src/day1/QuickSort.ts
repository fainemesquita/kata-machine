function qs(arr: number[], lo: number, hi: number): void {
    if(lo >= hi) {
        return;
    }

    const pivotIdx = partition(arr, lo, hi);

    qs(arr, lo, pivotIdx -1);
    qs(arr, pivotIdx +1, hi);
};

function partition(arr: number[], lo: number, hi: number): number {
    /*The key operation is to move elements less than or equal to 
    the pivot to the left side of the array, creating a weakly sorted subarray 
    with the pivot in the correct position.*/

    const pivot = arr[hi];
    let idx = lo -1;

    for (let i = lo; i< hi; ++i) {
        if (arr[i] <= pivot) {
            idx++;
            const tmp = arr[i];
            arr[i] = arr[idx];
            arr[idx] = tmp;
        }
    }
    // with smaller numbers weakly sorted before the pivot, 
    // place the pivot value in the next index after the sorted numbers
    //numbers after the pivot are not sorted
    idx++;
    arr[hi] = arr[idx];
    arr[idx] = pivot;

    return idx;
}


export default function quick_sort(arr: number[]): void {
    qs(arr, 0, arr.length -1);
}

/*
NOTES:

The two primary functions are the partition function 
(which creates the pivot index and moves elements), and the QuickSort function
(which performs recursive sorting using the partition result).

The base case is when the low index is greater than or equal 
to the high index, at which point the recursion stops and 
no further sorting is needed.

How does QuickSort handle sorting subarrays after partitioning?
QuickSort recursively calls itself on the subarrays to the left 
and right of the pivot, excluding the pivot index, using a divide and conquer strategy.

A common approach is to select the pivot as the last element of the current subarray being sorted.
*/