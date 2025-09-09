const fs = require("fs/promises");

async function filePractice() {
    try {
        const file = "index.txt";
        const content = "Hello welcome to the node code";

        console.log("Start!");

        await fs.writeFile(file,content,"utf-8");
        console.log("File written successfully.");

        await fs.appendFile(file, " Just practice node.js to become fullstack","utf-8");
        console.log("Appended successfully.");

        const data =await fs.readFile(file,"utf-8");
        console.log("File Content!");
        console.log(data);
        console.log("end!");
    } catch(err){
        console.log("Error :",err);
    }
}
filePractice();