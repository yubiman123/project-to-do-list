import { initialTodos, config } from './utils/constants.js';
import Todo from './components/Todo.js';
import FormValidator from './components/FormValidator.js';
import Section from './components/Section.js';
import PopupWithForm from './components/PopupWithForm.js';
import TodoCounter from './components/TodoCounter.js';

const todoListSelector = '.todo-list';
const counterSelector = '#todo-counter';
const popupSelector = '#todo-popup';
const addTodoBtn = document.querySelector('#add-todo-btn');

let todos = [...initialTodos];

const todoCounter = new TodoCounter(todos, counterSelector);

const section = new Section({
  items: todos,
  renderer: (item) => {
    const todo = new Todo(item, handleToggle, handleDelete);
    const todoElement = todo.generateTodo();
    section.addItem(todoElement);
  },
  containerSelector: todoListSelector
});

section.renderItems();

function handleToggle(id, checked) {
  const todo = todos.find(t => t.id === id);
  if (!todo) return;
  if (todo.completed !== checked) {
    todo.completed = checked;
    todoCounter.updateCompleted(checked);
  }
}

function handleDelete(id, wasCompleted) {
  todos = todos.filter(t => t.id !== id);
  document.querySelector(`[data-id="${id}"]`).remove();
  todoCounter.updateTotal(false);
  if (wasCompleted) todoCounter.updateCompleted(false);
}

const popupWithForm = new PopupWithForm(popupSelector, (formData) => {
  const newTodo = {
    id: crypto.randomUUID(),
    title: formData.title,
    completed: false
  };
  todos.push(newTodo);
  const todo = new Todo(newTodo, handleToggle, handleDelete);
  const todoElement = todo.generateTodo();
  section.addItem(todoElement);
  todoCounter.updateTotal(true);
  popupWithForm.close();
});

popupWithForm.setEventListeners();

addTodoBtn.addEventListener('click', () => popupWithForm.open());

const formElement = document.querySelector(config.formSelector);
const formValidator = new FormValidator(config, formElement);
formValidator.enableValidation();
