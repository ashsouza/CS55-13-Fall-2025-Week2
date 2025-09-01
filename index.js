// CSS-13-Fall-2025-Week02

// use http package (shared code) from node.js

let ashhttp = require("http");

// load core file system module (fs), using js promises, not callbacks
const fs = require("fs").promises;

// create a function to respond to http requests 
const serverListener = function ( ashrequest, ashresponse ) {
        console.log ( ashrequest.url );

    
        if (ashrequest.url === '/') {
            // check request url, if root, return html file
            fs.readFile(__dirname + "/index.html").then (
                    contents => {
                        // set header
                        ashresponse.setHeader("Content-Type", "text/html; charset=UTF-8" );
                        // return 200 ok http status code
                        ashresponse.writeHead(200);
                        // send back file contents and close response
                        ashresponse.end(contents);
                    }
                );
        } else {
           // if request url not root, returns json
           fs.readFile(__dirname + "/list.json")
           .then(
                 contents => {
                        // set header
                        ashresponse.setHeader("Content-Type", "application/json; charset=UTF-8" );
                        // return 200 ok http status code
                        ashresponse.writeHead(200);
                        // send back file contents and close response
                        ashresponse.end(contents);
                    }
           );
        }

     
    };

// use http package createServer
// runs a web server, local response/web activity 

let myserver = ashhttp.createServer(
    serverListener
);

// then ask http to start listening on a tcp port for http requests
// http://127.0.0.1:8080/
myserver.listen(8080, "127.0.0.1");