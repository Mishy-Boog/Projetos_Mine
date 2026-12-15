import {world} from
"@minecraft/server";

//Boas vindas ao entrar
world.afterEvents.playerSpawn.subscribe((
    event) => {
    const player = event.player;

    if (event.initialSpawn) {
        event.player.sendMessage("§a bem vindoo");
    }
});


world.beforeEvents.chatSend.subscribe((event) => {
    const mensagem = event.message;

    if (mensagem === "!ola") {
        event.cancel = true;

        const nome = event.sender.name;

        event.sender.sendMessage("§bOiie " + nome + "! Que bom ver você!");
        
    }
});