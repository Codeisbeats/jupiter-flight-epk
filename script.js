// ========================================
// JUPITER FLIGHT - ELECTRONIC PRESS KIT
// Created by: Jorge Luna
// JavaScript and jQuery Application
// ========================================

// Wait until the webpage is fully loaded.
$(document).ready(function () {

  // Display a welcome message in the console.
  console.log("Welcome to Jupiter Flight!");
  
  // ========================================
  // BROWSER STORAGE
  // Save and retrieve the band's name.
  // ========================================
  
  const bandName = "Jupiter Flight";
  
  localStorage.setItem("bandName", bandName);
  
  const savedBandName = localStorage.getItem("bandName");
  
  console.log("Saved band name: " + savedBandName);
  
  
  // ========================================
  // NAVIGATION EVENT LISTENERS
  // Track which section visitors select.
  // ========================================
  
  $("nav a").on("click", function () {
  
  const destination = $(this).attr("href");
  
  console.log("Visitor selected: " + destination);
  
  });
  
  
  // ========================================
  // INTERACTIVE PHOTO GALLERY
  // Display information when a category
  // button is selected.
  // ========================================
  
  const galleries = {
  band: {
  title: "Band Photography",
  description: "Official Jupiter Flight band photographs."
  },
  
  live: {
  title: "Live Performances",
  description: "Photographs from Jupiter Flight concerts."
  },
  
  behind: {
  title: "Behind the Scenes",
  description: "Rehearsals, recording sessions, and studio moments."
  }
  };
  
  $(".gallery-button").on("click", function () {
  
  const selectedCategory = $(this).data("category");
  
  const selectedGallery = galleries[selectedCategory];
  
  if (selectedGallery) {
  
  $("#gallery-display").html(
  "<h3>" + selectedGallery.title + "</h3>" +
  "<p>" + selectedGallery.description + "</p>" +
  "<p>Photography coming soon.</p>"
  );
  
  console.log("Gallery selected: " + selectedGallery.title);
  
  }
  
  });
  
  
  // ========================================
  // TIMED MESSAGE
  // Display a message after two seconds.
  // ========================================
  
  setTimeout(function () {
  
  console.log("Thanks for visiting Jupiter Flight!");
  
  }, 2000);
  
  });
