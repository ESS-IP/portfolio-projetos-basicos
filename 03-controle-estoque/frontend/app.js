const API = "/api/products";
const form = document.querySelector("#item-form");
const list = document.querySelector("#items");
const feedback = document.querySelector("#feedback");
let editingId = null;
async function request(url, options = {}) {
  const response = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.detail || "Não foi possível concluir a operação.");
  }
  return response.status === 204 ? null : response.json();
}
function message(text, error = false) {
  feedback.textContent = text; feedback.classList.toggle("error", error);
}
function money(value) {
  return Number(value).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function resetForm() {
  editingId = null; form.reset();
  document.querySelector("#quantity").value = 0;
  document.querySelector("#price").value = 0;
  document.querySelector("#form-title").textContent = "Cadastrar produto";
  document.querySelector("#submit-button").textContent = "Salvar produto";
  document.querySelector("#cancel-edit").classList.add("hidden");
}
async function loadItems() {
  try {
    const items = await request(API);
    document.querySelector("#count").textContent = `${items.length} produto(s)`;
    document.querySelector("#total-products").textContent = items.length;
    document.querySelector("#total-units").textContent = items.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector("#low-stock").textContent = items.filter(item => item.quantity <= 5).length;
    list.replaceChildren();
    if (!items.length) {
      const empty = document.createElement("p"); empty.className = "empty";
      empty.textContent = "Nenhum produto cadastrado."; list.append(empty); return;
    }
    items.forEach(renderItem);
  } catch (error) { message(error.message, true); }
}
function renderItem(item) {
  const card = document.createElement("article"); card.className = "item";
  const content = document.createElement("div");
  const name = document.createElement("h3"); name.textContent = item.name;
  const details = document.createElement("p"); details.textContent = `Código: ${item.sku} · ${money(item.price)} por unidade`;
  const stock = document.createElement("p");
  stock.textContent = `Quantidade: ${item.quantity}${item.quantity <= 5 ? " · Estoque baixo" : ""}`;
  if (item.quantity <= 5) stock.className = "warning";
  content.append(name, details, stock);
  const actions = document.createElement("div"); actions.className = "actions";
  const edit = document.createElement("button"); edit.className = "secondary"; edit.textContent = "Editar";
  edit.addEventListener("click", () => {
    editingId = item.id;
    document.querySelector("#name").value = item.name;
    document.querySelector("#sku").value = item.sku;
    document.querySelector("#quantity").value = item.quantity;
    document.querySelector("#price").value = item.price;
    document.querySelector("#form-title").textContent = "Editar produto";
    document.querySelector("#submit-button").textContent = "Atualizar produto";
    document.querySelector("#cancel-edit").classList.remove("hidden");
    document.querySelector("#name").focus();
  });
  const remove = document.createElement("button"); remove.className = "danger"; remove.textContent = "Excluir";
  remove.addEventListener("click", async () => {
    if (!confirm(`Excluir ${item.name}?`)) return;
    try { await request(`${API}/${item.id}`, { method: "DELETE" }); message("Produto excluído."); loadItems(); }
    catch (error) { message(error.message, true); }
  });
  actions.append(edit, remove); card.append(content, actions); list.append(card);
}
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const payload = {
    name: document.querySelector("#name").value.trim(),
    sku: document.querySelector("#sku").value.trim(),
    quantity: Number(document.querySelector("#quantity").value),
    price: Number(document.querySelector("#price").value)
  };
  try {
    await request(editingId ? `${API}/${editingId}` : API, {
      method: editingId ? "PUT" : "POST", body: JSON.stringify(payload)
    });
    message(editingId ? "Produto atualizado." : "Produto cadastrado.");
    resetForm(); loadItems();
  } catch (error) { message(error.message, true); }
});
document.querySelector("#cancel-edit").addEventListener("click", resetForm);
loadItems();
