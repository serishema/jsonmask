# maskjson 

this is a quick tool for anonymizing JSON data.
It replaces all string data with *, sets all numeric data to 0 
and all boolean data to false.

It was created to help collaborate with others on understanding the structure of the exported data of DID/OSDD management apps
without sharing any data about your system. 
It preserves the *structure* of the JSON without revealing any
of the data

## How to run
1. clone the repo
2. make sure that node.js is installed
3. `node index.js input.json output.json`
