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

//Evento quando mandam a mensagem especifica
world.beforeEvents.chatSend.subscribe((event) => {
    const mensagem = event.message;

    if (mensagem === "!ola") {
        event.cancel = true;

        const nome = event.sender.name;

        const identificador = "contador_" + nome;

        let contador = world.getDynamicProperty(identificador) ?? 0;

        contador = contador + 1;

        world.setDynamicProperty(identificador, contador);

        let textoVezes; 

        if (contador === 1) {
            textoVezes = "vez";
        } else {
            textoVezes = "vezes";
        }

        event.sender.sendMessage("§bOiie " + nome + "! Você usou esse comando " 
                                    + contador + " " + textoVezes + "!");
        
    }

    if (mensagem === "!contador") {
        event.cancel = true;
        const nome = event.sender.name;

        const identificador = "contador_" + nome;

        const contador = world.getDynamicProperty(identificador) ?? 0;

        let textoVezes; 

        if (contador === 1) {
            textoVezes = "vez";
        } else {
            textoVezes = "vezes";
        }

        event.sender.sendMessage("§b" + nome + " você já utilizou o comando !ola " + contador + " " + textoVezes + "!")
    }
});