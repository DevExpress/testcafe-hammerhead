#!/usr/bin/env bash

mkdir ../testcafe
cd ../testcafe
git clone https://github.com/DevExpress/testcafe .

npm ci --loglevel error
rm -rf node_modules/testcafe-hammerhead
ln -s ../../testcafe-hammerhead node_modules/testcafe-hammerhead

npm test
