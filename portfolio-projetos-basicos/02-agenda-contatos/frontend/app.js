const API = "/api/contacts";
const form = document.querySelector("#item-form");
const list = document.querySelector("#items");
const feedback = document.querySelector("#feedback");
let editingId = null;
let searchTimer;

async function request(url, options = {}) {
  const response = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "Não foi possível concluir a operação.");
  }
  return response.status === 204 ? null : response.json();
}
function message(text, error = false) {
  feedback.textContent = text;
  feedback.classList.toggle("error", error);
}
function resetForm() {
  editingId = null; form.reset();
  document.querySelector("#form-title").textContent = "Adicionar contato";
  document.querySelector("#submit-button").textContent = "Salvar contato";
  document.querySelector("#cancel-edit").classList.add("hidden");
}
async function loadItems() {
  try {
    const term = document.querySelector("#search").value;
    const items = await request(`${API}?search=${encodeURIComponent(term)}`);
    document.querySelector("#count").textContent = `${items.length} contato(s)`;
    list.replaceChildren();
    if (!items.length) {
      const empty = document.createElement("p"); empty.className = "empty";
      empty.textContent = "Nenhum contato encontrado."; list.append(empty); return;
    }
    items.forEach(renderItem);
  } catch (error) { message(error.message, true); }
}
function renderItem(item) {
  const card = document.createElement("article"); card.className = "item";
  const content = document.createElement("div");
  const name = document.createElement("h3"); name.textContent = item.name;
  const email = document.createElement("p"); email.textContent = item.email;
  const phone = document.createElement("p"); phone.textContent = item.phone || "Telefone não informado";
  content.append(name, email, phone);
  const actions = document.createElement("div"); actions.className = "actions";
  const edit = document.createElement("button"); edit.className = "secondary"; edit.textContent = "Editar";
  edit.addEventListener("click", () => {
    editingId = item.id;
    document.querySelector("#name").value = item.name;
    document.querySelector("#email").value = item.email;
    document.querySelector("#phone").value = item.phone;
    document.querySelector("#form-title").textContent = "Editar contato";
    document.querySelector("#submit-button").textContent = "Atualizar contato";
    document.querySelector("#cancel-edit").classList.remove("hidden");
    document.querySelector("#name").focus();
  });
  const remove = document.createElement("button"); remove.className = "danger"; remove.textContent = "Excluir";
  remove.addEventListener("click", async () => {
    if (!confirm(`Excluir o contato ${item.name}?`)) return;
    try { await request(`${API}/${item.id}`, { method: "DELETE" }); message("Contato excluído."); loadItems(); }
    catch (error) { message(error.message, true); }
  });
  actions.append(edit, remove); card.append(content, actions); list.append(card);
}
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const payload = {
    name: document.querySelector("#name").value.trim(),
    email: document.querySelector("#email").value.trim(),
    phone: document.querySelector("#phone").value.trim()
  };
  try {
    await request(editingId ? `${API}/${editingId}` : API, {
      method: editingId ? "PUT" : "POST", body: JSON.stringify(payload)
    });
    message(editingId ? "Contato atualizado." : "Contato cadastrado.");
    resetForm(); loadItems();
  } catch (error) { message(error.message, true); }
});
document.querySelector("#cancel-edit").addEventListener("click", resetForm);
document.querySelector("#search").addEventListener("input", () => {
  clearTimeout(searchTimer); searchTimer = setTimeout(loadItems, 250);
});
loadItems();
