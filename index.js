function getProfile(username){
     return fetch(`https://api.github.com/users/${username}`).then((raw)=>{
        if(!raw.ok) throw new Error("User Not Found")
            return raw.json()
    })
}

function getRepo(){
    return fetch(`https://api.github.com/users/${username}/repos?sort=updated`).then((raw)=>{
        if(!raw.ok) throw new Error("Fetch to fail")
            return raw.json()
    })
}

function decorateProfile(details4){
  console.log(details4)
    let data =`<div>
        <img
          src="${details4.avatar_url}"
          alt="User Avatar"
          class="w-36 h-36 rounded-full border-4 border-gray-800"
        />
      </div>

      <!-- Info -->
      <div class="flex-1 text-center md:text-left">
        <h2 class="text-3xl font-bold">${details4.name}</h2>
        <p class="text-gray-400 text-lg">${details4.name}</p>

        <p class="mt-4 text-gray-300 leading-relaxed">
          Passionate developer focused on building modern web applications and clean user experiences.
        </p>

        <!-- Stats -->
        <div class="flex flex-wrap justify-center md:justify-start gap-4 mt-6">
          <div class="bg-gray-800 px-5 py-3 rounded-lg">
            <p class="text-sm text-gray-400">Followers</p>
            <p class="text-lg font-semibold">${details4.followers}</p>
          </div>
          <div class="bg-gray-800 px-5 py-3 rounded-lg">
            <p class="text-sm text-gray-400">Following</p>
            <p class="text-lg font-semibold">${details4.follwing}</p>
          </div>
          <div class="bg-gray-800 px-5 py-3 rounded-lg">
            <p class="text-sm text-gray-400">Repositories</p>
            <p class="text-lg font-semibold">${details4.public_repos}</p>
          </div>
        </div>

        <!-- Button -->
        <a
          href="${details4.html_url}"
          class="inline-block mt-6 px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-gray-200 transition"
        >
          View GitHub Profile
        </a>
      </div>`
    card.innerHTML=data
}

let usernameInp = document.querySelector(".usernameInp")
let searchBtn = document.querySelector(".searchBtn")
let card=document.querySelector(".profileCard")

searchBtn.addEventListener("click", ()=>{
    let username = usernameInp.value.trim()

    if(username.length > 0){
        getProfile(username).then((data)=>{
            decorateProfile(data)
        })
    }
})
