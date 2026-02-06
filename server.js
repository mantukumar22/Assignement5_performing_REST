// import http
const http = require('http');
const fs = require('fs').promises;
const path = require ('path');


// creating a simple web server 
const webserver = http.createServer(async(req, res) => {

    let filepath;

    if(req.url ==='/'){
        filepath = path.join(__dirname, 'pages', 'serverhome.html')
        await servefile(res, filepath);
    }
    if(req.url ==='/home'){
        filepath = path.join(__dirname, 'pages', 'home.html')
        await servefile(res, filepath);
    } else if(req.url ==='/about'){
        filepath = path.join(__dirname, 'pages', 'about.html')
        await servefile(res, filepath);
    }else if(req.url ==='/contact'){
        filepath = path.join(__dirname, 'pages', 'contact.html')
        await servefile(res, filepath);
    }else {
        filepath = path.join(__dirname, 'pages', '404error.html')
        await servefile(res, filepath);
    }
    });

async function servefile(res, filepath, statusCode = 200){
    const data = await fs.readFile(filepath);
    res.writeHead(statusCode, {'Content-Type' : 'text/html'});
    res.end(data);
}

const PORT = 3000;
webserver.listen(PORT, () => {
    console.log(`Webserver running on Port http://localhost:${PORT}`)
});