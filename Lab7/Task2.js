const array = [1, 2, 3, 4, 5, 6, 7];
const array2 = ['Kiev', 'London', 'Rome', 'Berlin'];


function removeElements(array, ...items){
    for (let item of items){
        const index = array.indexOf(item);
        if (index !== -1) {
            array.splice(index, 1);
        }
    }
}

removeElements(array, 5, 1, 6);
console.log(array);

removeElements(array2, 'Rome', 'Minsk', 'Kiev');
console.log(array2);