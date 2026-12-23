const API = "/api/tasks";
const form = document.querySelector("#item-form");
const list = document.querySelector("#items");
const feedback = document.querySelector("#feedback");

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "Não foi possível concluir a operação.");
  }
  return response.status === 204 ? null : response.json();
}

function showMessage(message, isError = false) {
  feedback.textContent = message;
  feedback.classList.toggle("error", isError);
}

async function loadItems() {
  try {
    const items = await request(API);
    document.querySelector("#count").textContent = `${items.length} item(ns)`;
    list.replaceChildren();
    if (!items.length) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "Nenhuma tarefa cadastrada. Adicione a primeira acima.";
      list.append(empty);
      return;
    }
    items.forEach(renderItem);
  } catch (error) { showMessage(error.message, true); }
}

function renderItem(item) {
  const card = document.createElement("article");
  card.className = `item ${item.completed ? "completed" : ""}`;
  const content = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = item.title;
  const description = document.createElement("p");
  description.textContent = item.description || "Sem descrição";
  content.append(title, description);

  const actions = document.createElement("div");
  actions.className = "actions";
  const done = document.createElement("button");
  done.className = "secondary";
  done.textContent = item.completed ? "Reabrir" : "Concluir";
  done.addEventListener("click", async () => {
    try {
      await request(`${API}/${item.id}`, {
        method: "PUT",
        body: JSON.stringify({ title: item.title, description: item.description, completed: !item.completed })
      });
      loadItems();
    } catch (error) { showMessage(error.message, true); }
  });
  const remove = document.createElement("button");
  remove.className = "danger";
  remove.textContent = "Excluir";
  remove.addEventListener("click", async () => {
    if (!confirm(`Excluir "${item.title}"?`)) return;
    try { await request(`${API}/${item.id}`, { method: "DELETE" }); loadItems(); }
    catch (error) { showMessage(error.message, true); }
  });
  actions.append(done, remove);
  card.append(content, actions);
  list.append(card);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const payload = {
    title: document.querySelector("#title").value.trim(),
    description: document.querySelector("#description").value.trim()
  };
  try {
    await request(API, { method: "POST", body: JSON.stringify(payload) });
    form.reset();
    showMessage("Tarefa adicionada com sucesso.");
    loadItems();
  } catch (error) { showMessage(error.message, true); }
});

loadItems();
