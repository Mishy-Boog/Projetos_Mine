import {world} from
"@minecraft/server";

const jogadoresConfirmando = new Map();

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

        jogadoresConfirmando.set(nome, true);

        const identificador = "contador_" + nome;

        

        event.sender.sendMessage("§b" + nome + ", tem certeza que deseja zerar seu contador?" +
            " Digite !confirmarreset para confirmar ou !cancelarreset para cancelar.");
    }

    if (mensagem === "!confirmarreset") {
        event.cancel = true;

        const nome = event.sender.name;

        if (jogadoresConfirmando.has(nome)){
            jogadoresConfirmando.delete(nome);

            const identificador = "contador_" + nome;

            world.setDynamicProperty(identificador, 0);

            event.sender.sendMessage("§b" + nome + ", seu contador foi zerado!");
        } else {
            event.sender.sendMessage("§c" + nome + ", você não possui nenhum reset pendente!");
        }
    }

    if(mensagem ==="!cancelarreset") {
        event.cancel = true;

        const nome = event.sender.name;

        if (jogadoresConfirmando.has(nome)) {

            jogadoresConfirmando.delete(nome);

            event.sender.sendMessage("§a" + nome + ",  sua solicitaçao de reset foi cancelada!" );
        } else {
            event.sender.sendMessage("§c" + nome + ", você não possui nenhum reset pendente!");
        }
    }
});