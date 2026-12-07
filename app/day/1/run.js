const test = false;
const type = test ? 'sample' : 'input';
const fs = require('fs');
const data = fs.readFileSync('app/day/1/' + type + '.txt', 'utf8');



function part1(data) {
    //find the 3 most common IDs and multiply them together
     data = data.split('\n').map(Number).sort((a, b) => a - b   );

     var count = [];
     
     for (let i=0; i < data.length; i++){
        const existing = count.find(entry => entry[0] === data[i]);
        if (existing) {
            existing[1] += 1;
        } else {
            count.push([data[i], 1]);
        }
     }

     part2(count);

     count.sort((a, b) => b[1] - a[1]);
     var result = count[0][0] * count[1][0] * count[2][0];
     return result;

}

function part2(count){
    //3 least common
    console.log(count);
    count.sort((a, b) => a[1] - b[1]);
    var result = count[0][0] * count[1][0] * count[2][0];
    
    console.log('Part 2: ' + result);
}

console.log('Part 1: ' + part1(data)); 
//console.log('Part 2: ' + part2(data)); 