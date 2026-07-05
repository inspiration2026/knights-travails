class Step {
    constructor (parent,coordinates) {
        this.parent = parent || null;
        this.coordinates = coordinates;  
    }
}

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

        
    const result = possibleMoves.filter(element => (
        (element[0] >= 0) && (element[1] >= 0) 
        && (element[0] <= 7) && (element[1] <= 7)
    ));

    return result;
}

function knightMoves (start, target) {

    if (start[0] === target[0] && start[1] === target[1]) {
        return ('we are in a target square already')
    }
    let queue = [];
    let found = null;
    let visited = new Set();
    visited.add(`${start[0]},${start[1]}`);
    let current = null;
    let next = null
    queue.push (new Step(null,start));

        while (queue.length !== 0) {
            current = queue.shift();
            next = validMoves(current.coordinates);

            next.forEach ((coordinates) => {
                
                let lastSquare = current.parent;

                if (coordinates[0] === target[0] && coordinates[1] === target[1]) {
                    found = current;
                } else if (!visited.has(`${coordinates[0]},${coordinates[1]}`)) {
                            visited.add(`${coordinates[0]},${coordinates[1]}`);
                            queue.push(new Step(current, coordinates));
                    }
                
            })

            if (found) break;
                
        }

    if (found) {
        const path = getThePath(found);
        console.log(`You made it in ${path.length - 1} moves!  Here's your path:`);
        path.forEach(pos => console.log(pos));
        return;
    }

    function getThePath (node) {

        let path = [];
        let currentStep = node;  

        while (currentStep !== null) {
            path.push(currentStep.coordinates);
            currentStep = currentStep.parent;
        }

        path = path.reverse();
        path.push(target);

        return path;
    }

    console.log ('No possible path to the target!')
}

let knightPosition = [0,0];
let target = [7,7];
const correctPath = knightMoves(knightPosition,target);