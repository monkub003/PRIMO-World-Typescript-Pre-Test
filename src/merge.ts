// Main
function merge(
    collection_1: number[],
    collection_2: number[],
    collection_3: number[]
): number[] {

    const result: number[] = [];

    for (let i = 0; i < collection_1.length; i++) {
    result.push(collection_1[i]);
    }

    for (let i = 0; i < collection_2.length; i++) {
    result.push(collection_2[i]);
    }

    for (let i = collection_3.length - 1; i >= 0; i--) {
    result.push(collection_3[i]);
    }

    for (let i = 0; i < result.length; i++) {
        for (let j = i + 1; j < result.length; j++) {
            if (result[i] > result[j]) {
                const temp = result[i];
                result[i] = result[j];
                result[j] = temp;
            }
        }
    }

    return result;
}

// Unit Test
function isEqual(a: number[], b: number[]) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

function test() {
    console.log('Test 1');
    const result1 = merge([1, 3, 5], [2, 4, 6], [9, 7, 5]);
    console.log('Expected: [1, 2, 3, 4, 5, 5, 6, 7, 9]');
    console.log('Result:', result1);
    if (isEqual(result1, [1, 2, 3, 4, 5, 5, 6, 7, 9])) {
        console.log('Passed')
    }
    else {
        console.log('Failed')
    }
    console.log('');

    console.log('Test 2');
    const result2 = merge([], [], []);
    console.log('Expected: []');
    console.log('Result:', result2);
    if (isEqual(result2, [])) {
        console.log('Passed')
    }
    else {
        console.log('Failed')
    }
    console.log('');

    console.log('Test 3');
    const result3 = merge([-5, -2], [-3, 0], [3, 1, -1]);
    console.log('Expected: [-5, -3, -2, -1, 0, 1, 3]');
    console.log('Result:', result3);
    if (isEqual(result3, [-5, -3, -2, -1, 0, 1, 3])) {
        console.log('Passed')
    }
    else {
        console.log('Failed')
    }
    console.log('');
}

test();