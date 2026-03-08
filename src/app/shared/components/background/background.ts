import { Component, AfterViewInit } from '@angular/core';
import hljs from 'highlight.js';

@Component({
    selector: 'app-background',
    imports: [],
    templateUrl: './background.html',
    styleUrl: './background.css'
})

export class BackgroundComponent implements AfterViewInit {
    ngAfterViewInit(): void {
        hljs.highlightAll();
    }

    code = `
function findPythonSoulmate(dev){
  const candidates = [Alice, Bob, Charlie, Delta];
  let match = null;

  for(let person of candidates){
    if(person.likesWhitespace && dev.likesWhitespace){
      match = person;
      break;
    }
  }

  if(match && dev.likesSimplicity){
    dev.partner = match;
    dev.status = engaged;
  } else {
    dev.status = searching;
  }

  return dev;
}
`;

    code2 = `
class Dev {
public:
  bool alive = true;
  void dateCPlusPlus(){
    try {
      hug(CPlusPlus);
      commitToRelationship();
    } catch(SegmentationFault) {
      alive = false;
    }
  }
};

Dev dev;
while(dev.alive){
  dev.dateCPlusPlus();
  refactorLife();
}
`;

    code3 = `
function jsLoveLife(dev){
  const crushes = [React, Vue, Angular];
  let current = crushes[Math.floor(Math.random()*crushes.length)];

  while(dev.energy > 0){
    dev.energy -= 1;
    if(current.framework === 'React'){
      dev.state += 1;
    } else {
      dev.state -= 1;
    }
    current = crushes[Math.floor(Math.random()*crushes.length)];
  }

  return dev.state;
}
`;

    code4 = `
struct Dev {
  likes_safety: bool,
  likes_speed: bool,
  status: Option<&'static str>
}

fn date_rust(mut dev: Dev) -> Dev {
  if dev.likes_safety && dev.likes_speed {
    dev.status = Some("matched");
  } else {
    dev.status = None;
  }

  while dev.status.is_none() {
    dev.likes_safety = true;
    dev.likes_speed = true;
    dev.status = Some("matched");
  }

  dev
}
`;

    code5 = `
function midnightRoutine(dev){
  while(dev.awake){
    dev.coffee++;
    dev.code++;
    if(dev.bugs > 10){
      dev.sleep = false;
      dev.debugging++;
    }
    questionLifeChoices(dev);
  }
  return dev;
}
`;

    code6 = `
function swipeLanguages(dev){
  const langs = {JS:true, Python:true, Rust:true, CPlusPlus:false};
  for(let lang in langs){
    if(langs[lang] && dev.likesPerformance){
      dev.match = lang;
      break;
    }
  }

  if(!dev.match){
    dev.match = "Unknown";
  }

  return dev.match;
}
`;
}