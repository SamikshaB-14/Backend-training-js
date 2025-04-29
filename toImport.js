import {cube, foo, graph} from "./toExport.js";

graph.options = {
    color: "blue",
    width: "3px",
};

graph.draw();
console.log(cube(3));
console.log(foo);