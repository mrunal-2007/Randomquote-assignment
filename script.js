let quotes = [];
quotes.push("Keep moving");
quotes.push("Stay Positive");
quotes.push("Never Give up");
quotes.push("Trust yourself");
quotes.push("Dream. Believe. Achieve.");
quotes.push("Progress, not perfection");
quotes.push("Make it happen");
quotes.push("Start today");
quotes.push("Stayfocused");
quotes.push("Be fearless");

function showQuote() {
  let num = Math.random() * 10;
  let randomNum = Math.floor(num);
  document.getElementById("quote").innerHTML = quotes[randomNum];
}

showQuote();
