import {readConfig, setUser } from "./config.js";

function main() {
    setUser('Stevie TV');
    const config = readConfig();
    console.log(config);
}

main();