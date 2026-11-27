const array1 = [5, -3, 10, 8, 0];
const array2 = [0, 10];

const array3 = ['London', 'Kiev'];
const array4 = ['Kiev', 'Odessa', 'Boston'];

function difference(arr1, arr2) {
    return arr1.filter(item => !arr2.includes(item));
}


const result = difference(array1, array2);
console.log(result);

const result2 = difference(array3, array4);
console.log(result2);