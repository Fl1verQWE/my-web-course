//1

//pyramid
function pyramid(n) {
  for (let i = 1; i <= n; i++) {
    const spaces = ' '.repeat(n - i);
    const blocks = '█'.repeat(2 * i - 1);

    console.log(spaces + blocks);
  }
}

//christmasTree
function christmasTree(n) {
  pyramid(n);

  const trunk = ' '.repeat(n - 1) + '█';
  console.log(trunk);
}

//chessboard
function chessboard(size) {
  for (let row = 0; row < size; row++) {
    let line = '';

    for (let col = 0; col < size; col++) {
      if ((row + col) % 2 === 0) {
        line += '█';
      } else {
        line += '░';
      }
    }

    console.log(line);
  }
}

//2

const latinAlphabet = 'abcdefghijklmnopqrstuvwxyz';

//encrypt
function encrypt(text, shift) {
  let result = '';

  shift = ((shift % 26) + 26) % 26;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const lowerChar = char.toLowerCase();

    const index = latinAlphabet.indexOf(lowerChar);

    if (index === -1) {
      result += char;
      continue;
    }

    const newIndex = (index + shift) % 26;
    let newChar = latinAlphabet[newIndex];

    if (char === char.toUpperCase()) {
      newChar = newChar.toUpperCase();
    }

    result += newChar;
  }

  return result;
}

//decrypt
function decrypt(text, shift) {
  return encrypt(text, -shift);
}

//brute Force
function bruteForce(encrypted) {
  for (let shift = 1; shift <= 25; shift++) {
    const result = decrypt(encrypted, shift);

    console.log(`Зсув ${shift}: ${result}`);
  }
}

//bonus

const ukrainianAlphabet = 'абвгґдеєжзиіїйклмнопрстуфхцчшщьюя';

function encryptAll(text, shift) {
  let result = '';

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const lowerChar = char.toLowerCase();

    let alphabet = latinAlphabet;

    if (ukrainianAlphabet.includes(lowerChar)) {
      alphabet = ukrainianAlphabet;
    } else if (!latinAlphabet.includes(lowerChar)) {
      result += char;
      continue;
    }

    const newIndex =
      (alphabet.indexOf(lowerChar) +
        (shift % alphabet.length) +
        alphabet.length) %
      alphabet.length;

    let newChar = alphabet[newIndex];

    if (char === char.toUpperCase()) {
      newChar = newChar.toUpperCase();
    }

    result += newChar;
  }

  return result;
}

function decryptAll(text, shift) {
  return encryptAll(text, -shift);
}

//demo1

console.log('PART 1: ASCII WORKSHOP');

console.log('Pyramid:');
pyramid(4);

console.log('Christmas Tree:');
christmasTree(3);

console.log('Chessboard:');
chessboard(4);

//demo2

console.log('PART 2: CAESAR CIPHER');

console.log(encrypt('Hello, World!', 3));
console.log(encrypt('xyz', 3));
console.log(encrypt('Java Script 101', 13));

console.log(decrypt('Khoor, Zruog!', 3));
console.log(decrypt('Wnin Fpevcg 101', 13));

console.log('Brute Force:');
bruteForce('Fdhvdu');

//demo b

console.log('BONUS: UKRAINIAN ALPHABET');

console.log(encryptAll('Привіт', 1));
console.log(encryptAll('яблуко', 2));
console.log(decryptAll('Рсігїу', 1));

//perevirka
console.log(decryptAll(encryptAll('Привіт, Hello!', 3), 3));
