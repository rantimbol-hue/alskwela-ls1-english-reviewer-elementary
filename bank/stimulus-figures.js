/* English stimuli v4.2.1
   Original visual renditions of the foundation stimuli. The same geometry is
   used in the quiz and in the report. Coordinates start at the top left. */
globalThis.ls1EnglishFigures = (() => {
  const ink = '#182837';
  const blue = '#246782';
  const pale = '#e9f2f7';
  const red = '#ad2031';
  const white = '#ffffff';
  const width = 320;

  function figure(height, description, draw) {
    return {width, height, description, draw};
  }

  function barChart(title, unit, rows, maximum) {
    const description = title + '. ' + rows.map(([label, value]) =>
      label + ', ' + value + ' ' + unit.toLowerCase()).join('; ') + '.';
    return figure(57 + 29 * rows.length, description, ({box, label}) => {
      label(title, 14, 23, 17, true);
      label(unit, 14, 41, 11);
      rows.forEach(([name, value], index) => {
        const y = 50 + index * 29;
        const length = 160 * value / maximum;
        box(104, y, length, 18, blue);
        label(name, 14, y + 14, 13);
        label(String(value), 110 + length, y + 14, 13, true);
      });
    });
  }

  function table(title, columns, headers, rows, note = '') {
    const description = title + '. ' + rows.map(row =>
      row.map((value, j) => headers[j] + ': ' + value).join(', ')).join('; ') +
      '.' + (note ? ' ' + note : '');
    return figure(64 + 28 * rows.length + (note ? 20 : 0), description, ({box, label}) => {
      label(title, 14, 23, 17, true);
      [headers, ...rows].forEach((row, i) => {
        const y = 35 + 28 * i;
        box(12, y, 296, 27, i === 0 ? '#d4e7f1' : i % 2 ? '#f4f8fb' : pale);
        row.forEach((value, j) => label(String(value), columns[j], y + 18, 13, i === 0));
      });
      if (note) label(note, 14, 46 + 28 * (rows.length + 1), 11);
    });
  }

  // Original illustrations. Keep the same geometry on screen and in offline reports.
  const navy='#153452', green='#106358', mint='#daf4e6', gold='#ffcb54',
    paper='#fff6de', coral='#ce4435', aqua='#69d8c2', clay='#a74625', tan='#eda760';
  const poly=(g,points,fill)=>g.path(points,{closed:true,fill});
  const stroke=(g,points,color=ink,weight=2)=>g.path(points,{stroke:color,weight});
  function oval(g,x,y,w,h,color) {
    poly(g,Array.from({length:32},(_,i)=>[x+w*Math.cos(i*Math.PI/16),y+h*Math.sin(i*Math.PI/16)]),color);
  }
  function lines(g,rows,x,y,size,step,bold=false,color=ink) {
    rows.forEach((s,i)=>g.label(s,x,y+i*step,size,bold,color));
  }
  function band(g,title,color=navy) {
    g.box(0,0,320,34,color);
    g.label(title,12,23,15,true,white);
  }
  function pennants(g) {
    for(let i=0;i<10;i++){
      const x=i*32, y=10*Math.sin(i*Math.PI/9);
      poly(g,[[x,0],[x+32,0],[x+16,16+y]],[coral,gold,green,blue][i%4]);
    }
  }
  function book(g,x,y) {
    poly(g,[[x-36,y-18],[x,y-11],[x+36,y-18],[x+36,y+24],[x,y+30],[x-36,y+24]],gold);
    for(const d of [-1,1]){
      poly(g,[[x+d*2,y-15],[x+d*30,y-22],[x+d*30,y+17],[x+d*2,y+23]],white);
      for(const t of [-9,-1,7])stroke(g,[[x+d*7,y+t],[x+d*24,y+t-4]],blue,1.7);
    }
  }
  function bottle(g,x,y) {
    g.box(x-11,y,22,12,navy);
    poly(g,[[x-10,y+12],[x+10,y+12],[x+10,y+20],[x+22,y+32],[x+22,y+87],
      [x+18,y+92],[x-18,y+92],[x-22,y+87],[x-22,y+32],[x-10,y+20]],blue);
    g.box(x-18,y+34,36,52,aqua);
    g.box(x-15,y+37,4,43,white);
    poly(g,[[x,y+44],[x+10,y+61],[x-10,y+61]],green);
    oval(g,x,y+61,10,10,green);
  }
  function basket(g,x,y) {
    oval(g,x,y-6,21,26,clay);oval(g,x,y-6,17,22,paper);
    poly(g,[[x-32,y-9],[x+32,y-9],[x+22,y+26],[x-22,y+26]],tan);
    for(let i=-2;i<=2;i++)stroke(g,[[x+i*11,y-8],[x+i*8,y+25]],clay,3);
    for(let i=0;i<4;i++)g.box(x-31+2*i,y-9+i*9,62-4*i,3,clay);
  }
  function mountain(g,x,y,w,h) {
    g.box(x,y,w,h,'#bfe4f0');
    oval(g,x+w*.75,y+h*.26,h*.14,h*.14,gold);
    poly(g,[[x,y+h],[x,y+h*.6],[x+w*.3,y+h*.2],[x+w*.6,y+h*.7],[x+w*.8,y+h*.46],[x+w,y+h*.7],[x+w,y+h]],green);
    poly(g,[[x,y+h*.75],[x+w*.4,y+h*.64],[x+w,y+h*.85],[x+w,y+h],[x,y+h]],'#81ac58');
    poly(g,[[x+w*.49,y+h*.67],[x+w*.57,y+h*.68],[x+w*.8,y+h],[x+w*.45,y+h]],paper);
  }
  function field(g,text,y,value='') {
    g.label(text,14,y,14,true,navy);
    g.box(14,y+6,292,29,'#86a7b6');g.box(15,y+7,290,27,white);
    if(value)g.label(value,23,y+26,15,false,blue);
  }
  function form(title,fields,alt) {
    return figure(47+fields.length*61,alt,g=>{
      band(g,title);
      g.box(0,34,320,13+fields.length*61,pale);
      fields.forEach(([key,value],i)=>field(g,key,55+i*61,value));
    });
  }
  function draft(title,recipient,subject) {
    return figure(153,title+'. '+recipient+'. '+subject+'. Blank draft.',g=>{
      band(g,title,green);
      g.box(0,34,320,119,pale);
      g.label(recipient,12,56,15,true);
      g.label(subject,12,79,14);
      g.box(10,90,300,53,white);
      g.box(19,101,2,20,green);
    });
  }
  function player(title,alt,paint,audio) {
    return figure(209,alt,g=>{
      band(g,title);
      g.box(0,34,320,140,pale);
      paint(g);
      g.box(0,174,320,35,navy);
      poly(g,[[11,183],[11,200],[25,191]],white);
      g.label(audio,36,197,13,true,white);
      for(let i=0;i<12;i++) {
        const h=[6,13,22,15,9,18][i%6];
        g.box(246+i*6,191-h/2,3,h,aqua);
      }
    });
  }
  function face(g,x,y,puzzled=false) {
    oval(g,x,y,25,27,ink);oval(g,x,y+5,22,23,'#f2b37b');
    for(const d of [-1,1]){
      oval(g,x+8*d,y+4,2,2.5,ink);
      stroke(g,[[x+4*d,y-2],[x+14*d,y-(puzzled?5*d:3)]],ink,2);
    }
    stroke(g,[[x-6,y+15],[x,y+(puzzled?12:17)],[x+6,y+15]],ink,2);
  }
  function excerpt(title,paragraphs,unfinished=false) {
    const h=48+paragraphs.reduce((sum,rows)=>sum+rows.length*21+10,0)+(unfinished?24:0);
    return figure(h,title+'. '+paragraphs.map(p=>p.join(' ')).join(' ')+(unfinished?' Blank final sentence.':''),g=>{
      g.box(0,0,320,h,paper);
      band(g,title,green);
      let y=59;
      for(const paragraph of paragraphs){
        lines(g,paragraph,14,y,16,21);
        y+=paragraph.length*21+10;
      }
      if(unfinished)g.box(14,y,292,1,blue);
    });
  }
  function exhibit(g) {
    g.box(0,0,320,191,paper);pennants(g);
    basket(g,57,108);
    // A pair of drums and a woven mat.
    for(const x of [143,176]){
      const y=x===143?93:104;
      g.box(x-16,y,32,34,coral);
      stroke(g,[[x-14,y],[x-7,y+30],[x,y],[x+7,y+30],[x+14,y]],gold,3);
      oval(g,x,y,17,6,clay);oval(g,x,y,14,4,white);
    }
    g.box(232,80,58,56,green);
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){
      const x=241+i*13,y=89+j*13;
      poly(g,[[x,y-6],[x+6,y],[x,y+6],[x-6,y]],(i+j)%2?aqua:gold);
    }
  }
  const displays = [
    [6,figure(182,'Community Library notice. Weekdays, 8:00 a.m. to 4:00 p.m. Return borrowed books within seven days.',g=>{
      g.box(0,0,320,182,paper);g.box(0,0,320,86,navy);book(g,53,40);
      g.label('NOTICE',108,32,15,true,gold);g.label('Community Library',108,61,21,true,white);
      g.label('WEEKDAYS',16,115,14,true,green);g.label('8:00 a.m. to 4:00 p.m.',116,115,17,true);
      g.box(16,128,288,1,tan);
      lines(g,['Return borrowed books','within seven days.'],16,151,16,20,true);
    })],
    [7,figure(151,'School report: The reading corner has 45 books. Learner: It is the best corner in our town.',g=>{
      band(g,'SCHOOL REPORT   /   Reading corner');
      g.label('The reading corner has 45 books.',12,62,17,true);
      g.box(11,80,298,62,mint);
      g.label('Learner comment',22,103,13,true,green);
      g.label('“It is the best corner in our town.”',22,127,16);
    })],
    [9,figure(207,'Water bottle advertisement. If you love your family, you MUST buy this expensive water bottle today!',g=>{
      g.box(0,0,320,207,'#ffe4c4');g.box(0,0,320,31,red);
      g.label('ADVERTISEMENT',12,21,13,true,white);
      oval(g,252,109,59,59,gold);bottle(g,253,60);
      lines(g,['If you love','your family,'],13,63,24,27,true,navy);
      g.label('you MUST buy',13,120,22,true,red);
      lines(g,['this expensive','water bottle'],14,144,17,20,true);
      g.box(0,174,320,33,red);g.label('TODAY!',113,199,24,true,white);
    })],
    [10,table('Barangay drainage report',[20,142],['When','Three streets'],
      [['Drains blocked','Flooded'],['After cleanup','Less standing water']],'Litter was removed before the next moderate rain.')],
    [13,draft('Letter draft   /   ALS learner','To the school head','Request to use a classroom')],
    [17,excerpt('Community bulletin',[['Our community needs clean','drinking water. Families need it','to prepare meals. Learners also','need it to refill their bottles','at school.']])],
    [21,form('Registration form',[['Emergency Contact Number']],'Registration form. Empty field labeled Emergency Contact Number.')],
    [22,form('Application review',[['Birth date on record','04 June 2009'],['Birth date on draft application','04 July 2009']],'Birth date on record, 04 June 2009. Draft application, 04 July 2009.')],
    [24,form('Safe water access   /   Draft survey',[['Full name'],['Password'],['Household income']],'Draft household survey on safe water access. Blank fields for full name, password and household income.')],
    [25,figure(191,'Our local traditions. A community poster showing basket weaving, drums and mat weaving.',g=>{
      exhibit(g);g.label('Our local traditions',45,57,24,true,green);
      g.label('Baskets',30,162,14,true);g.label('Drums',138,162,14,true);g.label('Mats',245,162,14,true);
      g.box(0,180,320,11,green);
    })],
    [26,figure(204,'Festival infographic draft. A placeholder marks a sacred symbol. Designer note: Change its colors for a joke. Community representatives have not been asked.',g=>{
      g.box(0,0,320,204,paper);pennants(g);g.label('LOCAL FESTIVAL',67,51,21,true,navy);
      g.box(13,67,110,95,green);g.box(16,70,104,89,white);
      lines(g,['Sacred','symbol'],39,108,16,21,true,green);
      g.label('DESIGN NOTE',138,84,13,true,clay);
      lines(g,['Change its colors','for a joke.'],138,108,16,21,true);
      g.label('Community representatives: not asked',13,189,14,true);
    })],
    [29,player('Health lesson','Health lesson. A drawing of a water bottle, the caption Drink water and a recorded voice.',g=>{
      bottle(g,160,40);g.box(85,139,150,27,navy);g.label('Drink water.',110,159,17,true,white);
    },'Recorded voice')],
    [30,player('ALS video   /   Flood preparedness','Flood preparedness video. Spoken instructions. Audience includes viewers with hearing difficulties and small phone screens.',g=>{
      mountain(g,8,41,133,121);g.box(8,134,133,28,blue);
      for(let i=0;i<3;i++)stroke(g,[[15+i*40,147],[25+i*40,142],[35+i*40,147],[45+i*40,142]],white);
      g.label('Viewer notes',151,62,15,true,navy);
      lines(g,['Some have trouble','hearing. Others use','small phone screens.'],151,88,14,21);
    },'Spoken instructions')],
    [36,figure(184,'School reminder. Bring a reusable bottle. Refill it at the water station. This helps reduce plastic trash.',g=>{
      g.box(0,0,320,184,mint);band(g,'SCHOOL REMINDER',green);
      oval(g,59,104,51,51,white);bottle(g,59,57);
      lines(g,['Bring a reusable','bottle.'],123,66,20,22,true,green);
      lines(g,['Refill it at the water','station. This helps','reduce plastic trash.'],123,116,16,21);
    })],
    [37,figure(166,'Community clinic notice. Open every Tuesday and Thursday.',g=>{
      g.box(0,0,320,166,mint);band(g,'COMMUNITY NOTICE',green);
      g.box(17,59,34,12,green);g.box(28,48,12,34,green);
      g.label('Community Clinic',68,75,24,true,green);
      g.label('OPEN EVERY',14,107,14,true);
      ['Tuesday','Thursday'].forEach((s,i)=>{
        g.box(13+i*152,117,141,37,white);g.label(s,41+i*150,142,19,true,green);
      });
    })],
    [38,figure(201,'Walking path brochure. The new walking path is two kilometers long. Resident: It is the nicest path in the province.',g=>{
      mountain(g,0,0,320,88);
      g.box(0,88,320,113,paper);
      g.label('NEW WALKING PATH',13,114,19,true,green);
      g.label('Length: two kilometers',13,136,16,true);
      g.label('A resident says',13,162,13,true,clay);
      g.label('“It is the nicest path in the province.”',13,185,16);
    })],
    [39,figure(196,'Radio ad transcript. '+('Choose Bright Soap! '.repeat(6)),g=>{
      band(g,'ON AIR    /    Radio ad transcript',red);
      g.box(0,34,320,162,paper);
      g.box(13,65,95,91,navy);g.box(21,74,79,15,gold);
      stroke(g,[[63,64],[96,41]],ink,3);
      oval(g,47,121,23,23,blue);oval(g,47,121,12,12,ink);
      oval(g,87,119,8,8,white);
      lines(g,Array(6).fill('Choose Bright Soap!'),124,57,16,24,true,navy);
    })],
    [43,draft('New message','To a close friend','Meeting at the library')],
    [44,draft('Family email   /   Draft','To the school supply store','Our order arrived damaged')],
    [47,excerpt('At the learning center',[
      ['Healthy meals help us learn.'],
      ['For breakfast, Ana eats rice, an egg','and a banana. At lunch, she has','rice, fish and vegetables.'],
      ['What will you pack tomorrow?']
    ])],
    [48,excerpt('A day at the park   /   Draft',[['Our group picked up litter in the','community park. We planted trees','along the path and arranged trash','bins near the entrances.']],true)],
    [49,figure(184,'Community notice draft. Free livelihood seminar for adults. Invitation line is blank.',g=>{
      g.box(0,0,320,184,mint);band(g,'COMMUNITY NOTICE   /   DRAFT',green);
      basket(g,54,91);g.label('FREE',103,62,18,true,clay);
      lines(g,['Livelihood seminar','for adults'],103,88,21,24,true,navy);
      g.label('Invitation:',14,154,14,true);g.box(94,155,210,1,green);
    })],
    [50,figure(183,'Group report. A speaker points to the middle bar of the displayed chart while explaining it.',g=>{
      band(g,'Group report');g.box(0,34,320,149,pale);
      g.box(127,45,181,121,white);
      for(const [i,h] of [35,80,52].entries())g.box(149+i*51,145-h,29,h,i===1?coral:blue);
      g.box(137,145,158,2,ink);face(g,61,83);
      poly(g,[[21,183],[25,130],[45,115],[76,115],[98,131],[103,183]],green);
      stroke(g,[[85,132],[122,115],[151,108]],green,15);
      stroke(g,[[157,106],[177,100]],'#c57f48',10);
      stroke(g,[[173,101],[207,91]],'#c57f48',5);
    })],
    [51,form('Deposit slip',[['Amount to Deposit']],'Deposit slip with an empty Amount to Deposit field.')],
    [52,form('School form   /   Review',[['Classmate’s phone number','09XX XXX 0142'],['My phone number (draft)','09XX XXX 0142']],'The learner entered a classmate’s number ending in 0142 in the My phone number field.')],
    [54,figure(186,'Survey: Are the library books useful and the classroom chairs comfortable? Yes or No. I like the books but dislike the chairs.',g=>{
      band(g,'Learning center survey');
      lines(g,['Are the library books useful and','the classroom chairs comfortable?'],12,61,16,22,true);
      for(const [i,s] of ['Yes','No'].entries()){
        g.box(13+i*106,98,16,16,ink);g.box(15+i*106,100,12,12,white);
        g.label(s,37+i*106,112,15);
      }
      g.box(0,128,320,58,paper);
      lines(g,['My view: I like the books,','but I dislike the chairs.'],13,150,15,20);
    })],
    [55,figure(202,'Local cultural exhibit. Visit displays from several communities. A woven basket on an exhibit stand. Caption left open.',g=>{
      g.box(0,0,320,202,navy);
      oval(g,251,81,53,53,gold);
      basket(g,251,79);
      g.box(202,106,98,8,white);g.box(211,114,80,34,blue);
      g.label('LOCAL',15,32,16,true,gold);
      lines(g,['Cultural','Exhibit'],14,66,32,32,true,white);
      lines(g,['Visit displays from','several communities.'],15,123,15,19,false,white);
      g.box(0,158,320,44,paper);
      g.label('Caption:',15,185,14,true);g.box(81,185,224,1,ink);
    })],
    [56,figure(204,'Website editor. Traditional basketry. A verified basket image from the makers and an unrelated stock landscape labeled authentic.',g=>{
      band(g,'Website editor   /   Traditional basketry');
      g.box(8,43,147,91,paper);basket(g,81,90);mountain(g,165,43,147,91);
      lines(g,['From the makers','Verified image'],10,158,15,21,true);
      lines(g,['Stock photo','Label: “Authentic”'],167,158,15,21,true);
    })],
    [60,player('Community history   /   Video draft','Scene of a different town. The narrator says This is our barangay.',g=>{
      mountain(g,0,34,320,105);
      g.box(98,91,67,39,paper);g.box(124,103,16,27,clay);
      poly(g,[[86,93],[131,62],[177,93]],coral);
      g.label('Image source: a different town',12,161,15,true);
    },'Voice: “This is our barangay.”')],
    [66,figure(211,'Leaflet. Pack a small emergency bag. 1 Water, 2 Flashlight, 3 Medicine, 4 Contact numbers.',g=>{
      g.box(0,0,320,211,paper);band(g,'PACK A SMALL EMERGENCY BAG',navy);
      oval(g,72,90,22,24,navy);oval(g,72,90,15,17,paper);
      g.box(14,117,116,53,navy);oval(g,72,119,50,40,green);g.box(22,116,100,66,green);
      g.box(33,122,78,46,aqua);g.box(33,127,78,4,navy);
      g.box(61,144,22,8,white);g.box(68,137,8,22,white);
      ['Water','Flashlight','Medicine','Contact numbers'].forEach((s,i)=>{
        const y=67+i*38;
        oval(g,154,y-5,12,12,navy);g.label(String(i+1),150,y,14,true,white);
        g.label(s,173,y,15,true,green);
      });
    })],
    [67,figure(203,'Barangay Opens New Reading Corner. On Monday, the barangay opened a reading corner at the community hall. Learners, parents and teachers attended the opening.',g=>{
      g.box(0,0,320,203,'#fffaf0');
      g.label('THE LOCAL POST',12,22,14,true,clay);g.box(12,29,296,2,ink);
      lines(g,['Barangay Opens New','Reading Corner'],12,57,23,26,true,navy);
      g.box(211,65,97,63,navy);book(g,259,93);
      lines(g,['On Monday, the barangay','opened a reading corner','at the community hall.'],12,106,15,20);
      lines(g,['Learners, parents and teachers','attended the opening.'],12,170,15,20);
    })],
    [68,figure(130,'Learner’s journal. The bus left at 7:15 a.m. It was the most uncomfortable bus in town.',g=>{
      band(g,'From a learner’s journal',green);
      g.box(0,34,320,96,paper);
      for(let y=62;y<=110;y+=24)g.box(8,y,304,1,'#bbced2');
      lines(g,['The bus left at 7:15 a.m.','It was the most uncomfortable','bus in town.'],17,58,17,24);
    })],
    [69,figure(183,'Poster: All community programs fail because one cleanup activity was poorly attended.',g=>{
      g.box(0,0,320,183,navy);g.box(0,0,9,183,gold);
      lines(g,['All community','programs fail'],22,40,29,32,true,gold);
      lines(g,['because one cleanup activity','was poorly attended.'],22,113,18,25,true,white);
      for(let i=0;i<9;i++)poly(g,[[20+32*i,159],[38+32*i,159],[30+32*i,174],[12+32*i,174]],gold);
    })],
    [73,draft('New email','To: Barangay health officer','Subject: Request for vaccination schedule')],
    [77,excerpt('Report   /   Library hours',[
      ['Our group reviewed the opening','hours of the community library.'],
      ['The library closes at four. Many','learners finish work at five.'],
      ['We recommend keeping the library','open until six on weekdays.']
    ])],
    [78,excerpt('Community reading sessions   /   Draft',[
      ['At our reading sessions, we learn','new words from stories. We talk','about our favorite characters and','make friends with other readers.']
    ],true)],
    [79,draft('ALS facilitator   /   Announcement draft','For learners of all ages and backgrounds','Message')],
    [80,figure(177,'A learner explains the next step to a teammate. The teammate has uneven eyebrows, a frown and a question mark overhead.',g=>{
      g.box(0,0,320,177,pale);
      g.box(9,10,183,40,white);poly(g,[[70,50],[85,50],[75,65]],white);
      g.label('Now fold this part.',21,36,17,true);
      g.label('?',235,49,37,true,clay);
      face(g,74,95);face(g,244,95,true);
      for(const [x,c] of [[74,green],[244,blue]])poly(g,[[x-46,177],[x-40,142],[x-18,129],[x+18,129],[x+40,142],[x+46,177]],c);
      g.box(117,107,84,64,white);poly(g,[[117,107],[169,107],[117,152]],gold);
      stroke(g,[[98,155],[135,133]],'#b96c3c',10);
    })],
    [81,figure(154,'Survey form. What is your preferred way to receive learning materials? Blank response lines.',g=>{
      band(g,'Learner survey',green);
      lines(g,['What is your preferred way to','receive learning materials?'],12,62,17,22,true);
      for(const y of [113,140])g.box(12,y,296,1,blue);
    })],
    [82,form('Application review',[['Application: grade completed','Grade 6'],['Verified school record: grade completed','Grade 5']],'Application says Grade 6. Verified school record says Grade 5.')],
    [84,figure(206,'Library survey of ten neighbors. Do you borrow books and play sports? Do you use the library and enjoy cooking? Some replies are unclear.',g=>{
      band(g,'Library use   /   10 neighbors');
      lines(g,['1. Do you borrow books and','   play sports?','2. Do you use the library and','   enjoy cooking?'],12,60,16,22,true);
      g.box(8,144,304,54,paper);
      lines(g,['Sample replies: “Yes and no.”','“Only the first part.”'],15,165,15,21);
    })],
    [85,figure(192,'Display board. Three stylized garments from different Philippine communities. The exhibit label is blank.',g=>{
      g.box(0,0,320,192,paper);band(g,'PHILIPPINE COMMUNITIES',green);
      [clay,blue,green].forEach((c,i)=>{
        const x=56+104*i;
        stroke(g,[[x,49],[x,60],[x-29,76],[x+29,76],[x,60]],ink,2);
        poly(g,[[x-13,63],[x-37,74],[x-47,104],[x-27,112],[x-22,93],[x-25-i*3,139],[x+25+i*3,139],[x+22,93],[x+27,112],[x+47,104],[x+37,74],[x+13,63],[x,78]],c);
        stroke(g,[[x-14,64],[x,79],[x+14,64]],gold,3);
        if(i===1)for(let j=-2;j<=2;j++)g.box(x+9*j-1,89,2,42,aqua);
        if(i===0)g.box(x-2,79,4,55,gold);
        if(i===2)for(let j=-2;j<=2;j++)poly(g,[[x+j*10,95],[x+j*10+5,104],[x+j*10,113],[x+j*10-5,104]],aqua);
        g.box(x-24,128,48,4,gold);
      });
      g.label('Exhibit label:',12,173,15,true);g.box(114,174,192,1,navy);
    })],
    [86,figure(222,'Poster draft. In memory of those lost in our community’s recent disaster. Design options include a comic sticker, playful lettering and a candle.',g=>{
      g.box(0,0,320,222,navy);
      g.label('In Memory',87,40,28,true,white);
      lines(g,['Remembering those we lost','in our community’s recent disaster.'],26,69,16,21,false,white);
      g.box(0,107,320,115,pale);
      g.label('Design options',12,127,14,true);
      oval(g,50,171,28,28,gold);
      for(const dx of [-9,9])oval(g,50+dx,164,3,4,navy);
      stroke(g,[[37,176],[43,183],[56,183],[63,176]],navy,3);
      g.label('WOW!',112,181,27,true,coral);
      g.box(225,136,79,76,navy);g.box(255,168,19,34,white);
      poly(g,[[265,142],[257,158],[264,166],[272,158]],gold);
    })],
    [89,player('Video lesson   /   Planting','Planting diagram with spoken words and matching subtitle: Place the seed in the soil.',g=>{
      g.box(0,103,320,71,clay);
      for(const x of [25,60,92,190,228,289])oval(g,x,118,7,3,tan);
      oval(g,159,110,12,6,gold);
      stroke(g,[[159,48],[159,93],[150,84],[159,93],[168,84]],green,4);
      g.box(43,134,234,30,ink);g.label('Place the seed in the soil.',59,155,16,true,white);
    },'Voice: “Place the seed in the soil.”')],
    [90,player('Online announcement   /   Draft','A video frame shows Free learning session in tiny text. Loud background music. No schedule appears.',g=>{
      g.box(0,34,320,140,mint);g.box(112,49,96,77,navy);book(g,160,85);
      g.label('Free learning session',116,150,9,true);
    },'Background music: LOUD')],
  ];


  return new Map([
    ...displays.map(([n,display])=>['LS1E-ELEM-'+String(n).padStart(3,'0'),display]),
    ['LS1E-ELEM-027', figure(187, 'A poster with a small heading, Reading Day, beneath a large decorative picture. The details say Community Learning Center.', g => {
      g.box(0,0,320,187,paper);
      g.box(0,0,320,132,navy);
      pennants(g);
      oval(g,160,77,50,49,green);
      book(g,160,75);
      for(const x of [36,80,240,284]){
        const y=x===36||x===284?55:87;
        poly(g,[[x,y-26],[x+6,y-5],[x+23,y],[x+6,y+5],[x,y+26],[x-6,y+5],[x-23,y],[x-6,y-5]],gold);
      }
      g.label('Reading Day',14,151,10,true);
      g.label('Community Learning Center',14,174,15);
    })],
    ['LS1E-ELEM-028', figure(178, 'Refillable Water Containers, a pictograph of 40 families. Each square represents one family. There are 25 filled squares. The legend says filled squares mean Uses refillable containers. There are 15 outlined squares. The legend says outlined squares mean Does not use refillable containers.', ({box, label}) => {
      label('Refillable Water Containers', 14, 23, 17, true);
      label('Each square represents one family.', 14, 41, 11);
      function tile(x, y, filled) {
        box(x, y, 15, 15, blue);
        if (!filled) box(x + 2, y + 2, 11, 11, white);
      }
      for (let i = 0; i < 40; i++) {
        tile(15 + (i % 10) * 22, 50 + Math.floor(i / 10) * 19, i < 25);
      }
      tile(15, 132, true);
      label('Uses refillable containers', 38, 144, 12);
      tile(15, 153, false);
      label('Does not use refillable containers', 38, 165, 12);
    })],
    ['LS1E-ELEM-040', table('Learning Center Absences', [22, 115, 218],
      ['Record', 'Rainy day', 'Dry day'],
      [[1, 14, 5], [2, 12, 4], [3, 13, 6]])],
    ['LS1E-ELEM-057', figure(118, 'A safety poster with a large red exclamation mark and the bold heading Caution. The smaller line reads Wet floor. Walk slowly.', ({box, label}) => {
      box(12, 10, 296, 98, '#fff1e5');
      box(22, 22, 50, 50, red);
      box(44, 30, 6, 22, white);
      box(44, 57, 6, 6, white);
      label('CAUTION', 86, 54, 24, true, ink);
      label('Wet floor. Walk slowly.', 22, 94, 14);
    })],
    ['LS1E-ELEM-058', barChart('Travel to the Learning Center', 'Number of learners',
      [['Walking', 10], ['Bicycle', 8], ['Motorcycle', 12]], 12)],
    ['LS1E-ELEM-070', table('School Garden Seedlings', [22, 126, 233],
      ['Plot', 'At start', 'Survived'],
      [['Shaded', 20, 18], ['Sunny', 20, 10]],
      'The two plots received different amounts of water.')],
    ['LS1E-ELEM-087', figure(140, 'A school poster titled Family Reading Day. The main text says Bring a favorite story at the School Reading Corner. The event date, 18 September, is in small type at the bottom.', g => {
      const {box,label}=g;
      box(12, 10, 296, 120, pale);
      box(12, 10, 296, 45, blue);
      label('Family Reading Day', 24, 40, 23, true, white);
      label('Bring a favorite story', 24, 79, 17, true);
      label('School Reading Corner', 24, 101, 14);
      label('18 September', 24, 119, 9);
      book(g,259,88);
    })],
    ['LS1E-ELEM-088', barChart('Daily Reading Time', 'Minutes',
      [['Monday', 20], ['Tuesday', 15], ['Wednesday', 30], ['Thursday', 25]], 30)],
  ]);
})();

