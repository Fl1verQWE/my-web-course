const form = document.querySelector('#registration-form');
const successMessage = document.querySelector('#success-message');
const subscribersList = document.querySelector('#subscribers-list');
const passwordInput = document.querySelector('#password');
const confirmPasswordInput = document.querySelector('#confirmPassword');
const strengthBar = document.querySelector('#strength-bar');
const strengthLabel = document.querySelector('#strength-label');

const STORAGE_KEY = 'cooklySubscribers';
let successTimeout;

function getSubscribers() {
  try {
    const savedSubscribers = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(savedSubscribers) ? savedSubscribers : [];
  } catch {
    return [];
  }
}

function validateField(fieldName) {
  const value =
    form.elements[fieldName].type === 'checkbox'
      ? form.elements[fieldName].checked
      : form.elements[fieldName].value.trim();

  switch (fieldName) {
    case 'name':
      return value.length >= 2 ? '' : "Ім'я має містити мінімум 2 символи";

    case 'email': {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      return emailPattern.test(value) ? '' : 'Введіть коректний email';
    }

    case 'password': {
      const hasNumber = /\d/.test(value);
      return value.length >= 8 && hasNumber
        ? ''
        : 'Пароль: мінімум 8 символів та 1 цифра';
    }

    case 'confirmPassword':
      return value === passwordInput.value && value !== ''
        ? ''
        : 'Паролі не збігаються';

    case 'age': {
      const age = Number(value);
      return value !== '' && Number.isFinite(age) && age >= 16 && age <= 100
        ? ''
        : 'Вік має бути від 16 до 100';
    }

    case 'terms':
      return value ? '' : 'Необхідно погодитись з умовами';

    default:
      return '';
  }
}

function setFieldState(fieldName, errorMessage) {
  const field = form.elements[fieldName];
  const group = field.closest('.form-group');
  const errorElement = document.querySelector(`#${fieldName}-error`);

  group.classList.remove('error', 'success');

  if (errorMessage) {
    group.classList.add('error');
    errorElement.textContent = errorMessage;
  } else {
    group.classList.add('success');
    errorElement.textContent = '';
  }
}

function checkField(fieldName) {
  const errorMessage = validateField(fieldName);
  setFieldState(fieldName, errorMessage);
  return !errorMessage;
}

const validatedFields = [
  'name',
  'email',
  'password',
  'confirmPassword',
  'age',
  'terms',
];

validatedFields.forEach((fieldName) => {
  const field = form.elements[fieldName];
  const eventName = field.type === 'checkbox' ? 'change' : 'input';

  field.addEventListener('blur', () => checkField(fieldName));

  field.addEventListener(eventName, () => {
    const group = field.closest('.form-group');
    if (group.classList.contains('error')) {
      checkField(fieldName);
    }
  });
});

passwordInput.addEventListener('input', () => {
  updatePasswordStrength();
  const confirmGroup = confirmPasswordInput.closest('.form-group');
  if (
    confirmGroup.classList.contains('error') ||
    confirmGroup.classList.contains('success')
  ) {
    checkField('confirmPassword');
  }
});

function updatePasswordStrength() {
  const password = passwordInput.value;
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const hasUppercase = /[A-Z]/.test(password);

  strengthBar.className = 'strength-bar';

  if (password.length < 8 || !hasNumber) {
    strengthBar.classList.add('weak');
    strengthLabel.textContent = 'Слабкий';
  } else if (hasSpecial && hasUppercase) {
    strengthBar.classList.add('strong');
    strengthLabel.textContent = 'Сильний';
  } else {
    strengthBar.classList.add('medium');
    strengthLabel.textContent = 'Середній';
  }
}

function renderSubscribers() {
  const subscribers = getSubscribers();
  subscribersList.replaceChildren();

  if (subscribers.length === 0) {
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'empty-subscribers';
    emptyMessage.textContent = 'Поки що нікого немає — будь першим!';
    subscribersList.append(emptyMessage);
    return;
  }

  subscribers.forEach((subscriber) => {
    const card = document.createElement('article');
    card.className = 'subscriber-card';

    const name = document.createElement('h3');
    name.textContent = subscriber.name;

    const email = document.createElement('p');
    email.textContent = `Email: ${subscriber.email}`;

    const age = document.createElement('p');
    age.textContent = `Вік: ${subscriber.age}`;

    const date = document.createElement('p');
    date.textContent = `Дата реєстрації: ${subscriber.registeredAt}`;

    card.append(name, email, age, date);
    subscribersList.append(card);
  });
}

function resetVisualStates() {
  validatedFields.forEach((fieldName) => {
    const field = form.elements[fieldName];
    const group = field.closest('.form-group');
    const errorElement = document.querySelector(`#${fieldName}-error`);
    group.classList.remove('error', 'success');
    errorElement.textContent = '';
  });

  strengthBar.className = 'strength-bar';
  strengthLabel.textContent = 'Сила пароля';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  let isFormValid = true;

  validatedFields.forEach((fieldName) => {
    if (!checkField(fieldName)) {
      isFormValid = false;
    }
  });

  if (!isFormValid) return;

  const subscriber = {
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
    age: Number(form.elements.age.value),
    registeredAt: new Date().toLocaleString('uk-UA'),
  };

  const subscribers = getSubscribers();
  subscribers.push(subscriber);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(subscribers));

  renderSubscribers();

  successMessage.textContent = 'Реєстрація успішна!';
  successMessage.classList.add('visible');

  clearTimeout(successTimeout);
  successTimeout = setTimeout(() => {
    successMessage.classList.remove('visible');
    successMessage.textContent = '';
  }, 3000);

  form.reset();
  resetVisualStates();
});

renderSubscribers();
