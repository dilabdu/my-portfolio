import projects from "./data.js";

const projectList = document.querySelector(".projects__list");

projects.forEach((project) => {
  const li = document.createElement("li");
  li.classList.add("projects__item");
  li.innerHTML = `
        <p class="projects__item__title"> <span class="projects__count">${project.id}.</span> ${project.title}</p>
          <div class="projects__item__links">
              <a class="projects__item__link" href=${project.github}>
              <i class="fa-brands fa-github"></i> Github</a>
              <a class="projects__item__link" href=${project.netlify}>
              <i class="fa-solid fa-earth-americas"></i> Netlify</a>
          </div>
       `;
  projectList.prepend(li);
});
