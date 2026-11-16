import fs from 'fs';

// Sync 
fs.writeFileSync('./test.txt', "Hey There I'm Vaibhav Shukla"); // to create a new file with some input fed in the current directory 

// Async
// fs.writeFile("./test.txt", "Hello World Async", (err) => {}); // it would just overwrite the 'test' file as it already created by above command
// Async write file demands a callback function as well

console.log(fs.readFileSync("./test.txt", "utf-8")); // utf-8 is encoding style

fs.readFile("./test.txt", "utf-8", (error, result) => {
    if(error) console.log("Error Happened");
    else console.log(result);
}); // readfiles Async don't return anything, you cannot store them into some variable like const r = fs.readfiles something like that

fs.appendFileSync('./test.txt', new Date().getDate().toLocaleString());

console.log(fs.readFileSync("./test.txt", "utf-8")); 

fs.cpSync("./test.txt", "./copy.txt");

console.log(fs.readFileSync("./copy.txt", "utf-8")); // to copy a file into some other file 

// fs.unlinkSync("./copy.txt"); // to delete a file

// fs.mkdirSync("my-docs/a", {recursive: true}); // will create a directory my docs and then a deirectory a into my docs

