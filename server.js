
const http = require("http")
const url = require("url")




const server = http.createServer((req, res) => {
    const pathname = req.url
    if(pathname == "/shirt"){
        res.end("shirt wala page")
    } else if(pathname == "/shoe"){
        res.end("shoe wala page")
    }else {
     console.log("something went wrong!")   
    }
res.end("server is running -->")
})



server.listen(8000, "127.0.0.1", ()=>{
    console.log("server is listening!")
})