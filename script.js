const noteInput = document.getElementById('note-text');
const addBtn = document.getElementById('add-btn');
const notesList = document.getElementById('notes-list');

let notes = JSON.parse(localStorage.getItem('notes')) || [];

function saveNotes() {
    localStorage.setItem('notes', JSON.stringify(notes));
}

function renderNotes() {
    notesList.innerHTML = '';
    notes.forEach((note, index) => {
        const noteDiv = document.createElement('div');
        noteDiv.classList.add('note');

        const text = document.createElement('p');
        text.textContent = note;

        const buttons = document.createElement('div');
        buttons.classList.add('note-buttons');

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Редактировать';
        editBtn.classList.add('edit-btn');
        editBtn.onclick = () => editNote(index);

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Удалить';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.onclick = () => deleteNote(index);

        buttons.appendChild(editBtn);
        buttons.appendChild(deleteBtn);
        noteDiv.appendChild(text);
        noteDiv.appendChild(buttons);
        notesList.appendChild(noteDiv);
    });
}

function addNote() {
    const text = noteInput.value.trim();
    if (text === '') return alert('Введите текст заметки!');
    notes.push(text);
    saveNotes();
    noteInput.value = '';
    renderNotes();
}

function deleteNote(index) {
    notes.splice(index, 1);
    saveNotes();
    renderNotes();
}

function editNote(index) {
    const currentText = notes[index];
    const newText = prompt('Изменить заметку:', currentText);
    if (newText === null) return; // если нажали "Отмена"
    const trimmed = newText.trim();
    if (trimmed === '') return alert('Заметка не может быть пустой!');
    notes[index] = trimmed;
    saveNotes();
    renderNotes();
}



// ====== Тема (светлая / тёмная) ======
const themeToggle = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme') || 'light';

if (currentTheme === 'dark') {
    document.body.classList.add('dark');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});


addBtn.addEventListener('click', addNote);
renderNotes();
