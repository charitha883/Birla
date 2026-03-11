
// ===== NovaForge Preview Guard =====
const IS_PREVIEW = window.location.protocol === "about:";
if (IS_PREVIEW) {
  console.warn("Preview mode active: backend calls disabled");
}


const API_URL = "http://localhost:5001/api/data";

document.addEventListener("DOMContentLoaded", () => {
  if (!IS_PREVIEW) loadData();
});

async function loadData() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    render(data);
  } catch {
    render([]);
  }
}

async function submitData(e) {
  e.preventDefault();
  if (IS_PREVIEW) return;
  const input = document.getElementById("content");
  if (!input.value) return;
  await fetch(API_URL, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({content: input.value})
  });
  input.value = "";
  loadData();
}

function render(data) {
  const list = document.getElementById("data-list");
  if (!list) return;
  list.innerHTML = "";
  data.forEach(r => {
    const li = document.createElement("li");
    li.textContent = r[1];
    list.appendChild(li);
  });
}
