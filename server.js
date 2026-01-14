const express = require("express");
const fs = require("fs");
const dirfile = "dir.txt";
let filesize = fs.statSync(dirfile).size;
let buf = new Buffer.alloc(filesize);
fs.open(dirfile, "r+", (err, fd) => {
  if (err) {
    console.log(`error code : ${err.code}  /n message : ${err.message}`);
  } else {
    console.log(`file ${fd} successfully opened!`);
    fs.read(fd, buf, 0, filesize, 0, (err, bytes) => {
      if (err) {
        console.log(err.message);
      } else {
        console.log(`bytes : ${bytes}`);
        console.log(`content :  ${buf.toString()}`);
      }
    });

    fs.close(fd,(err)=>{
console.log("file closed")
    })
  }
});
