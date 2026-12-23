// Background art: five or more minimal pictures for each subject. Every picture is one motif, drawn in a -100..100 box in three colours:
// @W light, @A accent, @K dark. The words beside it pick the picture that fits the question on screen.
const ART=(()=>{
const c=(x,y,r,f='@W')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,o=(x,y,r,s='@W',w=8)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${s}" stroke-width="${w}"/>`;
const e=(x,y,a,b,f='@W',t=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${t?` transform="rotate(${t} ${x} ${y})"`:''}/>`;
const r=(x,y,w,h,q,f='@W')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
const p=(d,f='@W')=>`<path d="${d}" fill="${f}"/>`,l=(d,s='@W',w=8)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const t=(a,b)=>`<g transform="rotate(${a})">${b}</g>`,round=(n,f)=>Array.from({length:n},(_,i)=>t(i*360/n,f(i))).join('');
const HEART='M0 78C-120 -4 -78 -84 -32 -76Q-8 -72 0 -46Q8 -72 32 -76C78 -84 120 -4 0 78Z',DROP='M0 -88C38 -34 58 -6 58 26A58 58 0 0 1 -58 26C-58 -6 -38 -34 0 -88Z';
const LUNG='M-14 -34C-52 -70 -88 6 -84 62Q-80 84 -54 72Q-14 60 -14 36Z',lungs=(f,k)=>p(LUNG,f)+`<g transform="scale(-1 1)">${p(LUNG,f)}</g>`+l('M0 -88V-34M0 -34L-34 0M0 -34L34 0',k,9);
const BONE=(f='@W')=>r(-66,-13,132,26,8,f)+c(-68,-16,20,f)+c(-68,16,20,f)+c(68,-16,20,f)+c(68,16,20,f);
const KID='M22 -78C-52 -92 -74 -30 -62 18C-52 76 8 92 28 58C40 34 2 26 4 0C6 -24 44 -30 44 -52Q42 -72 22 -78Z';
const BRAIN='M0 -62C-22 -88 -60 -72 -62 -46C-92 -38 -92 0 -74 12C-82 44 -48 68 -26 58C-18 74 -4 72 0 60C4 72 18 74 26 58C48 68 82 44 74 12C92 0 92 -38 62 -46C60 -72 22 -88 0 -62Z';
const helix=()=>{let a='',b='',h='';for(let y=-90;y<=90;y+=6){const x=Math.round(Math.sin(y/29)*40);a+=(a?'L':'M')+x+' '+y;b+=(b?'L':'M')+-x+' '+y;if(y%18===0&&Math.abs(x)>9)h+=l(`M${x} ${y}H${-x}`,'@A',6)}return h+l(a,'@W',10)+l(b,'@W',10)};
const spiral=(k,n,s,w)=>{let d='';for(let q=0;q<n;q+=.25)d+=(d?'L':'M')+(Math.cos(q)*q*k).toFixed(1)+' '+(Math.sin(q)*q*k).toFixed(1);return l(d,s,w)};
const spine=[-72,-36,0,36,72].map(y=>r(-26,y-13,52,26,8)+l(`M-28 ${y}L-54 ${y+8}M28 ${y}L54 ${y+8}`,'@A',9)).join('');
const PERSON=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})">${c(0,-34,24,f)}${p('M-42 50V28A42 34 0 0 1 42 28V50Z',f)}</g>`;
return{
Anaesthesia:[['#12343b','#2f7f86','#e6f7f5','#7be0c3'],
 ['mask|oxygen|airway|ventilat|hypox',p('M0 -84C44 -70 66 16 54 52Q0 84 -54 52C-66 16 -44 -70 0 -84Z')+p('M0 -56C26 -44 40 14 34 36Q0 54 -34 36C-40 14 -26 -44 0 -56Z','@A')+c(0,4,15,'@K')+l('M-56 40L-96 28M56 40L96 28','@A',8)],
 ['inject|block|spinal|epidural|lignocaine|bupivacaine|propofol|ketamine|local',t(45,r(-22,-46,44,92,8)+r(-12,-4,24,42,3,'@A')+r(-34,-62,68,14,6)+r(-6,-92,12,34,3)+l('M0 46V96','@W',6))],
 ['monitor|ecg|bis|capnogra|pulse|depth|awareness',r(-88,-62,176,116,18)+r(-74,-48,148,88,8,'@K')+l('M-62 0H-28L-14 -30L4 28L16 0H62','@A',8)+r(-34,66,68,12,6)],
 ['tube|intubat|laryngo|mallampati|cuff|lma',l('M-58 -80C-58 30 -20 70 62 70','@W',22)+l('M-58 -80C-58 30 -20 70 62 70','@K',7)+e(30,66,26,20,'@A',-8)+r(-78,-96,40,22,6,'@A')],
 ['cylinder|gas|nitrous|vapori|halothane|sevo|mac|isoflurane|hypertherm',r(-34,-46,68,138,24)+r(-34,-8,68,22,0,'@A')+r(-14,-70,28,28,5,'@A')+r(-30,-86,60,16,7)]],
Pathology:[['#5c1e4a','#c25d8b','#ffe3ec','#ffb0c8'],
 ['cell|necro|apopto|injury|dysplas|metaplas',p('M-10 -86C60 -96 94 -40 84 12C74 72 20 92 -34 80C-92 66 -96 0 -78 -40Q-56 -80 -10 -86Z')+c(8,0,36,'@A')+c(18,-8,11,'@K')],
 ['stain|histolog|biops|microscop|section',l('M-6 -62L28 4','@W',34)+l('M24 -44C76 -10 70 60 6 74','@W',14)+r(-62,72,124,16,8)+r(-52,30,74,12,6,'@A')+l('M-16 -84L-12 -76','@A',26)],
 ['anaemia|anemia|sickle|blood|haemo|hemo|leuk|platelet|thalass',c(-34,-26,48)+c(-34,-26,20,'@A')+p('M20 88C78 68 98 14 74 -32C70 26 48 58 4 70Q0 88 20 88Z','@A')+c(52,-64,22)+c(52,-64,9,'@A')],
 ['tumou?r|carcinom|cancer|neoplas|mitos|oncogene|metasta',c(-36,0,50)+c(36,0,50)+c(-38,0,20,'@A')+c(38,0,20,'@A')+l('M0 -76V-52M0 52V76','@A',8)],
 ['inflam|granulom|macrophage|amyloid|immun|thromb|embol',r(-40,-92,80,184,12)+r(-40,-92,80,42,12,'@A')+c(0,18,28,'@A')+c(6,14,8,'@K')+c(-18,56,7,'@A')]],
Biochemistry:[['#0b3b52','#17938c','#dcfbf3','#ffd166'],
 ['amino|protein|aromatic|tyros|phenyl|benz|glucose|sugar|carbohyd',l('M0 -70L61 -35V35L0 70L-61 35V-35Z','@W',12)+o(0,0,34,'@A',9)],
 ['dna|rna|gene|codon|nucleo|replicat|transcri|mutat|pcr',helix()],
 ['enzyme|km|inhibit|kinase|reaction|test|assay|ph\\b|buffer',p('M-20 -84H20V-28L70 62Q78 86 52 86H-52Q-78 86 -70 62L-20 -28Z')+p('M-40 22H40L62 64Q66 76 52 76H-52Q-66 76 -62 64Z','@A')+r(-32,-94,64,14,7)],
 ['water|lipid|fat|cholest|ketone|acid|vitamin',l('M0 -14L-50 40M0 -14L50 40','@W',14)+c(0,-20,42)+c(-54,46,28,'@A')+c(54,46,28,'@A')],
 ['mitochond|atp|krebs|oxidat|electron|glycoly|cycle|urea',t(-25,r(-92,-50,184,100,50)+l('M-64 -8V-26Q-64 -32 -56 -32Q-48 -32 -48 -24V22Q-48 30 -38 30Q-28 30 -28 22V-24Q-28 -32 -18 -32Q-8 -32 -8 -24V22Q-8 30 2 30Q12 30 12 22V-24Q12 -32 22 -32Q32 -32 32 -24V22Q32 30 42 30Q52 30 52 22V-10','@A',9))]],
Anatomy:[['#3d2b4f','#8a6fa8','#f6eefc','#f3b8a0'],
 ['skull|head|face|crani|foram|mandib|orbit',p('M0 -88C58 -88 82 -46 74 2C70 28 48 30 46 50V74Q46 86 32 86H-32Q-46 86 -46 74V50C-48 30 -70 28 -74 2C-82 -46 -58 -88 0 -88Z')+c(-30,-6,20,'@K')+c(30,-6,20,'@K')+p('M0 14L12 38H-12Z','@K')+l('M-16 64V84M0 64V84M16 64V84','@K',5)],
 ['spin|verteb|back|cord|lumbar|cervical|sacr',spine],
 ['rib|thora|chest|diaphrag|intercost|sternum|breast',r(-9,-78,18,120,8,'@A')+[-58,-30,-2,26].map((y,i)=>l(`M-12 ${y}C${-64-i*7} ${y-22} ${-88-i*3} ${y+16} ${-66+i*3} ${y+44}M12 ${y}C${64+i*7} ${y-22} ${88+i*3} ${y+16} ${66-i*3} ${y+44}`,'@W',11)).join('')],
 ['stomach|abdom|bowel|colon|duoden|liver|periton|artery|gastr',p('M-22 -92H4V-52C10 -72 72 -78 78 -16C84 56 24 92 -26 68Q-48 56 -78 66V38Q-40 30 -22 36C10 40 16 4 -8 -14Q-22 -30 -22 -92Z')+l('M34 -40C52 -16 42 28 12 40','@A',9)],
 ['kidney|ureter|pelvi|bladder|renal|perine|testis|uter',`<g transform="translate(-48 -8) scale(.72)">${p(KID)}</g><g transform="translate(48 -8) scale(-.72 .72)">${p(KID)}</g>`+l('M-30 0C-10 10 -16 50 -8 88M30 0C10 10 16 50 8 88','@A',9)]],
Physiology:[['#1e1b52','#5a55b8','#ecebff','#ffc857'],
 ['nerve|neuro|axon|reflex|sensory|myelin|motor|brain|sleep',round(6,i=>l(`M0 -20V-${i%2?62:78}M0 -${i%2?46:56}L18 -${i%2?70:86}`,'@W',9))+c(0,0,32)+c(0,0,13,'@A')],
 ['potential|depolar|sodium|channel|ecg|cardiac|heart|contract|muscle',l('M-90 40H-46C-28 40 -28 -74 -12 -74C6 -74 2 66 22 66C36 66 38 40 52 40H90','@W',11)+l('M-90 8H90','@A',5)+c(-12,-74,11,'@A')],
 ['renal|gfr|nephron|kidney|urine|tubul|aldoster|adh|water',c(-50,-54,28)+c(-50,-54,13,'@A')+l('M-24 -50C10 -76 24 -20 0 -20C-20 -20 -16 84 4 84C24 84 14 -8 36 -8C62 -8 46 -52 72 -52V88','@W',11)],
 ['lung|respir|ventilat|oxygen|co2|alveol|surfactant|breath|altitude',lungs('@W','@A')],
 ['hormone|insulin|thyroid|synap|receptor|cortisol|gland|gastr|transmit',p('M-52 -92H52V-60C84 -48 78 -10 40 -10H-40C-78 -10 -84 -48 -52 -60Z')+[[-30,-34],[0,-40],[30,-34]].map(([x,y])=>c(x,y,9,'@A')).join('')+c(-20,14,7,'@A')+c(14,20,7,'@A')+p('M-74 46H74V66Q74 88 52 88H-52Q-74 88 -74 66Z')]],
Pharmacology:[['#4a1d78','#b0559f','#fff0fa','#ffd05c'],
 ['oral|antibio|drug of choice|absor|bioavail|capsule',t(-45,p('M0 -36H-54A36 36 0 0 0 -54 36H0Z')+p('M0 -36H54A36 36 0 0 1 54 36H0Z','@A'))],
 ['tablet|dose|aspirin|hypertens|statin|diuretic',c(-22,-18,60)+l('M-60 -18H16','@K',7)+c(50,50,36,'@A')+l('M28 50H72','@K',6)],
 ['drop|syrup|toxic|antidote|poison|overdose|side effect|adverse',r(-46,-20,92,110,18)+r(-46,20,92,44,0,'@A')+r(-26,-44,52,28,6,'@A')+r(-14,-92,28,52,13)],
 ['half|clearance|kinetic|plasma|agonist|antagonist|potency|efficacy|curve|volume',l('M-80 -80V80H84','@W',10)+l('M-66 64C-6 64 -14 -58 72 -60','@A',12)+l('M-14 8V80','@W',5)],
 ['insulin|vaccine|inject|vial|monoclonal|heparin|chemo|cancer',r(-42,-44,84,134,16)+r(-42,4,84,86,16,'@A')+r(-24,-64,48,24,2)+r(-34,-88,68,26,7,'@A')+l('M-22 24V66','@W',7)]],
Microbiology:[['#0d4a3f','#2f9e77','#e4fbef','#ffb27a'],
 ['virus|viral|hiv|hepat|influenza|dengue|rabies|covid|herpes|measles',round(8,()=>l('M0 -50V-78','@W',8)+c(0,-84,9,'@A'))+c(0,0,52)+c(-14,-12,11,'@A')+c(18,14,14,'@A')],
 ['bacill|e\\. ?coli|salmon|rod|gram.negative|clostrid|vibrio|flagell|klebs|pseudo|myco',t(-30,r(-66,-30,112,60,30)+l('M46 0q14 -20 26 0t26 0M46 12q14 -20 26 0','@W',6)+l('M-38 0H16','@A',10))],
 ['cocc|staph|strep|gram.positive|pneumon|neisser|mening|cluster',[[-34,-46],[18,-52],[-60,0],[-8,-4],[46,-6],[-32,44],[22,42],[66,38]].map(([x,y],i)=>c(x,y,27,i%3===1?'@A':'@W')).join('')],
 ['agar|cultur|medium|colon|fung|candida|steril|asperg|stain',o(0,0,82,'@W',12)+c(0,0,66,'@W')+[[-26,-24,15],[22,-30,9],[30,14,19],[-20,26,11],[-42,6,6],[4,46,7]].map(([x,y,z])=>c(x,y,z,'@A')).join('')],
 ['parasit|worm|malaria|plasmod|spiroch|syphil|trepon|lepto|amoeb|filaria|taenia|tapeworm',l('M-88 34C-70 -20 -56 -20 -42 20S-14 62 0 14S28 -42 42 0S72 26 88 -34','@W',17)+c(88,-34,6,'@A')+l('M-60 74H-20M20 74H34','@A',8)]],
'Forensic Medicine':[['#3b2f26','#8f7250','#fbf1dc','#f0b85a'],
 ['identif|fingerprint|dactyl|age|race|sex|stature',[24,42,60,78].map((q,i)=>l(`M${-q} ${50-i*6}V${-4}A${q} ${q*1.05} 0 0 1 ${q} -4V${30+i*8}`,i%2?'@A':'@W',9)).join('')+l('M0 -6V64','@W',9)],
 ['autops|examin|evidence|injur|wound|bruise|lacerat|abras',l('M34 34L84 84','@A',20)+o(-14,-14,58,'@W',14)+l('M-44 -24Q-34 -46 -12 -46','@A',8)],
 ['law|court|ipc|bns|section|consent|witness|crpc|bnss|act\\b|punish|neglig',l('M0 -84V76M-68 -60H68M-34 80H34','@W',10)+p('M-100 14H-36A32 30 0 0 1 -100 14Z','@A')+p('M36 14H100A32 30 0 0 1 36 14Z','@A')+l('M-68 -58L-94 14M-68 -58L-42 14M68 -58L42 14M68 -58L94 14','@W',5)],
 ['gun|bullet|firearm|shot|blast|rifl',t(35,p('M-28 -20C-28 -66 -10 -90 0 -92C10 -90 28 -66 28 -20Z','@A')+r(-28,-12,56,88,4)+r(-34,76,68,14,4))],
 ['death|rigor|livor|time|postmortem|putref|cooling|hang|drown|asphyx|poison',o(0,0,80,'@W',12)+l('M0 -48V0L34 22','@A',12)+c(0,0,9)]],
PSM:[['#0b4a72','#2b94ad','#e5f8fb','#ffc94a'],
 ['popul|community|cohort|census|demograph|fertil|family|health worker|asha',PERSON(-52,14,.95,'@A')+PERSON(52,14,.95,'@A')+PERSON(0,0,1.25,'@W')],
 ['vaccin|immuni|prevent|herd|cold chain|polio|bcg',p('M0 -90L74 -62V0C74 48 38 76 0 92C-38 76 -74 48 -74 0V-62Z')+l('M0 -36V40M-38 2H38','@A',18)],
 ['mean|median|test|sensitiv|specific|p value|study|risk|ratio|incidence|prevalence|statist|odds',r(-76,18,34,66,7)+r(-32,-18,34,102,7,'@A')+r(12,-50,34,134,7)+r(56,-84,34,168,7,'@A')],
 ['house|water|sanit|environment|rural|phc|centre|programme|scheme|village',p('M0 -84L90 -8H66V80H-66V-8H-90Z')+r(-18,26,36,54,6,'@A')+l('M0 -34V2M-18 -16H18','@A',10)],
 ['who|global|epidemic|pandemic|world|outbreak|vector|mosquito|surveil',c(0,0,82)+l('M-82 0H82M0 -82C-50 -40 -50 40 0 82M0 -82C50 -40 50 40 0 82M-70 -42H70M-70 42H70','@A',7)]],
Medicine:[['#7a1730','#d5505f','#fff0ee','#ffc2a8'],
 ['heart|cardi|valve|murmur|mitral|aort|infarct|angina|atrial|ecg|hypertens',p(HEART)+l('M-54 4H-22L-10 -24L8 26L18 4H54','@A',9)],
 ['lung|pneumon|asthma|copd|tubercul|pleur|respir|cough|dyspn|pulmon',lungs('@W','@A')],
 ['blood|anaem|anemia|platelet|leuk|lymphom|myelom|bleed|iron|haem|hemo',p(DROP)+l('M-34 28Q-30 56 -2 58','@A',10)],
 ['kidney|renal|nephr|sodium|potassium|creatin|glomer|acidosis|dialys',p(KID)+l('M14 0C-22 -8 -20 -34 -14 -48M8 6C-20 12 -14 40 -2 52M14 4H64V88','@A',9)],
 ['stroke|seizure|epilep|neuro|parkin|dement|migraine|mening|paraly|weakness|myasthen',p(BRAIN)+l('M0 -50V54M-52 -20Q-30 -28 -26 -8M52 -20Q30 -28 26 -8M-46 24Q-30 14 -22 30M46 24Q30 14 22 30','@A',8)],
 ['exam|sign|diagnos|syndrome|diabet|thyroid|fever|arthrit|liver|hepat',l('M-52 -84V-34A40 40 0 0 0 28 -34V-84M-12 6V30A38 38 0 0 0 64 30V14','@W',11)+c(64,-4,20,'@A')+c(-52,-88,9,'@A')+c(28,-88,9,'@A')]],
Surgery:[['#0c4a45','#2a9a88','#e8fbf6','#f7c873'],
 ['incis|scalpel|operat|resect|excis|surg',t(40,p('M-16 -10V-64Q-14 -94 16 -98V-10Z')+r(-18,-4,36,100,12,'@A')+l('M0 20V70','@W',6))],
 ['scissor|cut|appendic|hernia|gallbladder|chole|bowel|obstruct',l('M-34 -88L26 34M34 -88L-26 34','@W',14)+o(-38,58,24,'@A',12)+o(38,58,24,'@A',12)],
 ['sutur|wound|heal|stitch|anastom|flap|graft|scar',l('M-84 18Q0 -34 84 18','@W',9)+[-56,-28,0,28,56].map(x=>l(`M${x} ${-38+Math.abs(x)*.28}V${22+Math.abs(x)*.28}`,'@A',9)).join('')],
 ['theatre|laparo|endosc|sterile|light|anaesth',p('M-84 14A84 74 0 0 1 84 14Z')+r(-10,-92,20,34,4)+[-46,0,46].map(x=>c(x,16,17,'@A')).join('')+l('M-60 50L-74 84M0 52V90M60 50L74 84','@A',7)],
 ['trauma|bleed|shock|burn|injur|emergen|fluid|gcs|triage',t(-35,r(-92,-32,184,64,32)+r(-32,-32,64,64,0,'@A')+[[-14,-12],[14,-12],[-14,12],[14,12]].map(([x,y])=>c(x,y,5)).join(''))],
 ['breast|thyroid|gland|lump|nodule|parotid|tumou?r|cancer|carcinom',p('M-8 -20C-20 -88 -80 -66 -78 -4C-76 54 -34 74 -14 42Q0 26 14 42C34 74 76 54 78 -4C80 -66 20 -88 8 -20Z')+c(40,6,16,'@A')+l('M0 -88V-34M0 48V88','@A',8)]],
OBG:[['#6b1f55','#cf6f9f','#fff0f7','#ffcf9e'],
 ['ovul|ovary|follic|ivf|infertil|pcos|egg|sperm',c(0,-14,54)+c(0,-14,24,'@A')+[[-72,62,40],[72,62,-40],[0,86,0]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(.8)">${e(0,-8,8,12,'@W')}${l('M0 4q-8 10 0 20t0 18','@W',4)}</g>`).join('')],
 ['uter|fibroid|endometr|cervi|menstr|prolapse|bleed|hyster|menopaus|contracept|iud',p('M-34 -46H34C38 -12 18 6 18 34V84H-18V34C-18 6 -38 -12 -34 -46Z')+l('M-34 -42C-62 -64 -84 -46 -80 -16M34 -42C62 -64 84 -46 80 -16','@W',11)+c(-78,2,16,'@A')+c(78,2,16,'@A')+p('M-14 -30H14L0 12Z','@A')],
 ['fetal|foetal|fetus|foetus|gestation|pregnan|trimester|twin|abort|antenatal',c(0,0,86)+c(16,-30,28,'@A')+p('M0 -12C-50 -18 -56 58 -4 56C32 54 42 28 20 20C40 6 28 -8 0 -12Z','@A')+l('M-22 44Q-50 70 -58 58','@A',7)],
 ['ultraso|scan|placent|previa|abrupt|liquor|doppler|usg',p('M-24 -72H24L88 48A110 90 0 0 1 -88 48Z')+e(0,30,34,24,'@K')+c(8,28,12,'@A')+r(-30,-92,60,20,8,'@A')],
 ['labour|labor|deliver|partogra|caesar|forceps|hcg|pph|hemorrhage|haemorr|breech|test',t(35,r(-26,-92,52,184,22)+r(-13,-52,26,56,10,'@K')+l('M-6 -40V-10M6 -40V-10','@A',6)+r(-26,40,52,52,22,'@A'))]],
Pediatrics:[['#23669e','#6bbbe0','#ffffff','#ffd45c'],
 ['growth|mileston|develop|month|year|age',p('M0 38C-72 0 -66 -92 0 -92S72 0 0 38Z')+p('M-11 50L0 36L11 50Z')+l('M0 50q16 20 0 42','@A',6)+l('M-34 -40Q-30 -64 -10 -70','@A',9)],
 ['autis|behav|adhd|child|toddler|syndrome|down',c(-48,-52,24)+c(48,-52,24)+c(-48,-52,10,'@A')+c(48,-52,10,'@A')+c(0,0,70)+e(0,24,30,23,'@A')+c(-26,-12,7,'@K')+c(26,-12,7,'@K')+e(0,16,10,7,'@K')],
 ['breast|feed|milk|nutrit|malnutr|weight|kwash|maras|vitamin|dehydrat|ors|diarr',r(-38,-34,76,124,20)+r(-38,24,76,66,20,'@A')+r(-44,-56,88,24,8,'@A')+p('M-22 -58C-22 -72 -10 -72 -10 -84A10 10 0 0 1 10 -84C10 -72 22 -72 22 -58Z')],
 ['block|play|school|language|puzzle|learn|cry',r(-76,6,70,70,12)+r(4,6,70,70,12,'@A')+r(-36,-72,70,70,12)+c(0,-37,16,'@A')+p('M-41 24L-22 58H-60Z','@A')+r(24,26,30,30,6)],
 ['newborn|neonat|birth|preterm|apgar|jaund|bilirub|infant|congenital|cyanot|reflex',c(0,-36,46)+c(0,-36,24,'@A')+r(-8,6,16,46,6)+o(0,68,20,'@A',11)]],
Ophthalmology:[['#0f4c63','#2f9aa0','#eefcfa','#f2cf66'],
 ['eye|conjunct|cornea|ulcer|red|trachoma|dry',p('M-96 0Q0 -84 96 0Q0 84 -96 0Z')+c(0,0,36,'@A')+c(0,0,17,'@K')+c(9,-10,6)],
 ['myop|hypermet|glasses|refract|presby|astigm|spectac|squint|ambly',o(-46,0,36,'@W',11)+o(46,0,36,'@W',11)+l('M-12 -6Q0 -18 12 -6M-82 -8L-98 -20M82 -8L98 -20','@A',9)],
 ['lens|cataract|focus|iol|accommod|phaco|optic',e(0,0,24,84)+l('M-94 -40H-24M-94 0H-24M-94 40H-24','@A',7)+l('M24 -40L92 0M24 0H92M24 40L92 0','@A',7)],
 ['vision|acuity|snellen|visual|blind|field|colou?r',r(-66,-90,132,180,16)+l('M20 -66H-20V-14H20M-20 -40H14','@K',11)+l('M-32 18H-12M10 18H30M-36 42H-22M-8 42H8M22 42H36','@A',8)+l('M-30 64H30','@A',4)],
 ['iris|retina|fundus|glaucoma|macul|uve|pupil|diabet|optic|vitreous|pressure|iop',round(20,()=>l('M0 -44V-76','@W',7))+o(0,0,88,'@A',7)+c(0,0,34,'@A')+c(12,-12,8)]],
ENT:[['#6e3318','#c97b45','#fff3e2','#ffd98f'],
 ['ear|otitis|pinna|tympan|mastoid|cholest|perforat|discharge',p('M-50 -14C-54 -96 62 -104 62 -22C62 26 16 22 14 62C12 100 -38 96 -38 60Z')+l('M-24 -18C-24 -60 34 -60 32 -20C30 4 -8 2 -4 38','@A',11)],
 ['cochlea|inner|vertigo|vestib|mening|menière|meniere|labyrinth|hair cell|bppv|nystag',spiral(5,16.5,'@W',15)+spiral(5,16.5,'@A',4)],
 ['tuning|rinne|weber|hearing|deaf|audiom|conduct|sensorineural|sound',l('M-32 -88V-24A32 32 0 0 0 32 -24V-88M0 10V88','@W',15)+l('M-60 -74Q-74 -50 -60 -26M60 -74Q74 -50 60 -26','@A',8)],
 ['nose|nasal|sinus|epistax|polyp|septum|rhin|smell|maxill',p('M6 -90C10 -40 52 14 56 42C58 72 26 66 14 62Q0 82 -22 64C-46 72 -60 44 -36 30C-14 14 -22 -44 -18 -90Z')+e(-20,50,10,6,'@A')+e(28,50,10,6,'@A')],
 ['throat|tonsil|laryn|vocal|voice|pharyn|trache|adenoid|tongue|swallow|strid',p('M0 -84C70 -84 88 -30 82 14C76 66 40 86 0 86S-76 66 -82 14C-88 -30 -70 -84 0 -84Z')+p('M0 -56C48 -56 58 -20 56 10H-56C-58 -20 -48 -56 0 -56Z','@K')+p('M-9 -58H9V-30A9 9 0 0 1 -9 -30Z')+e(0,34,46,34,'@A')]],
Orthopaedics:[['#23405f','#5e8db8','#f4f8fc','#ffb86b'],
 ['bone|femur|tibia|humer|osteopor|ricket|paget|metabol|growth',t(-45,BONE())],
 ['fractur|break|dislocat|colles|supracond|malunion|nonunion|injur',t(-35,`<g transform="translate(-10 0)">${r(-66,-13,58,26,4)}${c(-68,-16,20)}${c(-68,16,20)}</g><g transform="translate(14 8) rotate(9)">${r(4,-13,58,26,4)}${c(68,-16,20)}${c(68,16,20)}</g>`)+l('M-2 -52L8 -34M22 -46L18 -30','@A',8)],
 ['knee|joint|arthr|ligament|menisc|acl|cartil|synov',p('M-24 -94H24V-46Q56 -38 50 -10Q30 4 0 -8Q-30 4 -50 -10Q-56 -38 -24 -46Z')+p('M-50 18Q0 6 50 18Q54 42 24 50V94H-24V50Q-54 42 -50 18Z')+l('M-44 5Q0 -4 44 5','@A',10)],
 ['hip|replace|implant|prosth|avascular|perthes|neck of femur|plate|nail|screw',c(-34,-54,30)+l('M-18 -38L18 -8','@W',18)+p('M4 -22L42 -6L26 92L10 92Z')+l('M-78 -48A46 46 0 0 1 -22 -100','@A',12)],
 ['spine|disc|scoli|cast|plaster|nerve|palsy|splint|walk|gait|foot|talipes',l('M-44 -88H44M-34 -88L-9 40M34 -88L9 40M-24 -30H24','@W',12)+l('M0 40V78','@W',14)+r(-14,76,28,16,6,'@A')+l('M-44 -88H44','@A',14)]],
Dermatology:[['#8a4a34','#e09a78','#fff4ea','#7a3524'],
 ['epiderm|layer|bulla|pemphig|blister|psoria|lichen|skin',p('M-90 -50Q-45 -80 0 -50T90 -50V-12H-90Z')+r(-90,-2,180,36,0,'@A')+r(-90,44,180,36,10)+c(-40,18,6)+c(6,14,6)+c(48,20,6)],
 ['hair|alopec|follic|scalp|tinea|lice|nail',l('M-90 -30H-30Q-22 60 0 60T30 -30H90','@W',10)+l('M0 40C-4 -10 10 -50 44 -92','@A',10)+c(0,46,14,'@A')],
 ['sun|photo|uv|melan|vitil|pigment|lupus|porphyr|burn|pellagra',c(0,0,40)+round(8,()=>l('M0 -60V-84','@A',11))],
 ['acne|sebac|cream|topical|steroid|retino|ointment|moist|eczem|dermatit|scab',p('M-34 -90H34L42 48H-42Z')+r(-22,54,44,34,6,'@A')+p('M-28 -48H28L32 6H-32Z','@A')],
 ['rash|macule|papule|lepros|patch|spot|urtic|lesion|syphil|viral|wart',p('M-20 -84C44 -100 96 -46 82 10C70 72 14 92 -34 76C-92 58 -96 6 -78 -34Q-60 -74 -20 -84Z')+[[-30,-32,16],[26,-42,11],[36,16,20],[-14,28,12],[-50,14,8],[8,56,7]].map(([x,y,z])=>c(x,y,z,'@A')).join('')]],
Psychiatry:[['#4b2a5e','#a05a92','#fdeef8','#ffc3a3'],
 ['brain|dement|deliri|organic|memory|amnes|alzh',p(BRAIN)+l('M0 -50V54M-52 -20Q-30 -28 -26 -8M52 -20Q30 -28 26 -8M-46 24Q-30 14 -22 30M46 24Q30 14 22 30','@A',8)],
 ['schizo|hallucin|delus|psychos|personality|thought|insight',p('M-6 -88C52 -92 74 -48 70 -12C68 18 46 30 48 88H-30V56H-52Q-64 56 -62 40L-62 18L-80 8L-62 -24C-62 -62 -40 -86 -6 -88Z')+`<g transform="translate(6 -26)">${spiral(2.4,15.7,'@A',7)}</g>`],
 ['depress|mood|mania|bipolar|suicid|anxiety|phobia|panic|ocd|obsess',c(-34,-16,36)+c(16,-34,44)+c(52,2,32)+r(-68,-18,150,52,26)+c(-34,58,13,'@A')+c(-58,84,8,'@A')],
 ['therap|cbt|counsel|behav|defen[cs]e|freud|learn|condition|autis',p('M-70 -50H-18C-32 -92 32 -92 18 -50H70V0C108 -14 108 48 70 34V84H-70V34C-36 46 -36 -12 -70 0Z')+c(0,18,13,'@A')],
 ['sleep|insomn|narcol|alcohol|opioid|withdraw|addict|substance|nicotine|cannabis',p('M22 -84A84 84 0 1 0 84 38A70 70 0 0 1 22 -84Z')+l('M46 -46H72L46 -16H72','@A',9)]],
Radiology:[['#0a1420','#2b4a66','#e4eef6','#6fd0ff'],
 ['chest|x.?ray|pneumoth|lung|cxr|effusion|heart|consolid',r(-80,-90,160,180,16)+`<g transform="scale(.74)">${lungs('@K','@A')}</g>`],
 ['\\bct\\b|hrct|contrast|hounsfield|tomogra|haemorr|hemorr|dose',o(0,-8,66,'@W',28)+r(-88,-4,176,18,9,'@A')+r(-40,74,80,14,7)],
 ['ultraso|usg|doppler|echo|probe|wave|acoustic',r(-20,-92,40,58,12)+p('M-30 -36H30L38 -14H-38Z')+l('M-36 12Q0 34 36 12M-54 38Q0 72 54 38M-72 64Q0 110 72 64','@A',9)],
 ['radiat|radioth|nuclear|isotope|pet|gamma|expos|scinti|techn',c(0,0,15)+round(3,()=>p('M-15 -26L-42 -73A84 84 0 0 1 42 -73L15 -26A30 30 0 0 0 -15 -26Z','@A'))+o(0,0,96,'@W',6)],
 ['mri|brain|t1|t2|magnet|sign|bone|fractur|barium',r(-86,-86,172,172,18)+[[-42,-42],[42,-42],[-42,42],[42,42]].map(([x,y],i)=>e(x,y,24+i*3,30+i*2,'@K')+l(`M${x} ${y-16}V${y+16}`,'@A',6)).join('')]],
}})();
const ARTS=Object.keys(ART),ARTK=ARTS.flatMap(s=>ART[s].slice(1).map((_,i)=>s+'/'+i));
// the whole 1200 x 1200 picture: a soft ground, one pale disc and the motif four times, two of them where a phone can see them
const SC=Object.fromEntries(ARTK.map(k=>[k,()=>{const[s,i]=k.split('/'),A=ART[s],q=A[0],n=+i,body=A[n+1][1],f=[[720,300,1.5,8],[470,880,1.15,-12],[120,520,1.2,14],[1070,800,1.3,-8]],at=n%2?f.map(([x,y,z,a])=>[1200-x,y,z,-a]):f;
 return`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="${n%2}" y1="0" x2="${n%2?.3:.7}" y2="1"><stop stop-color="${q[0]}"/><stop offset="1" stop-color="${q[1]}"/></linearGradient></defs><rect width="1200" height="1200" fill="url(#g)"/><circle cx="${at[0][0]}" cy="${at[0][1]}" r="250" fill="${q[2]}" opacity=".1"/><circle cx="${at[1][0]}" cy="${at[1][1]}" r="190" fill="${q[2]}" opacity=".08"/>${at.map(([x,y,z,a])=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${z})">${body}</g>`).join('')}</svg>`.replace(/@W/g,q[2]).replace(/@A/g,q[3]).replace(/@K/g,q[0])}]));
const hsh=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
// a question or card: the picture whose words it mentions, or a steady pick for that ID
const artFor=(s,id,text='')=>{if(!ART[s])return ARTK[hsh(id)%ARTK.length];const A=ART[s].slice(1),x=text.replace(/<[^>]+>/g,' '),m=A.map((a,i)=>[(x.match(a[2]||=RegExp('\\b(?:'+a[0]+')','gi'))||[]).length,i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]);return s+'/'+(m[0][0]?m[0][1]:hsh(id)%A.length)};
// a topic: the next picture each day and after each round; All and your own lists go through every subject
const artOf=(s,n=0)=>ART[s]?s+'/'+n%(ART[s].length-1):ARTK[(hsh(s)+n*7)%ARTK.length];
