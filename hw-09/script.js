//bill

function splitBill(total, people, tipPercent) {
  if (total <= 0) {
    return 'Помилка: сума рахунку має бути більшою за 0';
  }

  if (people < 1) {
    return 'Помилка: людей має бути щонайменше 1';
  }

  const tip = Number(((total * tipPercent) / 100).toFixed(2));
  const grandTotal = Number((total + tip).toFixed(2));
  const perPerson = Math.ceil(grandTotal / people);

  return {
    perPerson,
    tip,
    grandTotal,
  };
}

//password

function passwordStrength(password) {
  const tips = [];

  const hasLength = password.length >= 8;
  const hasDigits = /[0-9]/.test(password);
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasSymbols = /[!@#$%^&*]/.test(password);

  if (!hasLength) {
    tips.push('Використай щонайменше 8 символів');
  }

  if (!hasDigits) {
    tips.push('Додай хоча б одну цифру');
  }

  if (!hasUppercase || !hasLowercase) {
    tips.push('Використовуй великі та малі літери');
  }

  if (!hasSymbols) {
    tips.push('Додай спеціальний символ (!@#$%^&*)');
  }

  const completed = 4 - tips.length;

  let level;

  if (completed <= 2) {
    level = 'слабкий';
  } else if (completed === 3) {
    level = 'середній';
  } else {
    level = 'надійний';
  }

  return {
    level,
    tips,
  };
}

//generate password

function generatePassword(length, options) {
  if (length < 4) {
    return 'Помилка: мінімальна довжина пароля — 4';
  }

  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const digits = '0123456789';
  const symbols = '!@#$%^&*';

  let availableChars = lowercase;
  let password = [];

  password.push(randomChar(lowercase));

  if (options.useUppercase) {
    availableChars += uppercase;
    password.push(randomChar(uppercase));
  }

  if (options.useDigits) {
    availableChars += digits;
    password.push(randomChar(digits));
  }

  if (options.useSymbols) {
    availableChars += symbols;
    password.push(randomChar(symbols));
  }

  while (password.length < length) {
    password.push(randomChar(availableChars));
  }

  for (let i = password.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [password[i], password[j]] = [password[j], password[i]];
  }

  return password.join('');
}

function randomChar(characters) {
  const index = Math.floor(Math.random() * characters.length);
  return characters[index];
}

//BONUS USB

function splitBillUneven(foodTotal, drinksTotal, people, drinkers, tipPercent) {
  if (foodTotal < 0 || drinksTotal < 0) {
    return "Помилка: суми не можуть бути від'ємними";
  }

  if (people < 1 || drinkers < 0 || drinkers > people) {
    return 'Помилка: некоректна кількість людей';
  }

  if (drinkers === 0 && drinksTotal > 0) {
    return 'Помилка: немає людей, які пили напої';
  }

  const total = foodTotal + drinksTotal;
  const tip = (total * tipPercent) / 100;

  const foodPerPerson = foodTotal / people;
  const tipPerPerson = tip / people;

  const drinkerPays = Math.ceil(
    foodPerPerson + (drinkers > 0 ? drinksTotal / drinkers : 0) + tipPerPerson,
  );

  const nonDrinkerPays = Math.ceil(foodPerPerson + tipPerPerson);

  return {
    drinkerPays,
    nonDrinkerPays,
  };
}

//DEMO1

console.log('PART 1: SPLIT BILL');

console.log(splitBill(1000, 4, 10));
console.log(splitBill(847, 3, 15));
console.log(splitBill(500, 1, 0));
console.log(splitBill(1000, 0, 10));
console.log(splitBill(-200, 3, 10));

//DEMO2

console.log('PART 2: PASSWORD STRENGTH');

console.log(passwordStrength('qwerty'));
console.log(passwordStrength('1234'));
console.log(passwordStrength('Korovai42'));
console.log(passwordStrength('Vechir#Kavi2026'));

//DEMO3

console.log('PART 3: GENERATE PASSWORD');

console.log(
  generatePassword(8, {
    useUppercase: false,
    useDigits: true,
    useSymbols: false,
  }),
);

console.log(
  generatePassword(12, {
    useUppercase: true,
    useDigits: true,
    useSymbols: true,
  }),
);

console.log(
  generatePassword(3, {
    useUppercase: true,
    useDigits: true,
    useSymbols: true,
  }),
);

//check pass
const generated = generatePassword(12, {
  useUppercase: true,
  useDigits: true,
  useSymbols: true,
});

console.log('Generated password:', generated);
console.log('Password check:', passwordStrength(generated));
