fetch("data.json")
  .then(res => res.json())
  .then(data => {
    const evenementsContainer = document.getElementById("evenements");
    data.evenements.forEach(evt => {
      evenementsContainer.innerHTML += `
        <div class="bg-white p-4 rounded shadow">
          <img src="${evt.image}" class="w-full h-48 object-cover rounded mb-3">
          <h3 class="text-xl font-semibold">${evt.title}</h3>
          <p class="text-sm text-gray-500">${evt.date}</p>
          <p class="text-sm text-gray-500">${evt.lieu}</p>
          <p class="mt-2">${evt.description}</p>
        </div>
      `;
    });
  });