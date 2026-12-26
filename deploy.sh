#!/bin/sh

#pid=$(ps -a | grep node | cut -f 3 -d " ")
#echo $pid

git pull
npm i
forever restart server.js

