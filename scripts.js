/* Minimal JS (British English comments)
   - Sets the current year in the footer.
   - Extend later (theme toggle, analytics, etc.).
*/
(function () {
  var y = document.getElementById("y");
  if (y) y.textContent = new Date().getFullYear();
})();
