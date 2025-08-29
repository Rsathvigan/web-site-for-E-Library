document.addEventListener("DOMContentLoaded", () => {
  const searchIcon = document.querySelector(".fa-magnifying-glass");
  searchIcon.addEventListener("click", () => {
    alert("Search feature coming soon!");
   
  });

  const borrowForm = document.querySelector("form");
  borrowForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Your borrow request has been submitted!");
  });
  
});
