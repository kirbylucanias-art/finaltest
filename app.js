// =============================
// CONFIGURATION (EDIT HERE)
// =============================
console.log("App JS loaded");
const monthsaryData = {
  1: {
    name: "1st Monthsary ❤️",
    link: "file:///C:/Users/USER/OneDrive/Desktop/practice/wew.html",
    unlocked: true
  },
  2: {
    name: "2nd Monthsary ❤️",
    link: "C:/Users/USER/OneDrive/Desktop/practice/second.html",
    unlocked: true
  },
  3: {
    name: "3rd Monthsary ❤️",
    link: "monthsary3.html",
    unlocked: false
  }
};

// =============================
// RENDER UI
// =============================

const container = document.getElementById("container");

function renderMonthsaries() {
  Object.keys(monthsaryData).forEach(key => {
    const item = monthsaryData[key];

    const card = document.createElement("div");
    card.classList.add("card");

    if (item.unlocked) {
      card.classList.add("unlocked");
      card.innerText = item.name;

      card.onclick = () => {
        window.location.href = item.link;
      };
    } else {
      card.innerText = "🔒";
    }

    container.appendChild(card);
  });
}

// =============================
// INIT
// =============================

renderMonthsaries();