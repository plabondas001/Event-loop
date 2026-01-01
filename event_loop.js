function a () {
    b()
    console.log('a');
    
}
function b () {
    c()
    console.log('b');
    
}

setTimeout(() => {
    console.log('timeout 3');
    
}, 3000);
setTimeout(() => {
    console.log('timeout 2');
    
}, 2000);

function c () {
    d()
    console.log('c');
    
}
function d () {
    console.log('d');
    
}

a()