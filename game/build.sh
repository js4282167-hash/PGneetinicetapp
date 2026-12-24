#!/bin/sh
# Joins the files in game/ into the page the apps use (www/index.html) and a plain copy for the web link (game/index.html)
set -e
cd "$(dirname "$0")"
node super/make.js
cat head.html cards.js mcq.js mcq2.js hard.js bank.js bank-[!u]*.js bank-use.js src.js src2.js fig.js scenes.js app.js gl.js fx.js badge.js relay.js duel.js music.js crate.js shop.js events.js cat.js catmoves.js catvoice.js catlines.js kitty.js photo.js pfp.js fz.js decks.js drift.js super-data.js super.js news.js boot.js ids.js board.js effects.js rounds.js userquiz.js update.js theme.js tabs.js tail.js > index.html
node - <<'JS'
const fs=require('fs'),s=fs.readFileSync('index.html','utf8'),at='</head><body>';
if(s.split(at).length!==2)throw Error('head.html must hold </head><body> exactly once');
fs.writeFileSync('../www/index.html',s.replace(at,()=>fs.readFileSync('app-head.html','utf8').trim()+at));
const v=fs.readFileSync('update.js','utf8').match(/const VER='([\d.]+)'/)[1];fs.writeFileSync('../www/version.json',JSON.stringify({v})+'\n');
JS
