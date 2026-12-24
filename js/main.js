// The Hertfordshire Community Collective - site interactions

document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("navlinks");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
      menuButton.textContent = isOpen ? "✕" : "☰";
    });

    // Close the mobile menu after choosing a page
    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        menuButton.textContent = "☰";
      });
    });

    // Close the menu when the Escape key is pressed
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        menuButton.textContent = "☰";
      }
    });
  }

  // Automatically update the copyright year
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Add a visual marker to the current page in the main navigation
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navlinks a[href]").forEach((link) => {
    const linkPage = link.getAttribute("href").split("#")[0];
    if (linkPage === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });
});
