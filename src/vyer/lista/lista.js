const meddelande = document.querySelector("#meddelande");

document.querySelectorAll("button[data-uppgift], button[aria-label]").forEach((knapp) => {
  knapp.addEventListener("click", () => {
    const uppgift = knapp.closest("tr").querySelector("td").textContent.trim();
    meddelande.textContent = `Uppgiften ${uppgift} öppnas.`;
  });
});
