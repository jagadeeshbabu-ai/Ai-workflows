const frameworkContainer = document.getElementById("framework-container");
const searchInput = document.getElementById("search");

// Display all frameworks
displayFrameworks(frameworks);

function displayFrameworks(data) {

    frameworkContainer.innerHTML = "";

    data.forEach(framework => {

        frameworkContainer.innerHTML += `

        <div class="card">

            <img src="${framework.logo}"
                 class="logo"
                 alt="${framework.name} Logo"
                 onerror="this.src='https://placehold.co/70x70?text=AI'">

            <h2 class="title">${framework.name}</h2>

            <span class="category">
                ${framework.category}
            </span>

            <p class="description">
                ${framework.description}
            </p>

            <div class="buttons">

                <a
                    href="${framework.website}"
                    target="_blank"
                    class="btn website">
                    🌐 Website
                </a>

                <a
                    href="${framework.docs}"
                    target="_blank"
                    class="btn docs">
                    📚 Docs
                </a>

                <a
                    href="${framework.github}"
                    target="_blank"
                    class="btn github">
                    💻 GitHub
                </a>

            </div>

        </div>

        `;

    });

}

// Search Framework
searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    const filtered = frameworks.filter((framework) => {

        return (
            framework.name.toLowerCase().includes(value) ||
            framework.category.toLowerCase().includes(value) ||
            framework.description.toLowerCase().includes(value)
        );

    });

    displayFrameworks(filtered);
    const filterButtons=document.querySelectorAll(".filter-btn");

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

document.querySelector(".active").classList.remove("active");

button.classList.add("active");

const category=button.dataset.category;

if(category==="All"){

displayFrameworks(frameworks);

return;

}

const filtered=frameworks.filter(item=>item.category===category);

displayFrameworks(filtered);

});

});

});
//==============================
// Dashboard Statistics
//==============================

document.getElementById("totalFrameworks").innerHTML = frameworks.length;

const categories = [...new Set(frameworks.map(item => item.category))];

document.getElementById("totalCategories").innerHTML = categories.length;