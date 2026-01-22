const GAMES_DATA = [
    { name:"Cyberpunk 2077", logoUrl:"https://placehold.co/60x60/FCD34D/000?text=CP", downloadSources:["Steam","Epic Games Store","GOG"], about:"Action RPG set in Night City.", tags:["rpg","shooter"] },
    { name:"Apex Legends", logoUrl:"https://placehold.co/60x60/EF4444/fff?text=AL", downloadSources:["Steam","EA App"], about:"Battle royale shooter.", tags:["shooter","battle royale"] },
    { name:"Forza Horizon 5", logoUrl:"https://placehold.co/60x60/84CC16/fff?text=FH5", downloadSources:["Steam","Microsoft Store"], about:"Open world racing.", tags:["racing"] },
    { name:"Baldur's Gate 3", logoUrl:"https://placehold.co/60x60/A78BFA/fff?text=BG3", downloadSources:["Steam","GOG"], about:"D&D RPG.", tags:["rpg"] },
    { name:"The Sims 4", logoUrl:"https://placehold.co/60x60/38BDF8/fff?text=TS4", downloadSources:["Steam","EA App"], about:"Life simulation.", tags:["simulation"] },
    { name:"Elden Ring", logoUrl:"https://placehold.co/60x60/1E293B/fff?text=ER", downloadSources:["Steam"], about:"Dark fantasy RPG.", tags:["rpg"] },
    { name:"Minecraft", logoUrl:"https://placehold.co/60x60/4ADE80/000?text=MC", downloadSources:["Microsoft Store"], about:"Sandbox game.", tags:["sandbox"] },
    { name:"GTA V", logoUrl:"https://placehold.co/60x60/F97316/fff?text=GTA", downloadSources:["Steam","Epic"], about:"Open world action.", tags:["open world"] },
    { name:"Valorant", logoUrl:"https://placehold.co/60x60/EAB308/000?text=VL", downloadSources:["Riot Client"], about:"Tactical shooter.", tags:["fps"] },
    { name:"Stardew Valley", logoUrl:"https://placehold.co/60x60/22C55E/fff?text=SDV", downloadSources:["Steam","GOG"], about:"Farming RPG.", tags:["indie"] },
    { name:"Hogwarts Legacy", logoUrl:"https://placehold.co/60x60/7C3AED/fff?text=HL", downloadSources:["Steam","Epic"], about:"Wizard RPG.", tags:["fantasy"] },
    { name:"Warzone", logoUrl:"https://placehold.co/60x60/000/fff?text=WZ", downloadSources:["Battle.net"], about:"COD battle royale.", tags:["shooter"] },
    { name:"Rocket League", logoUrl:"https://placehold.co/60x60/1D4ED8/fff?text=RL", downloadSources:["Epic"], about:"Car soccer.", tags:["sports"] },
    { name:"Dota 2", logoUrl:"https://placehold.co/60x60/EF4444/fff?text=D2", downloadSources:["Steam"], about:"MOBA.", tags:["moba"] },
    { name:"Witcher 3", logoUrl:"https://placehold.co/60x60/6B7280/fff?text=TW3", downloadSources:["Steam","GOG"], about:"Story RPG.", tags:["rpg"] },
    { name:"Genshin Impact", logoUrl:"https://placehold.co/60x60/EC4899/fff?text=GI", downloadSources:["Epic"], about:"Anime RPG.", tags:["gacha"] },
    { name:"Terraria", logoUrl:"https://placehold.co/60x60/475569/fff?text=T", downloadSources:["Steam"], about:"2D sandbox.", tags:["sandbox"] },
    { name:"No Man's Sky", logoUrl:"https://placehold.co/60x60/10B981/fff?text=NMS", downloadSources:["Steam"], about:"Space exploration.", tags:["space"] },
    { name:"CS2", logoUrl:"https://placehold.co/60x60/F97316/fff?text=CS2", downloadSources:["Steam"], about:"Competitive FPS.", tags:["fps"] },
    { name:"FIFA 25", logoUrl:"https://placehold.co/60x60/3B82F6/fff?text=F25", downloadSources:["EA App"], about:"Football sim.", tags:["sports"] },
    { name:"RDR2", logoUrl:"https://placehold.co/60x60/5B21B6/fff?text=RDR2", downloadSources:["Steam","Rockstar"], about:"Western open world.", tags:["open world"] },
    { name:"Diablo IV", logoUrl:"https://placehold.co/60x60/F59E0B/fff?text=D4", downloadSources:["Battle.net"], about:"Hack & slash RPG.", tags:["rpg"] },
    { name:"Ghost of Tsushima", logoUrl:"https://placehold.co/60x60/4B5563/fff?text=GoT", downloadSources:["Steam"], about:"Samurai action.", tags:["action"] },
    { name:"Zelda TOTK", logoUrl:"https://placehold.co/60x60/34D399/000?text=Zelda", downloadSources:["Nintendo"], about:"Open world adventure.", tags:["adventure"] },
    { name:"Starfield", logoUrl:"https://placehold.co/60x60/6366F1/fff?text=SF", downloadSources:["Steam"], about:"Space RPG.", tags:["space"] },
    { name:"FF XIV", logoUrl:"https://placehold.co/60x60/9333EA/fff?text=FF14", downloadSources:["Steam"], about:"MMORPG.", tags:["mmorpg"] },
    { name:"Overwatch 2", logoUrl:"https://placehold.co/60x60/FF9900/000?text=OW2", downloadSources:["Battle.net"], about:"Hero shooter.", tags:["fps"] },
    { name:"Monster Hunter World", logoUrl:"https://placehold.co/60x60/57534F/fff?text=MHW", downloadSources:["Steam"], about:"Monster hunting.", tags:["action"] },
    { name:"Slay the Spire", logoUrl:"https://placehold.co/60x60/FACC15/000?text=STS", downloadSources:["Steam"], about:"Card roguelike.", tags:["cards"] },
    { name:"Hollow Knight", logoUrl:"https://placehold.co/60x60/1E40AF/fff?text=HK", downloadSources:["Steam"], about:"Metroidvania.", tags:["platformer"] },
    { name:"Animal Crossing NH", logoUrl:"https://placehold.co/60x60/10B981/000?text=AC", downloadSources:["Nintendo"], about:"Life sim.", tags:["casual"] },
    { name:"Doom Eternal", logoUrl:"https://placehold.co/60x60/DC2626/fff?text=DE", downloadSources:["Steam"], about:"Fast FPS.", tags:["fps"] }
];

function render(games, id){
    const el = document.getElementById(id);
    el.innerHTML="";
    games.forEach(g=>{
        el.innerHTML+=`
        <div class="bg-card-bg p-6 rounded-xl">
            <h2 class="text-xl font-bold mb-2">${g.name}</h2>
            <p class="text-sm text-gray-300">${g.about}</p>
            <div class="mt-3 text-primary">${g.downloadSources.join(", ")}</div>
        </div>`;
    });
}

function navigate(id){
    ["search-section","games-section","support-section"].forEach(s=>{
        document.getElementById(s).classList.add("hidden");
    });
    document.getElementById(id).classList.remove("hidden");
    render(GAMES_DATA,"game-list-full");
}

document.getElementById("search-input")?.addEventListener("input",e=>{
    const q=e.target.value.toLowerCase();
    render(GAMES_DATA.filter(g=>g.name.toLowerCase().includes(q)),"game-list");
});

window.onload=()=>navigate("games-section");
