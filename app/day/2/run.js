const test = false;
const type = test ? 'sample' : 'input';
const fs = require('fs');
const data = fs.readFileSync('./' + type + '.txt', 'utf8');

var set = 'roygbv';

function part1(data){
    //starting at r, count how many steps to get to the next colour in the sequence
    //test: obbvb
    var total = 0;

    let position = 0;
    
    for (const c of data){
        const target = set.indexOf(c);
        let moves = target - position;
        if (moves <= 0) {moves = moves + 6};
        total = total + moves;
        position = target;

    }

    return total;
}

function part2(data){
    if(test){data = 'rybryb'};
    var counted = {};
    let total = 0;
    let position = 0;

    for (const c of data){
        console.log(c);
        if(counted[c]){
            counted[c] = counted[c] + 1;
        } else {
            counted[c] = 1;
        }
    }

    for (let turn = 0; turn < data.length; turn++){
        let target = position;

        while(!counted[set[target]]){
            if (target <=0) {target = target + 6}
            target = target - 1;
        }

        counted[set[target]] = counted[set[target]] - 1;

        let moves = target - position;
        if (moves <= 0) {moves = moves + 6};
        total = total + moves;
        position = target;

    }

    console.log(counted);
    return total;

}

console.log("part1 total: ",part1(data));
console.log("part2 total: ",part2(data));