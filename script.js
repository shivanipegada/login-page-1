let originalEmail = null;

function validateForm(email, password) {
  if (email === "") {
    alert("Email is required");
    return false;
  }

  if (!email.includes("@")) {
    alert("Invalid email address");
    return false;
  }

  if (password === "") {
    alert("Password is required");
    return false;
  }

  if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
    alert("Password should contain at least one capital letter and one number");
    return false;
  }

  return true;
}

function handleSubmit() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  console.log("Form submitted with:", { email, password, originalEmail });

  if (!validateForm(email, password)) return;

  let peopleDetails = JSON.parse(localStorage.getItem("peopleDetails")) || [];
  console.log("Current peopleDetails:", peopleDetails);

  if (originalEmail !== null) {
   
    console.log("Update mode - looking for user with email:", originalEmail);
    
    const userIndex = peopleDetails.findIndex(user => user.email === originalEmail);
    console.log("User index found:", userIndex);
    
    if (userIndex !== -1) {
      peopleDetails[userIndex] = { email, password };
      console.log("Updated user at index", userIndex, "to:", { email, password });
      
      localStorage.setItem("peopleDetails", JSON.stringify(peopleDetails));
      console.log("Updated peopleDetails saved to localStorage:", peopleDetails);
      
      alert("User updated successfully!");
      originalEmail = null;
    } else {
      console.error("User not found for update!");
      alert("Error: User not found for update!");
      return;
    }
  } else {
   
    if (peopleDetails.some(user => user.email === email)) {
      alert("User already exists");
      return;
    }

    peopleDetails.push({ email, password });
    localStorage.setItem("peopleDetails", JSON.stringify(peopleDetails));
    alert("User stored successfully!");
  }

  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
  document.getElementById("rememberMe").checked = false;

  showData();
}

function showData() {
  const userList = document.getElementById("userList");
  userList.innerHTML = "";

  const peopleDetails = JSON.parse(localStorage.getItem("peopleDetails")) || [];

  if (peopleDetails.length === 0) {
    userList.innerHTML = "<p>No users stored.</p>";
    return;
  }

  peopleDetails.forEach((user, index) => {
    const div = document.createElement("div");
    div.innerHTML = `
      ${index + 1}. <strong>${user.email}</strong>
      <button onclick="deleteUser('${user.email}')">Delete</button>
      <button onclick="prefillForm('${user.email}')">Update</button>
    `;
    userList.appendChild(div);
  });
}

function deleteUser(email) {
  let peopleDetails = JSON.parse(localStorage.getItem("peopleDetails")) || [];
  peopleDetails = peopleDetails.filter(user => user.email !== email);
  localStorage.setItem("peopleDetails", JSON.stringify(peopleDetails));
  alert("User deleted.");
  showData();
}

function prefillForm(email) {
  console.log("Prefilling form for email:", email);
  
  const peopleDetails = JSON.parse(localStorage.getItem("peopleDetails")) || [];
  const user = peopleDetails.find(user => user.email === email);

  if (user) {
    console.log("Found user for prefill:", user);
    document.getElementById("email").value = user.email;
    document.getElementById("password").value = user.password;
    originalEmail = user.email; 
    console.log("originalEmail set to:", originalEmail);
  } else {
    console.error("User not found for prefill!");
  }
}

window.onload = showData;


