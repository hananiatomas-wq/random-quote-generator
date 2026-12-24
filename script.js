const quotes = [
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Great things are done by a series of small things brought together.", author: "Vincent van Gogh" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "What we think, we become.", author: "Buddha" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { text: "Simplicity boils down to two steps: identify the essential. Eliminate the rest.", author: "Leo Babauta" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "Well done is better than well said.", author: "Benjamin Franklin" }
];

const quoteElement = document.querySelector('#quote');
const authorElement = document.querySelector('#author');
const button = document.querySelector('#new-quote');
const counter = document.querySelector('#counter');
let previousIndex = -1;
let quoteCount = 0;

function showRandomQuote() {
  let index;
  do {
    index = Math.floor(Math.random() * quotes.length);
  } while (quotes.length > 1 && index === previousIndex);

  previousIndex = index;
  quoteCount += 1;
  quoteElement.textContent = quotes[index].text;
  authorElement.textContent = `— ${quotes[index].author}`;
  counter.textContent = `A LITTLE INSPIRATION · ${quoteCount}`;
}

button.addEventListener('click', showRandomQuote);
showRandomQuote();
