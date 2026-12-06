// for of loop
// [{},{},{}] --> Array of objects 

const arr = [1,2,3,4,5]

// for (const val of arr) {
//     console.log(val); 
// }  // for of loop  // works for array,string,loop

// const str = 'Hello World!'
// for(const v of str){
//     console.log(v);
// }

// Maps 

const map = new Map() // unique key value pairs

map.set('IN',"INDIA")
map.set('USA','United States of America')
map.set('FRA','FRANCE')

//console.log(map);

for(const [key,value] of map){
    console.log(key, ':-', value);
}

const myObject = {
    'Game1': 'NFS',
    'Game2': 'Spiderman'
}

// for(const [key,value] of myObject){
//     console.log(key, ':-',value);
// }  ---> This is not iterable on objects 