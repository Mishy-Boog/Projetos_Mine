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

        event.sender.sendMessage("§bOiie " + nome + " ! Muito bom te ter aqui!" );
        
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

    if (mensagem === "!resetarcontador") {
        event.cancel = true;

        const nome = event.sender.name;

        const identificador = "contador_" + nome;

        world.setDynamicProperty(identificador, 0);

        event.sender.sendMessage("§b" + nome + ", seu contador foi resetado!");
    }
});