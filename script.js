let card = document.querySelector(".card");
let usernameinput = document.querySelector(".usernameinput");
let searchbtn = document.querySelector(".search-btn");

function fetchUSerProfile(username){
    return fetch(`https://api.github.com/users/${username}`).then((raw) => {
       if(!raw.ok){
        alert("User Not Found")
       }
        return raw.json()
    })
}

function getRepos(username){
   return fetch(`https://api.github.com/users/${username}/repos?sort=updated`).then((raw)=>{
        if(!raw.ok){
        throw new Error("failed to fetch repos....")
       }
        return raw.json()
   })
}

function decorateProfileDate(details){
    console.log(details);
    
    let data =   `
        <div class="flex-shrink-0">
          <img
            src="${details.avatar_url}"
            alt="GitHub Avatar"
            class="w-32 h-32 rounded-full object-cover"
          />
        </div>

        <div class="flex-1">
          <h2 class="text-2xl font-semibold text-primary">
            ${details.name}
          </h2>
          <p class="text-sm text-secondary">
            User Id : ${details.login}
          </p>

          <p class="mt-3 text-slate-700 max-w-xl">
            ${details.bio}
          </p>

          
          <div class="flex flex-wrap gap-6 mt-4 text-sm text-secondary">
            <span>location ${details.location}</span>
            
            <span>🔗 link: ${details.url}</span>
          </div>

           
          <div class="flex gap-8 mt-6">
            <div>
              <p class="text-sm text-secondary">Repositories</p>
              <p class="text-lg font-semibold">${details.public_repos}</p>
            </div>
            <div>
              <p class="text-sm text-secondary">Followers</p>
              <p class="text-lg font-semibold">${details.followers}</p>
            </div>
            <div>
              <p class="text-sm text-secondary">Following</p>
              <p class="text-lg font-semibold">${details.following}</p>
            </div>
          </div>
        </div>`

        card.innerHTML = data
}



searchbtn.addEventListener("click", function(){
  let username = usernameinput.value.trim()
    if(username.length > 0 ){
        fetchUSerProfile(username).then((data) =>{
            decorateProfileDate(data);      
        })
    }
    else{
        alert();
    }
})