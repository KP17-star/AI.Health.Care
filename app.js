// =========================
// THEME
// =========================

const themeBtn =
  document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

  document.body.classList.toggle("light");

});

// =========================
// CLOCK
// =========================

function updateClock(){

  const now = new Date();

  document.getElementById("clock")
    .innerText =
    now.toLocaleTimeString();
}

setInterval(updateClock,1000);

// =========================
// SENSOR DATA
// =========================

const heartRate =
  document.getElementById("heartRate");

const spo2 =
  document.getElementById("spo2");

const temperature =
  document.getElementById("temperature");

const emotion =
  document.getElementById("emotion");

const status =
  document.getElementById("status");

const alertBox =
  document.getElementById("alertBox");

function updateHealthData(){

  const hr =
    Math.floor(Math.random()*40)+60;

  const sp =
    Math.floor(Math.random()*5)+95;

  const temp =
    (Math.random()*2+35).toFixed(1);

  heartRate.innerText = hr + " BPM";
  spo2.innerText = sp + "%";
  temperature.innerText = temp + "°C";

  if(hr > 100){

    status.innerText = "Critical";

    alertBox.innerText =
      "⚠ High heart rate detected!";
  }

  else{

    status.innerText = "Stable";

    alertBox.innerText =
      "✅ Patient condition normal";
  }

  updateCharts(hr,sp);
}

setInterval(updateHealthData,3000);

// =========================
// CHARTS
// =========================

const heartChart =
  new Chart(
    document.getElementById("heartChart"),
{

  type:"line",

  data:{

    labels:["1","2","3","4","5","6"],

    datasets:[{

      label:"Heart Rate",

      data:[72,75,78,74,76,73],

      borderWidth:3,

      tension:0.4
    }]
  }
});

const spo2Chart =
  new Chart(
    document.getElementById("spo2Chart"),
{

  type:"line",

  data:{

    labels:["1","2","3","4","5","6"],

    datasets:[{

      label:"SpO2",

      data:[98,97,99,98,96,99],

      borderWidth:3,

      tension:0.4
    }]
  }
});

function updateCharts(hr,sp){

  heartChart.data.datasets[0]
    .data.push(hr);

  heartChart.data.datasets[0]
    .data.shift();

  heartChart.update();

  spo2Chart.data.datasets[0]
    .data.push(sp);

  spo2Chart.data.datasets[0]
    .data.shift();

  spo2Chart.update();
}

// =========================
// ANALYTICS CHART
// =========================

new Chart(
  document.getElementById("analyticsChart"),
{

  type:"bar",

  data:{

    labels:[
      "Mon",
      "Tue",
      "Wed",
      "Thu",
      "Fri",
      "Sat",
      "Sun"
    ],

    datasets:[{

      label:"Weekly Heart Rate",

      data:[
        72,
        75,
        78,
        74,
        80,
        76,
        73
      ],

      borderWidth:1
    }]
  }
});

// =========================
// WEBCAM
// =========================

const video =
  document.getElementById("video");

async function startVideo(){

  try{

    const stream =
      await navigator.mediaDevices
      .getUserMedia({
        video:true
      });

    video.srcObject = stream;
  }

  catch(err){

    console.log(err);
  }
}

startVideo();

// =========================
// FACE API
// =========================

Promise.all([

  faceapi.nets.tinyFaceDetector
    .loadFromUri(
      'https://justadudewhohacks.github.io/face-api.js/models'
    ),

  faceapi.nets.faceExpressionNet
    .loadFromUri(
      'https://justadudewhohacks.github.io/face-api.js/models'
    )

]).then(startEmotionDetection);

function startEmotionDetection(){

  setInterval(async()=>{

    const detection =
      await faceapi
      .detectSingleFace(
        video,
        new faceapi.TinyFaceDetectorOptions()
      )
      .withFaceExpressions();

    if(detection){

      const expressions =
        detection.expressions;

      let max = 0;

      let currentEmotion =
        "Neutral";

      for(let exp in expressions){

        if(expressions[exp] > max){

          max = expressions[exp];

          currentEmotion = exp;
        }
      }

      emotion.innerText =
        currentEmotion.toUpperCase();
    }

  },2000);
}

// =========================
// PAGE NAVIGATION
// =========================

const menus =
  document.querySelectorAll(".menu");

const pages =
  document.querySelectorAll(".page");

const pageTitle =
  document.getElementById("pageTitle");

menus.forEach(menu=>{

  menu.addEventListener("click",()=>{

    menus.forEach(item=>{
      item.classList.remove("active");
    });

    menu.classList.add("active");

    pages.forEach(page=>{
      page.classList.add("hidden");
    });

    const pageName =
      menu.dataset.page;

    document
      .getElementById(pageName+"Page")
      .classList.remove("hidden");

    pageTitle.innerText =
      pageName.charAt(0).toUpperCase()
      + pageName.slice(1);

  });

});

// =========================
// SETTINGS
// =========================

document
.getElementById("lightMode")
.addEventListener("click",()=>{

  document.body.classList.add("light");

});

document
.getElementById("darkMode")
.addEventListener("click",()=>{

  document.body.classList.remove("light");

});