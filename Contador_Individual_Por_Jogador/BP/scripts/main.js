import {world} from
"@minecraft/server";

const contadores = new Map();

//Boas vindas ao entrar
world.afterEvents.playerSpawn.subscribe((
    event) => {
    const player = event.player;

    if (event.initialSpawn) {
        event.player.sendMessage("§a bem vindoo");
    }
});

//Evento quando mandam a mensagem especifica
world.beforeEvents.chatSend.subscribe((event) => {
    const mensagem = event.message;

    if (mensagem === "!ola") {
        event.cancel = true;

        const nome = event.sender.name;

        if (!contadores.has(nome)) {
            contadores.set(nome, 0);
        }

        let contador = contadores.get(nome);

        contador = contador + 1;

        contadores.set(nome, contador);

        let textoVezes; 

        if (contador === 1) {
            textoVezes = "vez";
        } else {
            textoVezes = "vezes";
        }

        event.sender.sendMessage("§bOiie " + nome + "! Você usou esse comando " 
                                    + contador + " " + textoVezes + "!");
        
    }
});