// Original Elementary LS1 English classroom samples for Set D.
(function(){
const descriptions={
  "96": "Public garden notice. Stay on the path. Leave flowers on the plants. Put litter in the bins.",
  "98": "A reading room started lending books on Sundays. In the four weeks before the change, 84 books were borrowed, 12 chairs were available and 5 volunteers helped. In the four weeks after, 116 books were borrowed, 18 chairs were available and 7 volunteers helped.",
  "100": "In one week, the repair desk finished 14 bags, 9 umbrellas and 6 pairs of shoes. The record lists completed repairs only.",
  "111": "Sample library loan form. First field, full name of borrower. Second field, book title, marked X and left blank. Third field, date borrowed.",
  "112": "A confirmed workshop card lists Group B, Room 4 and June 12. The draft attendance form lists Group B, Room 7 and June 12.",
  "115": "A sample exhibit in a community hall shows baskets made by two local weaving groups. One basket has a handle and the other has a lid. Each group shared one example of its work.",
  "116": "For a public exhibit of mats by the invited group, Photo A has a verified maker and permission for class only. Photo B has a verified maker and permission for public display. Photo C has the photographer’s permission only and an unknown maker.",
  "117": "The sample poster has a small heading “Seed Swap” above a large leaf. The date and place, Saturday at 9 AM at Town Hall, appear in much larger letters below the leaf.",
  "118": "Club activity votes. Three horizontal bars start at zero on a scale marked 0, 3, 6, 9 and 12. The solid music bar ends at 6, the vertically striped drawing bar at 12 and the horizontally striped dance bar at 9.",
  "120": "Seed planting video plan. Frame 1 shows a seed going into a pot. Voice and caption both say “Place one seed.” Frame 2 shows soil being added. The voice says “Use just a little soil.” There is no caption."
},ink='#173651',teal='#08685d',mint='#d7f0e7',white='#ffffff',gold='#fac55e',rust='#8c4226'
function add(n,height,title,paint){
globalThis.ls1EnglishFigures.set('LS1E-ELEM-'+String(n).padStart(3,'0'),{width:320,height,description:descriptions[n],draw(g){
 const B=(x,y,w,h,c=white)=>g.box(x,y,w,h,c)
 const T=(s,x,y,z=15,b=false,c=ink)=>g.label(s,x,y,z,b,c)
 const F=(pts,fill)=>g.path(pts,{fill,closed:true})
 B(0,0,320,height,'#e9f4f9');B(0,0,320,35,ink);T(title,12,23,16,true,white);T('SAMPLE',251,22,13,true,gold)
 const R=(y,cols,rows,h=36)=>rows.forEach((row,i)=>row.forEach((v,j)=>{
 B(cols[j],y+i*h,cols[j+1]-cols[j]-2,h-2,i?white:mint)
 v.split('/').forEach((s,l)=>T(s,cols[j]+7,y+i*h+(v.includes('/')?h/2-4+l*18:h/2+5),15,!i,i?ink:teal))
 }))
 const dot=(x,y,r,c)=>F(Array.from({length:24},(_,k)=>[x+r*Math.cos(k*Math.PI/12),y+r*Math.sin(k*Math.PI/12)]),c)
 paint(B,T,F,R,dot,g)
}})
}
add(96,198,'Public garden notice',(B,T,F,R,dot)=>{
 B(9,44,302,145);B(55,101,4,52,teal)
 F([[56,141],[32,133],[24,114],[42,117]],teal);F([[57,130],[81,122],[88,105],[71,110]],teal)
 for(let i=0;i<6;i++)dot(57+16*Math.cos(i*Math.PI/3),82+16*Math.sin(i*Math.PI/3),11,rust)
 dot(57,82,11,gold);B(27,153,60,4,teal)
 T('Stay on the path.',102,78,17,true);T('Leave flowers on',102,111,17,true);T('the plants.',102,132,17,true);T('Put litter in the bins.',102,166,17,true)
})
add(98,242,'Sunday lending begins',(B,T,F,R)=>{
 T('Each period covers four weeks.',12,60)
 R(74,[8,175,244,314],[['Reading room','Before','After'],['Books borrowed','84','116'],['Chairs available','12','18'],['Volunteers','5','7']],40)
})
add(100,194,'Repair desk • One week',(B,T)=>{
 T('Completed repairs',12,60,16,true)
 ;[['Bags',14],['Umbrellas',9],['Pairs of shoes',6]].forEach(([s,v],i)=>{let y=75+39*i;T(s,10,y+19);B(119,y,v*11,27,teal);T(String(v),126+v*11,y+19,16,true)})
 B(117,70,2,116,ink)
})
add(111,220,'Library loan form',(B,T)=>{
 B(9,43,302,168)
 ;['Full name of borrower','Book title','Date borrowed'].forEach((s,i)=>{let y=66+i*54;T(s,19,y,15,true);B(19,y+28,279,1,ink)})
 B(18,128,24,19,teal);T('X',25,143,14,true,white)
})
add(112,205,'Workshop attendance',(B,T,F,R)=>{
 R(44,[8,81,207,314],[['Field','Confirmed/card','Draft/form'],['Group','B','B'],['Room','4','7'],['Date','June 12','June 12']],38)
})
add(115,225,'Community hall exhibit',(B,T,F,R,dot,g)=>{
 T('Two local weaving groups shared',12,58);T('one basket each.',12,78)
 for(let i=0;i<2;i++){
 const x=81+i*157
 B(x-72,88,144,128)
 if(!i){g.path([[x-33,139],[x-28,117],[x-15,105],[x,102],[x+15,105],[x+28,117],[x+33,139]],{stroke:rust,weight:5})}
 else{F([[x-51,134],[x-33,119],[x+33,119],[x+51,134]],rust);B(x-8,112,16,7,rust)}
 F([[x-50,138],[x+50,138],[x+36,195],[x-36,195]],'#efba70')
 for(let j=-3;j<=3;j++)B(x+10*j,139,3,55,rust)
 for(let j=0;j<5;j++)B(x-47+j*2.4,144+j*10,94-j*4.8,4,j%2?rust:'#ffda9a')
 B(x-51,136,102,5,ink);B(x-37,193,74,4,rust)
 }
})
add(116,248,'Mat photos • Group review',(B,T,F,R)=>{
 T('For a public exhibit of mats made',12,59)
 T('by the invited weaving group',12,78)
 R(91,[7,69,174,315],[['Photo','Maker/verified?','Permission'],['A','Yes','Class only'],['B','Yes','Public exhibit'],['C','Unknown','Photographer/only']],37)
})
add(117,256,'Poster draft',(B,T,F)=>{
 B(8,43,304,205,white);T('Seed Swap',118,64,15,true)
 F([[79,171],[87,121],[120,93],[162,83],[242,78],[219,133],[189,162],[133,174]],teal)
 gLine([[71,184],[138,139],[209,101]],4);gLine([[140,138],[136,106]],3);gLine([[164,125],[196,130]],3)
 function gLine(p,w){for(let i=1;i<p.length;i++){const [x,y]=p[i-1],[u,v]=p[i],d=Math.hypot(u-x,v-y),a=(v-y)*w/d,b=(x-u)*w/d;F([[x,y],[u,v],[u+a,v+b],[x+a,y+b]],gold)}}
 T('SATURDAY • 9 AM',57,207,23,true);T('TOWN HALL',87,235,22,true)
})
add(118,232,'Club activity votes',(B,T,F)=>{
 B(8,43,304,182)
 for(let i=0;i<=4;i++){B(96+i*48,55,1,137,'#a9bacc');T(String(i*3),91+i*48,213,14,true)}
 ;[['Music',6],['Drawing',12],['Dance',9]].forEach(([s,v],i)=>{
 let y=62+i*45;T(s,16,y+20,16,true);B(96,y,v*16,29,teal)
 if(i===1)for(let j=0;j<15;j++)B(103+j*12,y+3,2,23,white)
 if(i===2)for(let j=0;j<3;j++)B(99,y+5+j*8,138,2,white)
 })
 B(95,55,2,139,ink);B(95,193,194,2,ink)
})
add(120,267,'Seed planting • Video plan',(B,T,F,R,dot)=>{
 for(let i=0;i<2;i++){
 const x=82+156*i;B(x-73,42,145,215)
 T('Frame '+(i+1),x-30,62,15,true)
 F([[x-34,116],[x+34,116],[x+25,148],[x-25,148]],rust);B(x-38,112,76,8,'#cc7044')
 if(!i){dot(x,92,6,rust);B(x-1,100,2,7,ink);F([[x-5,105],[x+5,105],[x,111]],ink)}
 else{F([[x-34,112],[x,101],[x+34,112]],'#64452d');for(let j=0;j<6;j++)dot(x-10+j*4,78+j%3*8,2.7,'#64452d')}
 T('Voice',x-64,169,14,true,teal);T(i?'Use just a':'Place one seed.',x-64,186);if(i)T('little soil.',x-64,203)
 T('Caption',x-64,227,14,true,teal);T(i?'[blank]':'Place one seed.',x-64,246)
 }
})
})();