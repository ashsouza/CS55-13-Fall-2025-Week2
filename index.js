// CSS-13-Fall-2025-Week02

// use http package (shared code) from node.js

let myhttp = require("http");

// load core file system module (fs), using js promises, not callbacks
const fs = require("fs").promises;

// create a function to respond to http requests 
const requestListener = function ( myrequest, myresponse ) {
        console.log ( myrequest.url );

    
        if (myrequest.url === '/') {
            // check request url, if root, return html file
            fs.readFile(__dirname + "/page.html").then (
                    contents => {
                        // set header
                        myresponse.setHeader("Content-Type", "text/html; charset=UTF-8" );
                        // return 200 ok http status code
                        myresponse.writeHead(200);
                        // send back file contents and close response
                        myresponse.end(contents);
                    }
                );
        } else {
           // if request url not root, returns json
           fs.readFile(__dirname + "/data.json")
           .then(
                 contents => {
                        // set header
                        myresponse.setHeader("Content-Type", "application/json; charset=UTF-8" );
                        // return 200 ok http status code
                        myresponse.writeHead(200);
                        // send back file contents and close response
                        myresponse.end(contents);
                    }
           );
        }

     
    };

// use http package createServer
// runs a web server, local response/web activity 

let myserver = myhttp.createServer(
    requestListener
);

// then ask http to start listening on a tcp port for http requests
// http://127.0.0.1:8080/
myserver.listen(8080, "127.0.0.1");