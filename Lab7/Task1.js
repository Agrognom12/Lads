const array = [1, 2, 3, 4, 5, 6, 7];
const array2 = ['Kiev', 'London', 'Rome', 'Berlin'];

function removeElement(array, item){
    const index = array.indexOf(item);
    if (index !== -1) {
        array.splice(index, 1);
    }
}

removeElement(array, 5);
console.log(array);

removeElement(array2, 'Rome');
removeElement(array2, 'Minsk');
console.log(array2);