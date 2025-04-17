function add(a, b) {
    return a+b;
}

function sub(a, b) {
    return a-b;
}

// module.exports = { // it's one way to export
//     add,
//     sub
// };

// another way to export function is
exports.div = (a, b) => a/b;

