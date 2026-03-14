/* jsonmask - A simple utility to mask sensitive information in JSON files. 
   copyright (c) serishema / Hyperspace System 2026
   MIT license - you may do as you wish with this.
     
    this is a quick tool for anonymizing JSON data.
    It replaces all string data with *, sets all numeric data to 0 
    and all boolean data to false.

    It was created to help collaborate with others on understanding 
    the structure of the exported data of DID/OSDD management apps
    without sharing any data about your system. 
    It preserves the *structure* of the JSON without revealing any
    of the data.

    basic errors like file not found are not handled.
    this a throw away script, not a production ready tool.
    circular references will cause an infinite loop. 
*** How to run *** 
1. make sure that node.js is installed
2. node index.js input.json output.json
*/
import * as fs from 'node:fs';
import * as path from 'node:path';

export function maskJson(value) {
  if (typeof value === 'string') {
    return '*';
  }
  if (typeof value === 'number') {
    return 0;
  }
  if (typeof value === 'boolean') {
    return false;
  }
  if (value === null || value === undefined) {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(maskJson);
  }
  if (typeof value === 'object') {
    const out = {};
    for (const [key, val] of Object.entries(value)) {
      if (typeof val === 'function') {
        continue;
      }
      out[key] = maskJson(val);
    }
    return out;
  }
  return value;
}

// Example usage and quick self-test when run directly:
  const sample = {
    name: 'Alice',
    age: 30,
    nested: {
      email: 'alice@example.com',
      score: 98,
      tags: ['admin', 'user'],
      fn: () => 'ignored'
    },
    list: [1, 'two', {x: 'y', z: 3}],
    none: null,
    undef: undefined
  };

if (process.argv.length < 3) {
    console.log('Usage: node index.js <input.json> <output.json>');
    process.exit(1);
}

var input = fs.readFileSync(process.argv[2], 'utf-8');
var json = JSON.parse(input);
var masked = maskJson(json);

fs.writeFileSync(process.argv[3], JSON.stringify(masked, null, 2));
