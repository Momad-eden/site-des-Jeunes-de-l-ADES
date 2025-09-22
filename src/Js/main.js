fetch("data.json")
  .then(res => res.json())
  .then(data => {
    // Hero
    document.getElementById("hero-title").textContent = data.hero.title;
    document.getElementById("hero-subtitle").textContent = data.hero.subtitle;
    document.getElementById("hero-image").src = data.hero.image;

    // Adhésion
    const adhesionBtn = document.getElementById("adhesion-btn");
    adhesionBtn.textContent = data.adhesion.text;
    adhesionBtn.href = data.adhesion.link;

    // Activités
    const activitesContainer = document.getElementById("activites-container");
    data.activites.forEach(act => {
      activitesContainer.innerHTML += `
        <div class="bg-green-500 rounded-lg shadow-md p-6">
          <img src="${act.image}" class="w-full h-40 object-cover rounded-md mb-4">
          <h4 class="text-xl font-semibold mb-2">${act.title}</h4>
          <p>${act.description}</p>
        </div>
      `;
    });

    // Actualités
    const actualitesContainer = document.getElementById("actualites-container");
    data.actualites.forEach(news => {
      actualitesContainer.innerHTML += `
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="p-6">
            <h4 class="text-xl font-semibold">${news.title}</h4>
            <p class="text-gray-500 text-sm">${news.date}</p>
            <p class="mt-2 text-gray-600">${news.content}</p>
          </div>
        </div>
      `;
    });

    // Newsletter
    document.getElementById("newsletter-title").textContent = data.newsletter.title;
    document.getElementById("newsletter-subtitle").textContent = data.newsletter.subtitle;
    const newsletterBtn = document.getElementById("newsletter-btn");
    newsletterBtn.textContent = data.newsletter.buttonText;
    newsletterBtn.href = data.newsletter.link;
  });