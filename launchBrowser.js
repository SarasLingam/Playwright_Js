function launchBrowser(){
    let browserName = "chrome"
    switch(browserName){
        case "chrome": 
            console.log("launch Chrome browser")
            break;
        case "edge": 
            console.log("launch Edge browser")
            break;
        case "mozila": 
            console.log("launch FireFox browser")
            break;
        default:
            console.log("Launch configured browser only")
        
    }
}

launchBrowser()