function getProfileData(username){
    return fetch(`https://api.github.com/users/${username}`).then((raw)=>{
        if(!raw.ok) throw new Error("User Not Found.")
        return raw.json()
    })
}

function getRepos(username){
    return fetch (`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`).then((raw)=>{
        if(!raw.ok) throw new Error("Failed to fetch repos..")
        return raw.json()
    })
}
let card = document.querySelector(".card")
function decorateCard(dets){
    console.log(dets)
    
    let data = `<div class="flex items-center gap-4">
    <!-- Avatar -->
    <img src=${dets.avatar_url} 
         alt="User Avatar" 
         class="w-16 h-16 rounded-full border border-gray-600">

    <!-- Name & Username -->
    <div>
      <h2 class="text-lg font-medium">${dets.name}</h2>
      <p class="text-sm text-gray-400">${dets.login}</p>
    </div>
  </div>
  <p class="mt-3 text-gray-300 text-sm">${dets.bio}
  </p>
  <div class="flex gap-6 mt-4 text-sm text-gray-400">
    <span>👥 <b class="text-gray-100 font-normal">${dets.followers}</b> Followers</span>
    <span>🔗 <b class="text-gray-100 font-normal">${dets.following}</b> Following</span>
    <span>📦 <b class="text-gray-100 font-normal">${dets.public_repos}</b> Repos</span>
  </div>

  <div class="mt-3 text-sm text-gray-400">
    📍${dets.location}
  </div>`

  card.innerHTML =  data
}
function showSkeleton() {
    card.innerHTML = `
      <div class="flex items-center gap-4 animate-pulse">
        <div class="w-16 h-16 bg-gray-700 rounded-full"></div>
        <div class="flex flex-col gap-2">
          <div class="w-32 h-4 bg-gray-700 rounded"></div>
          <div class="w-20 h-3 bg-gray-700 rounded"></div>
        </div>
      </div>
      <div class="mt-3 w-full h-4 bg-gray-700 rounded animate-pulse"></div>
      <div class="mt-2 w-2/3 h-4 bg-gray-700 rounded animate-pulse"></div>
      <div class="flex gap-6 mt-4">
        <div class="w-16 h-3 bg-gray-700 rounded animate-pulse"></div>
        <div class="w-16 h-3 bg-gray-700 rounded animate-pulse"></div>
        <div class="w-16 h-3 bg-gray-700 rounded animate-pulse"></div>
      </div>
      <div class="mt-3 w-24 h-3 bg-gray-700 rounded animate-pulse"></div>
    `;
  }
  
let usernameinp = document.querySelector(".usernameinp")
let searchBtn = document.querySelector(".search")

searchBtn.addEventListener("click", function () {
    let username = usernameinp.value.trim();
    if (username.length > 0) {
        showSkeleton(); // show fake UI first
        getProfileData(username)
            .then((data) => decorateCard(data))
            .catch(() => {
                card.innerHTML = `<p class="text-red-500">User not found.</p>`;
            });
    } else {
        alert("Please enter a username");
    }
});