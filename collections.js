const collections = [
  {
    "id": "linha-leve",
    "name": "Linha Leve",
    "desc": "Só cor, em tons suaves e listrinhas finas.",
    "image": "assets/colecoes/linha-leve.webp",
    "width": 1638,
    "height": 2048,
    "cover": "assets/estampas/linha-leve.webp",
    "audience": "meninas"
  },
  {
    "id": "linha-firme",
    "name": "Linha Firme",
    "desc": "Só cor, em tons fechados e listrinhas finas.",
    "image": "assets/colecoes/linha-firme.webp",
    "width": 1638,
    "height": 2048,
    "cover": "assets/estampas/linha-firme.webp",
    "audience": "meninos"
  },
  {
    "id": "galera-dos-numeros",
    "name": "Galera dos Números",
    "desc": "Dez personagens cheios de atitude.",
    "image": "assets/colecoes/galera-dos-numeros.webp",
    "width": 1638,
    "height": 2048,
    "cover": "assets/estampas/galera-dos-numeros.webp",
    "audience": "unissex"
  },
  {
    "id": "jardim-retro",
    "name": "Jardim Retrô",
    "desc": "Margaridas e ondas com cara de anos 70.",
    "image": "assets/colecoes/jardim-retro.webp",
    "width": 1638,
    "height": 2048,
    "cover": "assets/estampas/jardim-retro.webp",
    "audience": "meninas"
  },
  {
    "id": "vibe-mix",
    "name": "Vibe Mix",
    "desc": "Uma estampa diferente para cada número.",
    "image": "assets/colecoes/vibe-mix.webp",
    "width": 1638,
    "height": 2048,
    "cover": "assets/estampas/vibe-mix.webp",
    "audience": "meninas"
  },
  {
    "id": "modo-radical",
    "name": "Modo Radical",
    "desc": "Raio, pixel, pista e camuflado.",
    "image": "assets/colecoes/modo-radical.webp",
    "width": 1638,
    "height": 2048,
    "cover": "assets/estampas/modo-radical.webp",
    "audience": "meninos"
  },
  {
    "id": "doce-laco",
    "name": "Doce Laço",
    "desc": "Vichy, florzinhas e muito carinho.",
    "image": "assets/colecoes/doce-laco.webp",
    "width": 1638,
    "height": 2048,
    "cover": "assets/estampas/doce-laco.webp",
    "audience": "meninas"
  },
  {
    "id": "mundo-da-lua",
    "name": "Mundo da Lua",
    "desc": "Para quem estuda com a cabeça nas estrelas.",
    "image": "assets/colecoes/mundo-da-lua.webp",
    "width": 1638,
    "height": 2048,
    "cover": "assets/estampas/mundo-da-lua.webp",
    "audience": "meninos"
  },
  {
    "id": "camisa-10",
    "name": "Camisa 10",
    "desc": "Para quem entra em campo até na prova.",
    "image": "assets/colecoes/camisa-10.webp",
    "width": 1638,
    "height": 2048,
    "cover": "assets/estampas/camisa-10.webp",
    "audience": "meninos"
  },
  {
    "id": "verao-sem-fim",
    "name": "Verão Sem Fim",
    "desc": "Folhas, frutas e flores em aquarela.",
    "image": "assets/colecoes/verao-sem-fim.webp",
    "width": 1638,
    "height": 2048,
    "cover": "assets/estampas/verao-sem-fim.webp",
    "audience": "meninas"
  },
  {
    "id": "raio-de-sol",
    "name": "Raio de Sol",
    "desc": "Arco-íris, sol e tons da terra.",
    "image": "assets/colecoes/raio-de-sol.webp",
    "width": 1638,
    "height": 2048,
    "cover": "assets/estampas/raio-de-sol.webp",
    "audience": "unissex"
  },
  {
    "id": "explosao-pop",
    "name": "Explosão Pop",
    "desc": "Cor, forma e energia no volume máximo.",
    "image": "assets/colecoes/explosao-pop.webp",
    "width": 1638,
    "height": 2048,
    "cover": "assets/estampas/explosao-pop.webp",
    "audience": "meninas"
  },
  {
    "id": "proxima-fase",
    "name": "Próxima Fase",
    "desc": "Cada conta certa, um nível a mais.",
    "image": "assets/colecoes/proxima-fase.webp",
    "width": 1638,
    "height": 2048,
    "cover": "assets/estampas/proxima-fase.webp",
    "audience": "meninos"
  },
  {
    "id": "mil-coracoes",
    "name": "Mil Corações",
    "desc": "Corações por todo lado, em tons pastel.",
    "image": "assets/colecoes/mil-coracoes.webp",
    "width": 2160,
    "height": 2700,
    "coverSwatch": true,
    "audience": "meninas"
  },
  {
    "id": "alto-astral",
    "name": "Alto Astral",
    "desc": "Arco-íris, florzinhas e muito sorriso.",
    "image": "assets/colecoes/alto-astral.webp",
    "width": 2160,
    "height": 2700,
    "coverSwatch": true,
    "audience": "meninas"
  },
  {
    "id": "abraco-de-nuvem",
    "name": "Abraço de Nuvem",
    "desc": "Nuvens, arco-íris e corações de rendinha.",
    "image": "assets/colecoes/abraco-de-nuvem.webp",
    "width": 2160,
    "height": 2700,
    "coverSwatch": true,
    "audience": "meninas"
  },
  {
    "id": "feirinha",
    "name": "Feirinha",
    "desc": "Frutinhas sorridentes e laço vermelho.",
    "image": "assets/colecoes/feirinha.webp",
    "width": 2160,
    "height": 2700,
    "coverSwatch": true,
    "audience": "meninas"
  },
  {
    "id": "chiclete",
    "name": "Chiclete",
    "desc": "Tudo pink, docinho e brilhante.",
    "image": "assets/colecoes/chiclete.webp",
    "width": 2160,
    "height": 2700,
    "coverSwatch": true,
    "audience": "meninas"
  },
  {
    "id": "minhas-coisinhas",
    "name": "Minhas Coisinhas",
    "desc": "Copão, chaveiro, xuxinha e muito estilo.",
    "image": "assets/colecoes/minhas-coisinhas.webp",
    "width": 2160,
    "height": 2700,
    "coverSwatch": true,
    "audience": "meninas"
  },
  {
    "id": "micanga",
    "name": "Miçanga",
    "desc": "Pulseirinhas coloridas da amizade.",
    "image": "assets/colecoes/micanga.webp",
    "width": 2160,
    "height": 2700,
    "coverSwatch": true,
    "audience": "meninas"
  },
  {
    "id": "confeitaria",
    "name": "Confeitaria",
    "desc": "Cupcakes, sorvetes e granulado.",
    "image": "assets/colecoes/confeitaria.webp",
    "width": 2160,
    "height": 2700,
    "coverSwatch": true,
    "audience": "meninas"
  },
  {
    "id": "miau",
    "name": "Miau",
    "desc": "Uma turma de gatinhos cheios de estilo.",
    "image": "assets/colecoes/miau.webp",
    "width": 2160,
    "height": 2700,
    "coverSwatch": true,
    "audience": "meninas"
  },
  {
    "id": "au-au-fashion",
    "name": "Au Au Fashion",
    "desc": "Cachorrinhos de óculos, laço e flores.",
    "image": "assets/colecoes/au-au-fashion.webp",
    "width": 2160,
    "height": 2700,
    "coverSwatch": true,
    "audience": "meninas"
  },
  {
    "id": "pequeno-astronauta",
    "name": "Pequeno Astronauta",
    "desc": "Estrelas, planetas e um astronauta curioso.",
    "image": "assets/colecoes/pequeno-astronauta.webp",
    "width": 2160,
    "height": 2700,
    "cover": "assets/estampas/pequeno-astronauta.webp",
    "audience": "meninos"
  },
  {
    "id": "grand-prix",
    "name": "Grand Prix",
    "desc": "Carrinhos de corrida e bandeira quadriculada.",
    "image": "assets/colecoes/grand-prix.webp",
    "width": 2160,
    "height": 2700,
    "cover": "assets/estampas/grand-prix.webp",
    "audience": "meninos"
  },
  {
    "id": "garagem-classica",
    "name": "Garagem Clássica",
    "desc": "Carro antigo, fusquinha e moto em tons de azul.",
    "image": "assets/colecoes/garagem-classica.webp",
    "width": 2160,
    "height": 2700,
    "cover": "assets/estampas/garagem-classica.webp",
    "audience": "meninos"
  },
  {
    "id": "plantao-heroi",
    "name": "Plantão Herói",
    "desc": "Bombeiro, polícia e helicóptero de resgate.",
    "image": "assets/colecoes/plantao-heroi.webp",
    "width": 2160,
    "height": 2700,
    "cover": "assets/estampas/plantao-heroi.webp",
    "audience": "meninos"
  },
  {
    "id": "ceu-de-aventura",
    "name": "Céu de Aventura",
    "desc": "Aviõezinhos com pilotos muito simpáticos.",
    "image": "assets/colecoes/ceu-de-aventura.webp",
    "width": 2160,
    "height": 2700,
    "cover": "assets/estampas/ceu-de-aventura.webp",
    "audience": "meninos"
  },
  {
    "id": "ursinho-groove",
    "name": "Ursinho Groove",
    "desc": "Um ursinho estiloso no ritmo do sax.",
    "image": "assets/colecoes/ursinho-groove.webp",
    "width": 2160,
    "height": 2700,
    "cover": "assets/estampas/ursinho-groove.webp",
    "audience": "meninos"
  },
  {
    "id": "dino-amigo",
    "name": "Dino Amigo",
    "desc": "Dinossauros fofos em listra e xadrez.",
    "image": "assets/colecoes/dino-amigo.webp",
    "width": 2160,
    "height": 2700,
    "cover": "assets/estampas/dino-amigo.webp",
    "audience": "meninos"
  },
  {
    "id": "melhores-amigos",
    "name": "Melhores Amigos",
    "desc": "Cachorrinhos de bandana, ossinhos e patinhas.",
    "image": "assets/colecoes/melhores-amigos.webp",
    "width": 2160,
    "height": 2700,
    "cover": "assets/estampas/melhores-amigos.webp",
    "audience": "meninos"
  },
  {
    "id": "safari",
    "name": "Safari",
    "desc": "Leão, girafa, zebra e elefante em tons neutros.",
    "image": "assets/colecoes/safari.webp",
    "width": 2160,
    "height": 2700,
    "cover": "assets/estampas/safari.webp",
    "audience": "unissex"
  },
  {
    "id": "role",
    "name": "Rolê",
    "desc": "Skate, boné, óculos e controle no xadrez.",
    "image": "assets/colecoes/role.webp",
    "width": 2160,
    "height": 2700,
    "cover": "assets/estampas/role.webp",
    "audience": "meninos"
  },
  {
    "id": "mix-doce",
    "name": "Mix Doce",
    "desc": "Ondas, granulado, corações e florzinhas.",
    "image": "assets/colecoes/mix-doce.webp",
    "width": 2160,
    "height": 2700,
    "cover": "assets/estampas/mix-doce.webp",
    "audience": "meninas"
  },
  {
    "id": "mix-groovy",
    "name": "Mix Groovy",
    "desc": "Ondas retrô, losangos e serpentina.",
    "image": "assets/colecoes/mix-groovy.webp",
    "width": 2160,
    "height": 2700,
    "cover": "assets/estampas/mix-groovy.webp",
    "audience": "meninas"
  }
];

collections.sort((a,b)=>a.name.localeCompare(b.name,'pt-BR',{sensitivity:'base'}));
