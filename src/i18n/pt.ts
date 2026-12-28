import type { Dictionary } from "./types"

export const pt: Dictionary = {
  meta: {
    title: "Creative Island Software · Apps simples e sem contas",
    description:
      "Creative Island Software: apps móveis simples e bonitos, sem contas. Kaizen, Toki, Danjiki e Kakeibo, desenvolvidos por Bastián Berríos no Chile.",
  },
  nav: { label: "Principal", about: "Sobre", projects: "Apps", contact: "Contato", collabs: "Projetos" },
  hero: {
    eyebrow: "Desenvolvimento independente · Chile",
    titleLine1: "Apps simples,",
    titleLine2: "bonitos e sem contas.",
    ctaProjects: "Ver meus apps",
    ctaContact: "Contato",
    iconsLabel: "Meus apps",
  },
  about: {
    title: "Sobre",
    paragraphs: [
      "Sou Bastián Berríos, Engenheiro Civil de Informática (Ingeniero Civil Informático) do Chile, com mais de 5 anos de experiência em desenvolvimento de software e jogos. A Creative Island Software é meu estúdio independente: uma pequena ilha onde faço apps simples, bonitos e que respeitam a sua privacidade.",
      "Já participei de todo o ciclo de um produto: requisitos, design, programação, testes e manutenção. Meus apps usam React, TypeScript e Tauri, não pedem conta e guardam seus dados apenas no seu dispositivo.",
      "O nome Creative Island Software nasceu no meu primeiro ano de universidade, ao criar uma empresa fictícia para uma disciplina. Sempre acreditei que um projeto, para se tornar realidade, precisa de nome e sobrenome. Minha meta é transformá-lo em breve em uma empresa real.",
    ],
    values: [
      { title: "Sem contas", text: "Você abre o app e usa. Sem cadastro nem senhas." },
      { title: "Dados no seu dispositivo", text: "Tudo é guardado localmente; não há servidores próprios." },
      { title: "Feitos com carinho", text: "Interfaces cuidadas, claras e sem distrações." },
    ],
  },
  projects: {
    title: "Apps",
    intro: "Apps feitos com React, TypeScript e Tauri, com camada nativa no Android.",
    published: "Publicado",
    development: "Em desenvolvimento",
    play: "Ver no Google Play",
    allOnPlay: "Ver todos os meus apps no Google Play",
    zoom: "Ampliar: {alt}",
    close: "Fechar",
    chipsLabel: "Plataformas e tecnologia",
    shotAlt: "{app}: captura de tela {n}",
  },
  collabs: {
    title: "Projetos",
    intro: "Jogos, experiências interativas e programas em que trabalhei como programador.",
    visit: "Ver projeto",
    credit: "Imagem oficial do jogo, © de seus titulares.",
    creditCapture: "Imagem retirada de um vídeo do projeto.",
    independent: "Projeto independente",
    items: {
      "empresa-agricola": {
        role: "Criador e desenvolvedor",
        description:
          "Programa de desktop para administrar as fichas dos trabalhadores de uma empresa agrícola. Substitui dados espalhados em milhares de contratos em Word por uma ficha única por pessoa, com busca por nome ou RUT (o documento de identidade chileno), importação e exportação CSV e backups automáticos. Funciona sem internet.",
        credit: "A interface está em espanhol. As pessoas da captura de tela são fictícias.",
      },
      "under-roots": {
        role: "Desenvolvedor (Godot)",
        description:
          "Um plataforma 3D de colecionáveis com elementos de ação e furtividade, com visual retrô e movimentação moderna. Desenvolvi a lógica de plataformas e física, um sistema de checkpoints com gerenciamento de estados e as mecânicas de interação e controle do jogador.",
      },
      "tormented-souls": {
        role: "Programador de jogos",
        description:
          "Uma aventura de terror e sobrevivência com câmera fixa, inspirada nos clássicos do gênero e disponível no Steam. Participei da programação.",
      },
      "revenant-souls": {
        role: "Programador líder e game design",
        description:
          "Um jogo de sobrevivência e exploração em um mundo aberto 2D, com morte permanente e ressurreição por meio de sacrifícios. Liderei o desenvolvimento: escrevi o documento de design (GDD), conduzi as reuniões da equipe, apoiei o planejamento e projetei novas mecânicas.",
      },
      "museo-corbeta-esmeralda": {
        role: "Líder de equipe e programador (Unity)",
        description:
          "Experiência interativa para o Museu Corbeta Esmeralda, com animações, mapas e atividades sobre o mar e os portos do Chile. Liderei uma equipe pequena e me reuni com o cliente para definir o escopo.",
      },
      "toro-de-piedra": {
        role: "Líder de equipe e programador (Unity)",
        description:
          "Atividade interativa com Kinect para o vinho Toro de Piedra: o público participava pisando uvas diante de uma tela. Liderei uma equipe pequena e me reuni com o cliente para definir o escopo.",
      },
      "dr-panda-school": {
        role: "Programador (migração)",
        description:
          "Um jogo infantil do Dr. Panda na versão web. Participei da migração do jogo do Unity (C#) para o Cocos Creator (TypeScript).",
      },
    },
  },
  contact: {
    title: "Contato",
    introGithub: "Veja mais do meu trabalho no GitHub.",
    introEmail: "Dúvidas, ideias ou comentários sobre algum app? Escreva para mim.",
    github: "GitHub · bbastiann",
  },
  footer: { country: "Chile", privacy: "Política de privacidade" },
  apps: {
    motivzen: {
      tagline: "Uma frase estoica para cada dia",
      description:
        "Todo dia, uma frase curta e forte inspirada no estoicismo, no app e em um widget na tela inicial. Citações de Marco Aurélio, Sêneca, Epicteto e outros, máximas originais, lembrete diário opcional e 8 idiomas.",
    },
    aguita: {
      tagline: "Seu lembrete para beber água",
      description:
        "Registre cada copo com um toque e veja seu progresso rumo à meta do dia, com histórico, sequências e uma curiosidade sobre hidratação a cada dia. Com lembretes suaves no seu horário e um widget para a tela inicial.",
    },
    kaizen: {
      tagline: "Melhore um pouco a cada dia",
      description:
        "Um rastreador de hábitos minimalista e aconchegante. Marque sua lista diária, construa sequências e acompanhe seu progresso por semana, mês e ano. Inclui hábitos para abandonar, categorias com cor e widgets na tela inicial.",
    },
    toki: {
      tagline: "Pomodoro sereno para estudar",
      description:
        "Um temporizador de concentração com visual aconchegante. Pomodoro, contagem regressiva e cronômetro, com relógios digital, de anel ou analógico, temas claro e escuro e estatísticas das suas sessões de foco.",
    },
    danjiki: {
      tagline: "Seu registro de jejum intermitente",
      description:
        "Registre seu jejum com um cronômetro e planos como 16-8 ou 18-6. Descubra as 11 etapas do corpo enquanto você jejua, anote seu peso e acompanhe sua evolução. Com widget e avisos a cada nova etapa. Disponível em 8 idiomas.",
    },
    "bolsillo-claro": {
      tagline: "Gastos e cartões, sem complicação",
      description:
        "Controle o limite dos seus cartões e os pequenos gastos: quanto resta, datas de fechamento e pagamento, meta mensal, gastos recorrentes, parcelas e backup em arquivo. Disponível em 8 idiomas.",
    },
  },
}
