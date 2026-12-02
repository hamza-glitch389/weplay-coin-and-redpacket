// ========================================
// COIN PURCHASE DEMO
// Main JavaScript
// ========================================


// ========================================
// Get Users Saved From Admin Panel
// ========================================

function getUsers() {

  const data =
    localStorage.getItem("demoUsers");


  if (!data) {
    return {};
  }


  try {

    return JSON.parse(data) || {};

  } catch (error) {

    return {};

  }

}


// ========================================
// Find User
// ========================================

function findUser() {

  const input =
    document.getElementById("userId");

  const nextBtn =
    document.getElementById("nextBtn");

  const loading =
    document.getElementById("loading");

  const result =
    document.getElementById("result");

  const error =
    document.getElementById("error");

  const userName =
    document.getElementById("userName");


  // Check required elements
  if (
    !input ||
    !nextBtn ||
    !loading ||
    !result ||
    !error ||
    !userName
  ) {

    return;

  }


  // Get User ID
  const userId =
    input.value.trim();


  // Reset previous result
  result.classList.add("hidden");
  error.classList.add("hidden");


  // ========================================
  // Empty ID
  // ========================================

  if (userId === "") {

    error.textContent =
      "Please enter your User ID.";

    error.classList.remove("hidden");

    return;

  }


  // ========================================
  // Start Processing
  // ========================================

  nextBtn.disabled = true;

  loading.classList.remove("hidden");


  // ========================================
  // Demo Processing Delay
  // ========================================

  setTimeout(function () {


    loading.classList.add("hidden");

    nextBtn.disabled = false;


    // Get latest Admin users
    const users =
      getUsers();


    // ========================================
    // User Found
    // ========================================

    if (
      Object.prototype.hasOwnProperty.call(
        users,
        userId
      )
    ) {

      const name =
        String(users[userId]);


      // Save the exact time when
      // this user was selected
      const selectedAt =
        new Date().toISOString();


      // Current User Data
      const currentUser = {

        id: userId,

        name: name,

        selectedAt: selectedAt

      };


      // Save current user
      localStorage.setItem(
        "currentUser",
        JSON.stringify(currentUser)
      );


      // Show Name
      userName.textContent =
        name;


      // Show Result
      result.classList.remove(
        "hidden"
      );


    }


    // ========================================
    // User Not Found
    // ========================================

    else {

      error.textContent =
        "User ID not found.";

      error.classList.remove(
        "hidden"
      );

    }


  }, 1500);

}


// ========================================
// Continue Button
// ========================================

function continuePurchase() {

  const currentUser =
    localStorage.getItem(
      "currentUser"
    );


  // No user selected
  if (!currentUser) {

    const error =
      document.getElementById(
        "error"
      );


    if (error) {

      error.textContent =
        "Please enter a valid User ID.";

      error.classList.remove(
        "hidden"
      );

    }

    return;

  }


  // Go to Dashboard
  window.location.href =
    "dashboard2.html";

}


// ========================================
// Enter Key Support
// ========================================

document.addEventListener(
  "DOMContentLoaded",
  function () {

    const input =
      document.getElementById(
        "userId"
      );


    if (!input) {
      return;
    }


    input.addEventListener(
      "keydown",
      function (event) {

        if (event.key === "Enter") {

          findUser();

        }

      }
    );

  }
);