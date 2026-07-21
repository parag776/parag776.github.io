
async function pause(ms){
    return new Promise((res)=>{
        setTimeout(()=>{
            res();
        }, ms)
    });
}

const words = ["Competitive Programming", "Quantitative Development", "Web Development"];
let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

const typeTime = 50;
const waitTime = 400;

async function type() {
  currentWord = words[i];
  if (isDeleting) {
    document.getElementById("typewriter").textContent = currentWord.substring(0, j-1);
    j--;
    if (j == 0) {
      isDeleting = false;
      i++;
      if (i == words.length) {
        i = 0;
      }
    }
  } else {
    document.getElementById("typewriter").textContent = currentWord.substring(0, j+1);
    j++;
    if (j == currentWord.length) {
      isDeleting = true;
      await pause(waitTime);
    }
  }
  setTimeout(type, typeTime);
}

type();