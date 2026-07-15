const themeToggle = document.querySelector("#themeToggle");
const themeIcon = themeToggle.querySelector("i");
const bgVideo = document.querySelector(".bg-video");
const bgVideoSource = bgVideo.querySelector("source");
const timeBox = document.querySelector("#digitalTime");
const ampmBox = document.querySelector("#meridiem");
const dayBox = document.querySelector("#dayName");
const yearBox = document.querySelector("#yearNum");
const dateBox = document.querySelector("#fullDate");
const weatherLocation = document.querySelector(".weather-location");
const weatherDate = document.querySelector(".weather-date");
const weatherTemp = document.querySelector(".weather-temp");
const weatherDesc = document.querySelector(".weather-desc");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const feelsLike = document.querySelector(".feels-like");
const locationDesc = document.querySelector(".location-desc");
const weatherIcon = document.querySelector("#weather-icon");
const quoteTexts = document.querySelectorAll(".quote-text");
const quoteAuthors = document.querySelectorAll(".quote-author");
const quoteNextBtns = document.querySelectorAll(".next-quote");
const todoForm = document.querySelector(".todo-form");
const todoList = document.querySelector("#todoList");
const todoTotalCount = document.querySelector("#totalCount");
const todoDoneCount = document.querySelector("#doneCount");
const todoCardNum = document.querySelector(".num");
const todoCardTotal = document.querySelector(".total");
const todoEmpty = document.querySelector(".empty");
const homeBoxes = document.querySelector(".boxes");
const todoBox = document.querySelector(".box2");
const plannerBox = document.querySelector(".box3");
const goalsBox = document.querySelector(".box4");
const timerBox = document.querySelector(".box5");
const quoteBox = document.querySelector(".box7");
const activityPages = document.querySelector(".activity-pages");
const todoPage = document.querySelector(".todo-page");
const backBtn = document.querySelectorAll(".back-btn");
const slotInput = document.querySelectorAll(".slot-input");
const dailyPlannerPage = document.querySelector(".daily-planner-page");
const activityPage = document.querySelectorAll(".activity-page");
const goalForm = document.querySelector("#goalForm");
const goalInput = document.querySelector("#goalInput");
const goalList = document.querySelector("#goalList");
const goalEmpty = document.querySelector("#goalEmpty");
const progressFill = document.querySelector("#progressFill");
const progressText = document.querySelector("#progressText");
const completeGoals = document.querySelector(".complete-goals");
const totalGoals = document.querySelector(".total-goals");
const dailyGoals = document.querySelector(".daily-goals");
const timerDisplay = document.querySelector("#timerDisplay");
const sessionLabel = document.querySelector("#sessionLabel");
const startBtn = document.querySelector("#startBtn");
const pauseBtn = document.querySelector("#pauseBtn");
const resetBtn = document.querySelector("#resetBtn");
const pomodoroPage = document.querySelector(".pomodoro-page");
const nextAmPm = document.querySelector(".next-ampm");
const timeDigit = document.querySelector(".time-digit");
const quotePage = document.querySelector(".quote-page");
const logo = document.querySelector(".logo");

const dayNames = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function addZero(num) {
  return num < 10 ? "0" + num : "" + num;
}

function updateLiveDateTime() {
  const now = new Date();

  let hours = now.getHours();
  const mins = now.getMinutes();
  const secs = now.getSeconds();

  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  if (hours === 0) hours = 12;

  timeBox.firstChild.textContent =
    addZero(hours) + ":" + addZero(mins) + ":" + addZero(secs);
  ampmBox.textContent = ampm;

  dayBox.textContent = dayNames[now.getDay()];
  yearBox.textContent = now.getFullYear();
  dateBox.textContent =
    now.getDate() + " " + monthNames[now.getMonth()] + ", " + now.getFullYear();

  setInterval(updateLiveDateTime, 1000);
}

updateLiveDateTime();

const videoSources = {
  morning: "/video/background3.mp4",
  afternoon: "/video/background2.mp4",
  evening: "/video/background2.mp4",
  night: "/video/background1.mp4",
};

