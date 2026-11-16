import Https from 'http'; // 'http' is an inbuilt package module
import fs from 'fs';
import url from 'url'; // URL --> Uniform Resource Locator (unique reference given to locate IP addresses of servers)


// https --> Hypertext Transfer Protocol Secure is the secure version of HTTP,
// which is the standard protocol sending data between a web broswer and a website server

// https://www.vaibhavshukla.dev/ // www.vaibhavshukla.dev --> domain name

// https://www.vaibhavshukla.dev/search // /search --> is pathname
// (if there's nothing witten after first slash it is assumed to be homepage)

// https://www.vaibhavshukla.dev/search?search_query=vaibhav+shukla&id=1 // here search_query and id is query parameters
// we cannot give spaces in URL so we use '+' in place of a space

const myServer = Https.createServer((req, res) => {
    if(req.url === "/favicon.ico") return res.end(); // it gets created everytime by defualt when someones loads at server
    
    const log = `${Date().toLocaleString()}: ${req.url} New Req Received\n`;
    const myUrl = url.parse(req.url, true); // parsing is important to get query parameters as objects and later using them 
    console.log(myUrl);

    fs.appendFile('log.txt', log, () => {
        switch(myUrl.pathname)
        {
            case '/': res.end("HomePage"); // this will be shown to client
            break;

            case "/about":
            const username = myUrl.query.myname;
            res.end(`${username}`);
            res.end("About Page");
            break;
            
            case '/search':
                const search = myUrl.query.search_query;
                res.end(`Here are your results for ${search.toLocaleString()}`);
            break;
            
            default: res.end("404 Page Not Found"); 
        }
    }); // to keep a log about the information and requests from the client 
    
    console.log("New Req Recieved"); // this will be shown to us

}); // this creates a server now we have to pass a callback function to listen the requests from client side

myServer.listen(8000, () => { 
    
    console.log("Sever Started !!"); // callback was optional (Just to check)

}) // 8000 is the port on which this server is running

