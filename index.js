console.log("working!");



let knightPosition = [1,0];

function validMoves ([x,y]) {

    const possibleMoves = [
    [x+2,y+1],
    [x+2,y-1],
    [x+1,y+2],
    [x+1,y-2],
    [x-2,y+1],
    [x-2,y-1],
    [x-1,y+2],
    [x-1,y-2], 
    ];

    console.dir(possibleMoves);
        
    const result = possibleMoves.filter(element => (
        (element[0] >= 0) && (element[1] >= 0) 
        && (element[0] <= 7) && (element[1] <= 7)
    ));

    return result;
}

console.dir (validMoves(knightPosition));


function knightMoves (start, target) {

if (start[0] === target[0] && start[1] === target[1]) {
    return ('we are in a target square already')
}
let parent = null;
let queue = [];
queue.push (new Step(null,start));

while (queue.length !== 0) {
    if (queue[0].coordinates[0] === target[0] && queue[0].coordinates[1] === target[1]) {
        console.log ("Destination reached !");
        return queue[0];
        } else {
            parent = queue.shift();
            let next = validMoves(parent);
            next.forEach ((coordinates) => {
                queue.push(new Step(parent, coordinates));
            })
            
        }
}





let nextSteps = validMoves(start);
nextSteps.forEach ((step) => {
    new Step (parent,step)
})

while (nextSteps.length !== 0) {
    if (nextSteps[0][0] === target[0] && nextSteps[0][1] === target[1]) {
        return ("Destination reached !")
    } else {
        new Step
    }
}
}

class Step {
    constructor (parent,coordinates) {
        this.parent = parent;
        this.coordinates = coordinates;
    }
}