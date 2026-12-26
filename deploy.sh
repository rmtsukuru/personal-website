#!/bin/bash

#pid=$(ps -a | grep node | cut -f 3 -d " ")
#echo $pid

eval `ssh-agent`
ssh-add ~/.ssh/gilda
git pull
npm i --silent
forever restart server.js

