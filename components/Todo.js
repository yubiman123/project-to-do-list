export default class Todo {
  constructor({ id, title, completed }, handleToggle, handleDelete) {
    this._id = id;
    this._title = title;
    this._completed = completed;
    this._handleToggle = handleToggle;
    this._handleDelete = handleDelete;
  }

  generateTodo() {
    const li = document.createElement('li');
    li.className = 'todo-list__item';
    li.dataset.id = this._id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-list__checkbox';
    checkbox.id = `todo-checkbox-${this._id}`;
    checkbox.checked = this._completed;
    checkbox.addEventListener('change', () => this._handleToggle(this._id, checkbox.checked));

    const label = document.createElement('label');
    label.className = 'todo-list__label';
    label.htmlFor = checkbox.id;
    label.textContent = this._title;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'todo-list__delete';
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => this._handleDelete(this._id, checkbox.checked));

    li.append(checkbox, label, deleteBtn);
    return li;
  }
}
