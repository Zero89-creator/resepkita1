function bukaResep() {
  document.getElementById("loading").style.display = "flex";
  document.getElementById("mainContent").style.display = "none";
  setTimeout(() => {
    document.getElementById("loading").style.display = "none";
    document.getElementById("detailPage").style.display = "block";
  }, 3000);
}

function kembaliKeHome() {
  document.getElementById("detailPage").style.display = "none";
  document.getElementById("mainContent").style.display = "block";
}

function setTheme(mode) {
  const body = document.body;
  if (mode === "dark") {
    body.classList.add("dark-mode");
  } else {
    body.classList.remove("dark-mode");
  }
}