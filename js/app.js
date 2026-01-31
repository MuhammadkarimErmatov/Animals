const elContainer = document.getElementById("container");
const elLoader = document.getElementById("loader");
const elTemplateSkeleton = document.getElementById("templateSkeleton");
const elTemp = document.getElementById("templateCard");
let state = null

loader(true);
fetch("https://json-api.uz/api/project/game-over/animals")
  .then((res) => {
    return res.json();
  })
  .then((res) => {
    ui(res.data);
  })
  .catch(() => { })
  .finally(() => {
    loader(false);
  });

function loader(bool) {
  if (bool) {
    elLoader.innerHTML = null;
    Array.from({ length: 200 }, (_, index) => index).forEach(() => {
      elLoader.appendChild(elTemplateSkeleton.content.cloneNode(true));
    });
  } else {
    elLoader.innerHTML = null;
  }
}

function ui(data) {
  elContainer.innerHTML=""
  data.forEach(element => {
    const clone = elTemp.content.cloneNode(true);
    clone.querySelector("h5").innerText = element.name ? element.name : "No Name";
    clone.querySelector("p").innerText = element.category ? element.category : "No Category";
    clone.querySelector("p").innerText = element.speed ? element.speed : "No Category";
    clone.querySelector("p").innerText = element.category ? element.category : "No Category";
    clone.querySelector("p").innerText = element.category ? element.category : "No Category";
    clone.querySelector(".js-delete-button").setAttribute("data-delete-id",element.id);

    elContainer.appendChild(clone);
  });
};

elContainer.addEventListener("click", (evt) => {
  if (evt.target.classList.contains("js-delete-button")) {
    evt.target.disabled = true;
    evt.target.innerHTML = `<svg class="animate-spin w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.651 7.65a7.131 7.131 0 0 0-12.68 3.15M18.001 4v4h-4m-7.652 8.35a7.13 7.13 0 0 0 12.68-3.15M6 20v-4h4"/>
</svg>`;
    deleteAnimals(evt.target.getAttribute("data-delete-id"));

  }
  // Get
  if (evt.target.classList.contains("card-body") && evt.target.classList.contains("js-delete-button") === false
  ) {
    window.open(window.location, { target: "blank" });
  }
})
function deleteAnimals(id) {
  fetch("https://json-api.uz/api/project/game-over/animals/" + id, {
    method: "DELETE",headers:{"Authorization":`Bearer ${localStorage.getItem("token")}`}
  })
    .then((res) => {
      return res.text();
    })
    .then((res) => {
      
      if(res=="deleted successfully") {
        fetch("https://json-api.uz/api/project/game-over/animals")
  .then((res) => {
    return res.json();
  })
  .then((res) => {
    ui(res.data);
  })
  .catch(() => { })
  .finally(() => {
    loader(false);
  });
      }
      
    })
    .catch(() => { })
    .finally(() => { });
}


function stateChanger(value) {
  state = value
  return state
}

const elForm = document.getElementById("addForm");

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
    location.href = "/index.html";
  });
});


    // On page load or when changing themes, best to add inline in `head` to avoid FOUC
    if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark')
    }

  