function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();
  if (text === "") return;

  const note = document.createElement("div");
  note.className = "sticky-note";
  note.textContent = text;

  // Toggle complete on click (except delete button)
  note.onclick = function(e) {
    if (e.target.className !== "delete-btn") {
      note.classList.toggle("completed");
    }
  };

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "×";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = function(e) {
    e.stopPropagation();
    note.remove();
  };
  note.appendChild(deleteBtn);

  // Optional: small Miffy icon on note
  const miffyIcon = document.createElement("img");
  miffyIcon.src = "https://upload.wikimedia.org/wikipedia/commons/f/fb/Miffy_face.webp";
  miffyIcon.className = "miffy-icon";
  note.appendChild(miffyIcon);

  document.getElementById("taskContainer").appendChild(note);

  input.value = "";
}