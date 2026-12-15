import {world} from
"@minecraft/server";

world.afterEvents.playerSpawn.subscribe((
    event) => {
    const player = event.player;

    if (event.initialSpawn) {
        event.player.sendMessage("§a bem vindoo");
    }
});