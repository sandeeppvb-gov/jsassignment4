const API_URL = "https://jsonplaceholder.typicode.com/users";
let contacts = [];



async function fetchContacts() {
  try {
    const response = await fetch(API_URL);
    contacts = await response.json();
    displayContacts(contacts);
  } catch (error) {
    console.error("Error fetching contacts:", error);
  }
}function displayContacts(data) {
  const list = document.getElementById("contactList");
  list.innerHTML = "";

  data.forEach(contact => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${contact.name} - ${contact.phone}
      <button onclick="deleteContact(${contact.id})">Delete</button>
      <button onclick="editContact(${contact.id})">Edit</button>
    `;
    list.appendChild(li);
  });
}
document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;

  const newContact = { name, phone };

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify(newContact),
      headers: { "Content-Type": "application/json" }
    });

    const data = await response.json();
    contacts.push(data);
    displayContacts(contacts);
  } 
  catch (error) {
    console.error("Error adding contact:", error);
  }
});async function editContact(id) {
  const newName = prompt("Enter new name:");
  const newPhone = prompt("Enter new phone:");

  try {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      body: JSON.stringify({ name: newName, phone: newPhone }),
      headers: { "Content-Type": "application/json" }
    });

    contacts = contacts.map(c =>
      c.id === id ? { ...c, name: newName, phone: newPhone } : c
    );

    displayContacts(contacts);
  } catch (error) {
    console.error("Error updating contact:", error);
  }
}async function deleteContact(id) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    contacts = contacts.filter(c => c.id !== id);
    displayContacts(contacts);
  } catch (error) {
    console.error("Error deleting contact:", error);
  }
}document.getElementById("search").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  const filtered = contacts.filter(contact =>
    contact.name.toLowerCase().includes(value) ||
    contact.phone.includes(value)
  );

  displayContacts(filtered);
});