function getVideoForHour(hour) {
  if (hour >= 5 && hour < 12) return videoSources.morning;
  if (hour >= 12 && hour < 17) return videoSources.afternoon;
  if (hour >= 17 && hour < 19) return videoSources.evening;
  return videoSources.night;
}

function updateBackgroundVideo() {
  const hour = new Date().getHours();
  const newSrc = getVideoForHour(hour);

  if (bgVideoSource.getAttribute("src") !== newSrc) {
    bgVideoSource.setAttribute("src", newSrc);
    bgVideo.load();
    bgVideo.play();
  }
}

updateBackgroundVideo();
setInterval(updateBackgroundVideo, 5 * 60 * 1000);

navigator.geolocation.getCurrentPosition(success, (err) => console.error(err), {
  enableHighAccuracy: true,
  timeout: 10000,
  maximumAge: 0,
});
async function success(position) {
  weatherTemp.textContent = "--°";
  weatherDesc.textContent = "Loading...";
  wind.textContent = "--";
  feelsLike.textContent = "--";
  humidity.textContent = "--";
  weatherLocation.textContent = "Loading...";
  locationDesc.textContent = "";
  try {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    const apiKey = "377f1875022d8951596f23ad43a8afac";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`,
    );

    if (!response.ok) {
      throw new Error("Failed to fetch weather");
    }

    const data = await response.json();
    console.log(data);

    const temperature = Math.floor(data.main.temp);
    const feelsLike1 = Math.floor(data.main.feels_like);
    const windKmH = (data.wind.speed * 3.6).toFixed(1);

    weatherTemp.textContent = `${temperature}°`;
    weatherDesc.textContent = data.weather[0].description;
    wind.textContent = `${windKmH} km/h`;
    feelsLike.textContent = `${feelsLike1}°`;
    humidity.textContent = `${data.main.humidity}%`;

    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    const locationResponse = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`,
    );

    if (!locationResponse.ok) {
      throw new Error("Failed to fetch location");
    }

    const locationData = await locationResponse.json();

    weatherLocation.innerHTML = `
      <i class="fa-solid fa-location-dot" style="color:red"></i>
      ${locationData.city}
    `;

    locationDesc.textContent = `${locationData.principalSubdivision}, ${locationData.countryName} [${locationData.continentCode}]`;
  } catch (error) {
    console.error(error);

    weatherTemp.textContent = "--°";
    weatherDesc.textContent = "Unable to load weather";
    wind.textContent = "--";
    feelsLike.textContent = "--";
    humidity.textContent = "--";
    weatherLocation.textContent = "Location unavailable";
    locationDesc.textContent = "";
  }
}

async function getQuote() {
  const apiKey = "6jc2w61NXuqFOXDWMFh0aIX8vF16DiUmkPbl815v";
  quoteNextBtns.forEach((btn) => {
    btn.disabled = true;
    btn.style.background = "grey";
  });

  quoteTexts.forEach((text) => {
    text.textContent = "Loading...";
  });

  quoteAuthors.forEach((author) => {
    author.textContent = "— Loading...";
  });

  try {
    const response = await fetch(
      "https://api.api-ninjas.com/v2/randomquotes?categories=inspirational,success,wisdom,",
      {
        headers: {
          "X-Api-Key": apiKey,
        },
      },
    );

    if (!response.ok) {
      throw new Error("Failed to fetch quote");
    }

    const data = await response.json();

    quoteTexts.forEach((text) => {
      text.textContent = data[0].quote;
    });

    quoteAuthors.forEach((author) => {
      author.textContent = `— ${data[0].author || "Unknown"}`;
    });
  } catch (error) {
    console.error(error);

    quoteTexts.forEach((text) => {
      text.textContent = "Failed to load quote.";
    });

    quoteAuthors.forEach((author) => {
      author.textContent = "Please try again.";
    });
  } finally {
    quoteNextBtns.forEach((btn) => {
      btn.disabled = false;
      btn.style.background = "var(--brass)";
    });
  }
}

getQuote();

quoteNextBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    getQuote();
  });
});
const todoListItems = JSON.parse(localStorage.getItem("todoListItems")) || [];

noTodo();
todoUI();
todoStatus();
function todoUI() {
  todoList.innerHTML = "";
  todoListItems.forEach((elem) => {
    todoList.innerHTML += `<li class="${elem.important ? "starred" : ""} ${elem.completed ? "done" : ""}" data-id="${elem.id}">
              <h1><span>${elem.title}</span></h1>
              <div class="todo-actions">
                <button class="important" title="Important">
                  <i class="fa-solid fa-star"></i>
                </button>
                <button class="complete" title="Complete">
                  <i class="fa-solid fa-check"></i>
                </button>
                <button class="dlt-todo" title="Delete">
                  <i class="fa-solid fa-trash"></i>
                </button>
              </div>
            </li>`;
  });
}
todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (e.target.todo.value.trim() === "") {
    return;
  }
  const title = e.target.todo.value;

  todoListItems.push({
    title,
    id: Date.now(),
    completed: false,
    important: false,
  });
  localStorage.setItem("todoListItems", JSON.stringify(todoListItems));

  todoUI();
  todoStatus();
  e.target.reset();
  noTodo();
});

todoList.addEventListener("click", (e) => {
  if (e.target.closest(".important")) {
    const li = e.target.closest("li");

    const id = Number(li.dataset.id);
    const todo = todoListItems.find((item) => item.id === id);
    todo.important = !todo.important;
    localStorage.setItem("todoListItems", JSON.stringify(todoListItems));
    todoUI();
  }

  if (e.target.closest(".complete")) {
    const li = e.target.closest("li");
    const id = Number(li.dataset.id);
    const todo = todoListItems.find((item) => item.id === id);
    todo.completed = !todo.completed;
    localStorage.setItem("todoListItems", JSON.stringify(todoListItems));
    todoUI();
  }

  if (e.target.closest(".dlt-todo")) {
    const li = e.target.closest("li");
    const id = Number(li.dataset.id);
    const index = todoListItems.findIndex((item) => item.id === id);

    if (index !== -1) {
      todoListItems.splice(index, 1);
    }
    localStorage.setItem("todoListItems", JSON.stringify(todoListItems));
  }

  noTodo();
  todoUI();
  todoStatus();
});

function todoStatus(imp) {
  todoTotalCount.textContent = `${todoListItems.length} Task`;
  const totalDone = todoListItems.filter((item) => item.completed).length;
  todoDoneCount.textContent = `${totalDone} Done`;
  todoCardNum.textContent = `${totalDone}`;
  todoCardTotal.textContent = `of ${todoListItems.length}`;
}

function noTodo() {
  if (todoListItems.length == 0) {
    todoEmpty.classList.add("show");
  } else {
    todoEmpty.classList.remove("show");
  }
}
function hideAllPages() {
  activityPage.forEach((page) => {
    page.style.display = "none";
  });
}

todoBox.addEventListener("click", () => {
  homeBoxes.style.display = "none";
  activityPages.style.display = "block";
  hideAllPages();
  todoPage.style.display = "block";
});
plannerBox.addEventListener("click", () => {
  homeBoxes.style.display = "none";
  activityPages.style.display = "block";

  hideAllPages();
  dailyPlannerPage.style.display = "block";
});

goalsBox.addEventListener("click", () => {
  homeBoxes.style.display = "none";
  activityPages.style.display = "block";
  hideAllPages();
  dailyGoals.style.display = "block";
});

timerBox.addEventListener("click", () => {
  homeBoxes.style.display = "none";
  activityPages.style.display = "block";
  hideAllPages();
  pomodoroPage.style.display = "block";
});

quoteBox.addEventListener("click", () => {
  homeBoxes.style.display = "none";
  activityPages.style.display = "block";
  hideAllPages();
  quotePage.style.display = "block";
});

backBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    hideAllPages();
    activityPages.style.display = "none";
    homeBoxes.style.display = "grid";
  });
});

