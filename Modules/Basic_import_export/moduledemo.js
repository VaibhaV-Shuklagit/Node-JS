// lets export some modules or packages

// const math = require("./mathsfunc.js") // one to recieve

// const {add, sub} = require("./mathsfunc.js") // second way to deconstruct the object which is recieving the module

import {add, sub} from "./mathsfunc.js";

console.log("Add 2 & 3 : ", sub(2, 3));

// "./blahblah" --> ./ indicates the module that is being is not inbuilt and located somewhere in the directory
// for inbuilt packages and modules we don't use ./ before writing package names 