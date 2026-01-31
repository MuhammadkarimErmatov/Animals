  const elForm = document.getElementById("loginform");

    elForm.addEventListener("submit", (evt) => {
      evt.preventDefault();
      const formData = new FormData(elForm);
      const result = {};

      formData.forEach((value, key) => {
        result[key] = value;
      });

      fetch("https://json-api.uz/api/project/game-over/animals", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
        body: JSON.stringify(result),
      }).then((res) => {
        if (res) {
          alert("Animal added successfully!");
        } else {
          alert("Failed to add animal.");
        }
        location.href = "/index.html";
      });
    });