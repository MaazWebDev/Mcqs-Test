document.getElementById("quizForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  let score = 0;

  for (let i = 1; i <= 10; i++) {
    let answer = document.querySelector(`input[name="q${i}"]:checked`);
    if (answer) score += parseInt(answer.value);
  }

  document.getElementById("result").innerText = "Your Score: " + score + "/10";

  const name = document.getElementById("name").value;

 await fetch("/api/send", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ name, score })
});
});