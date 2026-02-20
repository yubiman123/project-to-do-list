export const initialTodos = [
  { id: '1', title: 'Buy groceries', completed: false },
  { id: '2', title: 'Read a book', completed: true },
  { id: '3', title: 'Walk the dog', completed: false }
];

export const config = {
  formSelector: '.form',
  inputSelector: '.form__input',
  submitButtonSelector: '.form__submit',
  inactiveButtonClass: 'form__submit_disabled',
  inputErrorClass: 'form__input_type_error',
  errorClass: 'form__input-error_active'
};
