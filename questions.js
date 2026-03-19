

const questionBank = (function(){
  const raw = [
    
    {text:"Capital of Australia?",                           opts:["Sydney","Melbourne","Canberra","Perth"],             ans:2, topic:"Geography",  diff:"easy"},
    {text:"Which planet is known as the Red Planet?",        opts:["Earth","Mars","Jupiter","Venus"],                   ans:1, topic:"Science",     diff:"easy"},
    {text:"Who discovered gravity?",                         opts:["Newton","Einstein","Galileo","Tesla"],              ans:0, topic:"Science",     diff:"easy"},
    {text:"Largest ocean in the world?",                     opts:["Atlantic","Indian","Pacific","Arctic"],             ans:2, topic:"Geography",   diff:"easy"},
    {text:"Which country has the largest population?",       opts:["India","USA","China","Russia"],                     ans:0, topic:"Geography",   diff:"medium"},
    {text:"Which gas do plants absorb?",                     opts:["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"],    ans:2, topic:"Science",     diff:"easy"},
    {text:"National animal of India?",                       opts:["Lion","Tiger","Elephant","Leopard"],                ans:1, topic:"General",     diff:"easy"},
    {text:"Which is the fastest land animal?",               opts:["Lion","Cheetah","Tiger","Horse"],                   ans:1, topic:"Science",     diff:"easy"},
    {text:"Who is known as Father of Computer?",             opts:["Charles Babbage","Alan Turing","Bill Gates","Steve Jobs"], ans:0, topic:"History", diff:"medium"},
    {text:"Which is the smallest continent?",                opts:["Asia","Europe","Australia","Africa"],               ans:2, topic:"Geography",   diff:"easy"},
    {text:"Which is the largest desert?",                    opts:["Sahara","Gobi","Thar","Kalahari"],                  ans:0, topic:"Geography",   diff:"medium"},
    {text:"Which metal is liquid at room temperature?",      opts:["Iron","Mercury","Gold","Silver"],                   ans:1, topic:"Science",     diff:"medium"},
    {text:"How many days are in a leap year?",               opts:["365","366","364","360"],                            ans:1, topic:"General",     diff:"easy"},
    {text:"Which is the longest river?",                     opts:["Amazon","Nile","Ganga","Yangtze"],                  ans:1, topic:"Geography",   diff:"medium"},
    {text:"Which organ pumps blood?",                        opts:["Brain","Heart","Lungs","Kidney"],                   ans:1, topic:"Science",     diff:"easy"},
    {text:"Which is the national bird of India?",            opts:["Peacock","Sparrow","Eagle","Parrot"],               ans:0, topic:"General",     diff:"easy"},
    {text:"Which planet is the largest?",                    opts:["Earth","Mars","Jupiter","Saturn"],                  ans:2, topic:"Science",     diff:"easy"},
    {text:"Which gas do humans breathe in?",                 opts:["CO2","Oxygen","Nitrogen","Helium"],                 ans:1, topic:"Science",     diff:"easy"},
    {text:"Who wrote the Ramayana?",                         opts:["Valmiki","Tulsidas","Kalidas","Vyas"],              ans:0, topic:"History",     diff:"medium"},
    {text:"Which country invented paper?",                   opts:["India","China","Japan","USA"],                      ans:1, topic:"History",     diff:"medium"},
    {text:"Which is the coldest place on Earth?",            opts:["Antarctica","Arctic","Russia","Canada"],            ans:0, topic:"Geography",   diff:"easy"},
    {text:"Which is the largest animal on Earth?",           opts:["Elephant","Blue Whale","Giraffe","Shark"],          ans:1, topic:"Science",     diff:"easy"},
    {text:"Which is the national flower of India?",          opts:["Rose","Lotus","Lily","Sunflower"],                  ans:1, topic:"General",     diff:"easy"},
    {text:"Which country is known as Land of Rising Sun?",   opts:["China","Japan","Korea","Thailand"],                 ans:1, topic:"Geography",   diff:"easy"},
    {text:"Which is the hardest natural substance?",         opts:["Iron","Gold","Diamond","Silver"],                   ans:2, topic:"Science",     diff:"medium"},
    {text:"Which vitamin do we get from sunlight?",          opts:["A","B","C","D"],                                    ans:3, topic:"Science",     diff:"medium"},
    {text:"Which is the fastest bird?",                      opts:["Eagle","Falcon","Parrot","Owl"],                    ans:1, topic:"Science",     diff:"medium"},
    {text:"Which instrument measures temperature?",          opts:["Barometer","Thermometer","Hygrometer","Altimeter"],ans:1, topic:"Science",     diff:"easy"},
    {text:"Which is the largest continent?",                 opts:["Asia","Africa","Europe","Australia"],               ans:0, topic:"Geography",   diff:"easy"},
    {text:"Which is the smallest country in the world?",     opts:["Monaco","Vatican City","Malta","Bhutan"],           ans:1, topic:"Geography",   diff:"medium"},
    {text:"Which gas is used in balloons?",                  opts:["Oxygen","Helium","CO2","Nitrogen"],                 ans:1, topic:"Science",     diff:"easy"},
    {text:"Which organ helps in breathing?",                 opts:["Heart","Lungs","Kidney","Brain"],                   ans:1, topic:"Science",     diff:"easy"},
    {text:"Which is the tallest mountain in the world?",     opts:["K2","Everest","Kangchenjunga","Makalu"],            ans:1, topic:"Geography",   diff:"easy"},
    {text:"Which country has the Taj Mahal?",                opts:["India","Pakistan","Nepal","Bangladesh"],            ans:0, topic:"History",     diff:"easy"},
    {text:"Which is the largest island?",                    opts:["Greenland","Australia","Sri Lanka","Madagascar"],   ans:0, topic:"Geography",   diff:"medium"},
    {text:"Which of these is a primary color?",              opts:["Red","Green","Black","White"],                      ans:0, topic:"General",     diff:"easy"},
    {text:"Which of these is NOT a planet?",                 opts:["Earth","Mars","Sun","Jupiter"],                     ans:2, topic:"Science",     diff:"easy"},
    {text:"Which is the unit of speed?",                     opts:["kg","meter","km/h","second"],                       ans:2, topic:"Science",     diff:"easy"},
    {text:"Which is the largest organ in the human body?",   opts:["Skin","Heart","Liver","Brain"],                     ans:0, topic:"Science",     diff:"medium"},
    {text:"Which is the currency of USA?",                   opts:["Dollar","Euro","Rupee","Yen"],                      ans:0, topic:"General",     diff:"easy"},
    {text:"Which is the largest lake in the world?",         opts:["Victoria","Superior","Baikal","Caspian"],           ans:3, topic:"Geography",   diff:"hard"},
    {text:"Which is the smallest bone in the human body?",   opts:["Femur","Stapes","Skull","Rib"],                     ans:1, topic:"Science",     diff:"hard"},
    {text:"Which is the tallest animal?",                    opts:["Elephant","Giraffe","Horse","Camel"],               ans:1, topic:"Science",     diff:"easy"},
    {text:"Which is the national game of India?",            opts:["Cricket","Hockey","Football","Kabaddi"],            ans:1, topic:"General",     diff:"easy"},
    {text:"Which is the fastest fish?",                      opts:["Shark","Sailfish","Tuna","Salmon"],                 ans:1, topic:"Science",     diff:"hard"},
    {text:"What is the boiling point of water?",             opts:["90°C","100°C","80°C","70°C"],                       ans:1, topic:"Science",     diff:"easy"},
    {text:"What is the freezing point of water?",            opts:["0°C","10°C","5°C","-5°C"],                          ans:0, topic:"Science",     diff:"easy"},
    {text:"In which year did World War II end?",             opts:["1943","1944","1945","1946"],                        ans:2, topic:"History",     diff:"medium"},
    {text:"Who painted the Mona Lisa?",                      opts:["Van Gogh","Da Vinci","Picasso","Rembrandt"],        ans:1, topic:"History",     diff:"medium"},
    {text:"How many sides does a hexagon have?",             opts:["5","6","7","8"],                                    ans:1, topic:"General",     diff:"easy"},
    {text:"Chemical symbol for Gold?",                       opts:["Go","Gd","Au","Ag"],                                ans:2, topic:"Science",     diff:"medium"},

    // ── SET 2 ──
    {text:"Which planet is closest to the Sun?",             opts:["Earth","Mercury","Venus","Mars"],                   ans:1, topic:"Science",     diff:"easy"},
    {text:"Which organ purifies blood?",                     opts:["Heart","Kidney","Lungs","Brain"],                   ans:1, topic:"Science",     diff:"medium"},
    {text:"Who invented the telephone?",                     opts:["Newton","Edison","Alexander Graham Bell","Tesla"],  ans:2, topic:"History",     diff:"medium"},
    {text:"Which is the longest bone in the body?",          opts:["Femur","Tibia","Skull","Rib"],                      ans:0, topic:"Science",     diff:"medium"},
    {text:"Which is the smallest planet?",                   opts:["Mercury","Mars","Venus","Earth"],                   ans:0, topic:"Science",     diff:"easy"},
    {text:"Capital of USA?",                                 opts:["New York","Washington DC","Chicago","LA"],          ans:1, topic:"Geography",   diff:"easy"},
    {text:"National fruit of India?",                        opts:["Apple","Mango","Banana","Orange"],                  ans:1, topic:"General",     diff:"easy"},
    {text:"Which is the largest forest?",                    opts:["Amazon","Congo","Taiga","Sundarbans"],              ans:0, topic:"Geography",   diff:"medium"},
    {text:"Main gas present in air?",                        opts:["Oxygen","Nitrogen","CO2","Hydrogen"],               ans:1, topic:"Science",     diff:"easy"},
    {text:"Largest internal organ of the body?",             opts:["Liver","Heart","Brain","Kidney"],                   ans:0, topic:"Science",     diff:"medium"},
    {text:"Which country is famous for pizza?",              opts:["France","Italy","USA","Spain"],                     ans:1, topic:"General",     diff:"easy"},
    {text:"Which is the tallest building in the world?",     opts:["Burj Khalifa","Eiffel Tower","Empire State","Shanghai Tower"], ans:0, topic:"General", diff:"easy"},
    {text:"National tree of India?",                         opts:["Neem","Peepal","Banyan","Mango"],                   ans:2, topic:"General",     diff:"medium"},
    {text:"Which is the largest bird?",                      opts:["Eagle","Ostrich","Peacock","Sparrow"],              ans:1, topic:"Science",     diff:"easy"},
    {text:"Which is the smallest state in India?",           opts:["Goa","Sikkim","Tripura","Manipur"],                 ans:0, topic:"Geography",   diff:"medium"},
    {text:"Which is the largest state in India?",            opts:["UP","Maharashtra","Rajasthan","MP"],                ans:2, topic:"Geography",   diff:"medium"},
    {text:"Which river flows through Egypt?",                opts:["Amazon","Nile","Ganga","Yangtze"],                  ans:1, topic:"Geography",   diff:"easy"},
    {text:"Which is the hottest planet?",                    opts:["Mars","Venus","Mercury","Earth"],                   ans:1, topic:"Science",     diff:"medium"},
    {text:"Which is the first element in the periodic table?",opts:["Oxygen","Hydrogen","Helium","Carbon"],            ans:1, topic:"Science",     diff:"easy"},
    {text:"Which is the biggest volcano?",                   opts:["Etna","Mauna Loa","Fuji","Vesuvius"],              ans:1, topic:"Geography",   diff:"hard"},
    {text:"Which is the longest wall in the world?",         opts:["Berlin Wall","Great Wall of China","Hadrian Wall","None"], ans:1, topic:"History", diff:"easy"},
    {text:"Currency of Japan?",                              opts:["Yuan","Won","Yen","Dollar"],                        ans:2, topic:"General",     diff:"easy"},
    {text:"Currency of UK?",                                 opts:["Euro","Pound","Dollar","Yen"],                      ans:1, topic:"General",     diff:"easy"},
    {text:"Chemical formula of salt?",                       opts:["NaCl","KCl","CaCl2","MgCl2"],                      ans:0, topic:"Science",     diff:"medium"},
    {text:"Boiling point of alcohol (ethanol)?",             opts:["78°C","100°C","50°C","90°C"],                       ans:0, topic:"Science",     diff:"hard"},
    {text:"Which is the most spoken language in the world?", opts:["English","Chinese","Hindi","Spanish"],              ans:1, topic:"General",     diff:"medium"},
    {text:"Capital of France?",                              opts:["Paris","London","Rome","Berlin"],                   ans:0, topic:"Geography",   diff:"easy"},
    {text:"Capital of Germany?",                             opts:["Berlin","Munich","Frankfurt","Hamburg"],            ans:0, topic:"Geography",   diff:"easy"},
    {text:"Capital of Italy?",                               opts:["Rome","Venice","Milan","Naples"],                   ans:0, topic:"Geography",   diff:"easy"},
    {text:"Capital of China?",                               opts:["Beijing","Shanghai","Hong Kong","Wuhan"],           ans:0, topic:"Geography",   diff:"easy"},
    {text:"Capital of Russia?",                              opts:["Moscow","Kazan","Sochi","Omsk"],                    ans:0, topic:"Geography",   diff:"easy"},
    {text:"Capital of Canada?",                              opts:["Toronto","Ottawa","Vancouver","Montreal"],          ans:1, topic:"Geography",   diff:"medium"},
    {text:"Capital of Brazil?",                              opts:["Rio","Brasilia","Sao Paulo","Salvador"],            ans:1, topic:"Geography",   diff:"medium"},
    {text:"Capital of South Korea?",                         opts:["Seoul","Busan","Incheon","Daegu"],                  ans:0, topic:"Geography",   diff:"easy"},
    {text:"Capital of UAE?",                                 opts:["Dubai","Abu Dhabi","Sharjah","Ajman"],              ans:1, topic:"Geography",   diff:"medium"},
    {text:"Which is the fastest car brand?",                 opts:["Bugatti","Ferrari","Lamborghini","BMW"],            ans:0, topic:"General",     diff:"medium"},
    {text:"Which is the strongest muscle in the body?",      opts:["Heart","Jaw","Leg","Arm"],                          ans:1, topic:"Science",     diff:"hard"},
    {text:"Which is the smallest ocean?",                    opts:["Arctic","Indian","Pacific","Atlantic"],             ans:0, topic:"Geography",   diff:"medium"},
    {text:"Which is the longest railway network?",           opts:["India","USA","China","Russia"],                     ans:0, topic:"General",     diff:"hard"},
    {text:"Which is the biggest dam?",                       opts:["Bhakra","Tehri","Three Gorges","Hoover"],           ans:2, topic:"General",     diff:"hard"},
    {text:"Which is the biggest airport by traffic?",        opts:["Dubai","Delhi","Atlanta","Beijing"],                ans:2, topic:"General",     diff:"hard"},
    {text:"Which is the largest religion in the world?",     opts:["Hindu","Islam","Christianity","Buddhism"],          ans:2, topic:"General",     diff:"medium"},
    {text:"Most spoken language in India?",                  opts:["Hindi","English","Marathi","Tamil"],                ans:0, topic:"General",     diff:"easy"},
    {text:"National currency of India?",                     opts:["Dollar","Rupee","Euro","Yen"],                      ans:1, topic:"General",     diff:"easy"},
    {text:"Biggest river in India?",                         opts:["Ganga","Yamuna","Godavari","Narmada"],              ans:0, topic:"Geography",   diff:"easy"},
    {text:"Which is the largest IT company in India?",       opts:["TCS","Infosys","Wipro","HCL"],                      ans:0, topic:"General",     diff:"medium"},
    {text:"Financial capital of India?",                     opts:["Delhi","Mumbai","Chennai","Kolkata"],               ans:1, topic:"General",     diff:"easy"},
    {text:"Space agency of India?",                          opts:["NASA","ISRO","ESA","CNSA"],                         ans:1, topic:"Science",     diff:"easy"},
    {text:"Space agency of USA?",                            opts:["NASA","ISRO","ESA","CNSA"],                         ans:0, topic:"Science",     diff:"easy"},
    {text:"Which is the closest star to Earth?",             opts:["Sun","Sirius","Alpha Centauri","Polaris"],          ans:0, topic:"Science",     diff:"easy"},
    {text:"Which is the brightest star (besides Sun)?",      opts:["Sun","Sirius","Polaris","Vega"],                    ans:1, topic:"Science",     diff:"hard"},
    {text:"Which is the tech hub of India?",                 opts:["Mumbai","Delhi","Bangalore","Pune"],                ans:2, topic:"General",     diff:"easy"},
    {text:"In which country is Silicon Valley?",             opts:["USA","India","China","Japan"],                      ans:0, topic:"General",     diff:"easy"},
  ];

  
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  
  return shuffle(raw).map((q, id) => {
    
    const indexed = q.opts.map((o, i) => ({ text: o, correct: i === q.ans }));
    const shuffledOpts = shuffle(indexed);
    return {
      id,
      text:       q.text,
      options:    shuffledOpts.map(o => o.text),
      correct:    shuffledOpts.findIndex(o => o.correct),
      topic:      q.topic,
      difficulty: q.diff,
    };
  });
})();
