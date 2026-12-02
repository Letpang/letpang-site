#!/bin/bash
cd "$(dirname "$0")" || exit 1
git add app/version.json/data.json
git commit -m "Add Younggwibang Android entry to the app version gate" 2>&1 | tee 홈페이지_일어팝_커밋푸쉬.log
git push 2>&1 | tee -a 홈페이지_일어팝_커밋푸쉬.log
echo
echo "끝났어요. 이 창은 닫아도 돼요."
read -n 1