logo.addEventListener("click", () => {
  hideAllPages();
  activityPages.style.display = "none";
  homeBoxes.style.display = "grid";
});

const plannerData = JSON.parse(localStorage.getItem("plannerData")) || [];

slotInput.forEach((input) => {
  const slot = input.dataset.slot;

  if (plannerData[slot]) {
    input.value = plannerData[slot];
  }
});

slotInput.forEach((input) => {
  input.addEventListener("input", (e) => {
    const slot = e.target.dataset.slot;
    const value = e.target.value;

    plannerData[slot] = value;

    localStorage.setItem("plannerData", JSON.stringify(plannerData));
  });
});

const goals = JSON.parse(localStorage.getItem("dailyGoals")) || [];

goalUI();
goalStatus();

function goalUI() {
  goalList.innerHTML = "";

  goals.forEach((goal) => {
    goalList.innerHTML += `
      <li class="goal-item ${goal.done ? "done" : ""}" data-id="${goal.id}">
        <button class="goal-check">
          <i class="fa-solid fa-check"></i>
        </button>

        <span class="goal-text">${goal.text}</span>

        <button class="goal-remove">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </li>
    `;
  });

  goalEmpty.classList.toggle("show", goals.length === 0);
}

goalForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = goalInput.value.trim();

  if (text === "") return;

  goals.push({
    id: Date.now(),
    text,
    done: false,
  });

  localStorage.setItem("dailyGoals", JSON.stringify(goals));

  goalInput.value = "";

  goalUI();
  goalStatus();
});

goalList.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;

  const id = Number(li.dataset.id);

  if (e.target.closest(".goal-check")) {
    const goal = goals.find((item) => item.id === id);
    goal.done = !goal.done;
  }

  if (e.target.closest(".goal-remove")) {
    const index = goals.findIndex((item) => item.id === id);

    if (index !== -1) {
      goals.splice(index, 1);
    }
  }

  localStorage.setItem("dailyGoals", JSON.stringify(goals));

  goalUI();
  goalStatus();
});

function goalStatus() {
  const done = goals.filter((item) => item.done).length;

  progressText.textContent = `${done} of ${goals.length} completed`;
  progressFill.style.width = goals.length
    ? `${(done / goals.length) * 100}%`
    : "0%";

  completeGoals.textContent = done;
  totalGoals.textContent = `of ${goals.length}  `;
}

const WORK_DURATION = 25 * 60;

let time = WORK_DURATION;
let timer;

showTime();

function showTime() {
  let min = Math.floor(time / 60);
  let sec = time % 60;

  if (min < 10) {
    min = "0" + min;
  }

  if (sec < 10) {
    sec = "0" + sec;
  }

  timerDisplay.textContent = `${min}:${sec}`;
}

startBtn.addEventListener("click", () => {
  if (timer) {
    return;
  }

  timer = setInterval(() => {
    if (time > 0) {
      time--;
      showTime();
    }

    if (time === 0) {
      clearInterval(timer);
      timer = null;

      sessionLabel.textContent = "Time's Up!";
      alert("Work Session Complete");
    }
  }, 1000);
});

pauseBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;

  sessionLabel.textContent = "Paused";
});

resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;

  time = WORK_DURATION;
  sessionLabel.textContent = "Work Session";

  showTime();
});

function setTheme(theme) {
  document.body.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  if (theme === "light") {
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  } else {
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
  }
}

const savedTheme = localStorage.getItem("theme") || "dark";
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const currentTheme = document.body.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";
  setTheme(newTheme);
});

function updateNextPlan() {
  const now = new Date();

  let hour = now.getHours();
  const minute = now.getMinutes();

  if (minute > 0) {
    hour++;
  }

  if (hour < 6) {
    hour = 6;
  }

  if (hour > 22) {
    timeDigit.textContent = "😴";
    nextAmPm.textContent = "No Plans";
    return;
  }

  const ampm = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  timeDigit.textContent = displayHour;
  nextAmPm.textContent = `${ampm} Next`;
}

updateNextPlan();
setInterval(updateNextPlan, 60000);
