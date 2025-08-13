async function getJoke() {
  const jokeEl = document.getElementById("joke");
  jokeEl.textContent = "Loading...";

  try {
    const res = await fetch("https://icanhazdadjoke.com/", {
      headers: { Accept: "application/json" }
    });
    const data = await res.json();
    jokeEl.textContent = data.joke;
  } catch (err) {
    jokeEl.textContent = "⚠️ Failed to load joke.";
  }
}

window.onload = getJoke;
