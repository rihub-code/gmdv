/* ============================================================
   CONTEÚDO DO SITE GMDV — edite só este arquivo para atualizar.
   Textos com duas versões: pt (português) e en (inglês).
   Use aspas simples ' '. Para apóstrofo dentro do texto, use \'
   Não esqueça a vírgula entre um item e outro.
   ============================================================ */

window.SITE = {

  /* PUBLICAÇÕES RECENTES (destaque no topo) */
  recentes: [
    { ref: 'Soares et al. 2024 · New Phytologist', link: 'https://doi.org/10.1111/nph.20343',
      titulo: { pt: 'Proper activity of the age-dependent miR156 is required for leaf heteroblasty and extrafloral nectary development in Passiflora spp.', en: 'Proper activity of the age-dependent miR156 is required for leaf heteroblasty and extrafloral nectary development in Passiflora spp.' },
      resumo: { pt: 'Em duas espécies de maracujá, a atividade do miR156 afeta a heteroblastia foliar, o tamanho e a quantidade de nectários extraflorais, o perfil de açúcares do néctar e até a interação com formigas.',
                en: 'In two passion fruit species, miR156 activity affects leaf heteroblasty, the size and number of extrafloral nectaries, nectar sugar profiles and even interactions with ants.' } },
    { ref: 'Carvalho Jr. et al. 2025 · The Plant Journal', link: 'https://doi.org/10.1111/tpj.17174',
      titulo: { pt: 'The miR319-based repression of SlTCP2/LANCEOLATE activity is required for regulating tomato fruit shape', en: 'The miR319-based repression of SlTCP2/LANCEOLATE activity is required for regulating tomato fruit shape' },
      resumo: { pt: 'A perda da regulação pelo miR319 no mutante La altera a divisão celular no carpelo, gerando ovários e frutos alongados e menos sementes — uma ligação nova entre o gene de domesticação OVATE e as respostas à auxina.',
                en: 'Losing miR319 regulation in the La mutant alters cell division in the carpel, giving elongated ovaries and fruits and fewer seeds — a new link between the domestication gene OVATE and auxin responses.' } }
  ],

  /* PROJETOS PRINCIPAIS */
  projetos: [
    { titulo: { pt: 'Luz, microRNAs e hormônios no desenvolvimento das plantas', en: 'Interactions between light, microRNAs and hormones in plant development' },
      texto: { pt: 'Investiga o módulo miR156/SPL9 como ponto de integração entre giberelina, brassinosteroides e luz no alongamento do hipocótilo de Arabidopsis, usando fenotipagem sob diferentes qualidades de luz, transcriptomas e ChIP-qPCR para encontrar alvos diretos de SPL9.',
               en: 'Studies the miR156/SPL9 module as a hub linking gibberellin, brassinosteroids and light during hypocotyl elongation in Arabidopsis, using phenotyping under different light qualities, transcriptomes and ChIP-qPCR to find direct SPL9 targets.' } },
    { titulo: { pt: 'Fotoperíodo e florescimento no tomateiro', en: 'Photoperiod and flowering in tomato' },
      texto: { pt: 'Avalia a ativação de SP5G por SlCONSTANS1 (SlCO1) sob dias longos, suas interações com PROCERA (DELLA) e PHYB1, e os alvos comuns entre as vias de fotoperíodo, giberelina e idade (miR156/SPLs), com mutantes CRISPR e plantas superexpressoras.',
               en: 'Evaluates SP5G activation by SlCONSTANS1 (SlCO1) under long days, its interactions with PROCERA (DELLA) and PHYB1, and common targets of the photoperiod, gibberellin and age (miR156/SPL) pathways, using CRISPR mutants and overexpressing plants.' } },
    { titulo: { pt: 'Remodeladores de cromatina e termomorfogênese no tomateiro', en: 'Chromatin remodelers in tomato development and thermomorphogenesis' },
      texto: { pt: 'Estuda como remodeladores de cromatina do tipo SWI/SNF2 modulam o desenvolvimento reprodutivo em culturas sob choque térmico e ondas de calor, buscando estratégias de melhoramento num clima em mudança.',
               en: 'Studies how SWI/SNF2-type chromatin remodelers modulate reproductive development in crops under heat shock and heat waves, aiming at breeding strategies for a changing climate.' } },
    { titulo: { pt: 'MicroRNAs extracelulares e o microbioma da rizosfera', en: 'Extracellular microRNAs and the rhizosphere microbiome' },
      texto: { pt: 'Pergunta se microRNAs extracelulares podem modular o desenvolvimento da planta e se pequenos RNAs extracelulares influenciam o microbioma da rizosfera ao longo do desenvolvimento.',
               en: 'Asks whether extracellular microRNAs can modulate plant development and whether extracellular small RNAs shape the rhizosphere microbiome during development.' } }
  ],

  /* PUBLICAÇÕES (ano, título, revista, link) — lista completa no Google Scholar */
  publicacoes: [
    ['2024', 'Proper activity of the age-dependent miR156 is required for leaf heteroblasty and extrafloral nectary development in Passiflora spp.', 'New Phytologist', 'https://doi.org/10.1111/nph.20343'],
    ['2025', 'The miR319-based repression of SlTCP2/LANCEOLATE activity is required for regulating tomato fruit shape', 'Plant J 121(1):e17174', 'https://doi.org/10.1111/tpj.17174'],
    ['2021', 'Plant Small RNA World Growing Bigger: tRNA-Derived Fragments, Longstanding Players in Regulatory Processes', 'Front Mol Biosci 8:63891', 'https://pubmed.ncbi.nlm.nih.gov/34164429'],
    ['2021', 'Guarding tomato fruit setting in adverse temperatures through the miRNA166-SlHB15A regulatory module', 'Mol Plant 14(7):1046-1048', 'https://pubmed.ncbi.nlm.nih.gov/34182155/'],
    ['2021', 'Shaping the root system: the interplay between miRNA regulatory hubs and phytohormones', 'J Exp Bot', 'https://pubmed.ncbi.nlm.nih.gov/34259838/'],
    ['2020', 'miR156-targeted SPL10 controls Arabidopsis root meristem activity and root-derived de novo shoot regeneration via cytokinin responses', 'J Exp Bot 71(3):934-950', 'https://pubmed.ncbi.nlm.nih.gov/31642910/'],
    ['2019', 'Tomato floral induction and flower development are orchestrated by the interplay between gibberellin and two unrelated microRNA-controlled modules', 'New Phytol 221(3):1328-1344', 'https://pubmed.ncbi.nlm.nih.gov/30238569/'],
    ['2019', 'Leaf heteroblasty in Passiflora edulis as revealed by metabolic profiling and expression analyses of the microRNAs miR156 and miR172', 'Ann Bot 123(7):1191-1203', 'https://pubmed.ncbi.nlm.nih.gov/30861065/'],
    ['2018', 'Molecular Control by Non-coding RNAs During Fruit Development: From Gynoecium Patterning to Fruit Ripening', 'Front Plant Sci 9:1760', 'https://pubmed.ncbi.nlm.nih.gov/30555499/'],
    ['2017', 'microRNA159-targeted SlGAMYB transcription factors are required for fruit set in tomato', 'Plant J 92(1):95-109', 'https://pubmed.ncbi.nlm.nih.gov/28715118/'],
    ['2017', 'Genome-wide identification and characterization of tRNA-derived RNA fragments in land plants', 'Plant Mol Biol 93(1-2):35-48', 'https://pubmed.ncbi.nlm.nih.gov/27681945/'],
    ['2016', 'Functional and evolutionary analyses of the miR156 and miR529 families in land plants', 'BMC Plant Biol 16:40', 'https://pubmed.ncbi.nlm.nih.gov/26841873/'],
    ['2015', 'The ASYMMETRIC LEAVES Complex Employs Multiple Modes of Regulation to Affect Adaxial-Abaxial Patterning and Leaf Complexity', 'Plant Cell 27(12):3321-3335', 'https://pubmed.ncbi.nlm.nih.gov/26589551/'],
    ['2014', 'microRNA156-targeted SPL/SBP box transcription factors regulate tomato ovary and fruit development', 'Plant J 78(4):604-618', 'https://pubmed.ncbi.nlm.nih.gov/24580734/'],
    ['2013', 'Global analysis of the sugarcane microtranscriptome reveals a unique composition of small RNAs associated with axillary bud outgrowth', 'J Exp Bot 64(8):2307-2320', ''],
    ['2011', 'Arabidopsis thaliana uncoupling proteins (AtUCPs): insights into gene expression during development and stress response and epigenetic regulation', 'J Bioenerg Biomembr 43(1):71-79', ''],
    ['2010', 'Identification and expression analysis of microRNAs and targets in the biofuel crop sugarcane', 'BMC Plant Biol 10:260 · 4th Top Etanol Award (2013)', 'https://pubmed.ncbi.nlm.nih.gov/21092324/'],
    ['2009', 'Pattern formation via small RNA mobility', 'Genes Dev 23(5):549-554 · James M. and Cathleen D. Stone Faculty Award, CSHL', 'https://pubmed.ncbi.nlm.nih.gov/19270155/'],
    ['2009', 'Regulation of small RNA accumulation in the maize shoot apex', 'PLoS Genet 5(1):e1000320', 'https://pubmed.ncbi.nlm.nih.gov/19119413/'],
    ['2007', 'Two small regulatory RNAs establish opposing fates of a developmental axis', 'Genes Dev 21(7):750-755', 'https://pubmed.ncbi.nlm.nih.gov/17403777'],
    ['2007', 'An Interplay Between Small Regulatory RNAs Patterns Leaves', 'Plant Signal Behav 2(6):519-521', 'https://pubmed.ncbi.nlm.nih.gov/19704546']
  ],

  /* EQUIPE ATUAL — preencha quando quiser mostrar os membros.
     Exemplo: { nome: 'Maria Souza', funcao: { pt: 'doutoranda', en: 'PhD student' }, lattes: 'http://lattes.cnpq.br/...' }
     Com a lista vazia, a seção de membros não aparece. */
  equipe: [],

  /* NOTÍCIAS E OPINIÕES */
  noticias: [
    { titulo: 'Estudo revela mecanismos moleculares essenciais para o desenvolvimento do tomate', fonte: 'Agência FAPESP', link: 'https://agencia.fapesp.br/estudo-revela-mecanismos-moleculares-essenciais-para-o-desenvolvimento-do-tomate/50165' },
    { titulo: 'Ramifications of sugarcane', fonte: 'Revista Pesquisa FAPESP', link: 'https://revistapesquisa.fapesp.br/en/ramifications-of-sugarcane-2/' },
    { titulo: 'Alteração genética gera tomates múltiplos', fonte: 'Revista Pesquisa FAPESP', link: 'https://revistapesquisa.fapesp.br/alteracao-genetica-gera-tomates-multiplos/' },
    { titulo: 'Epigenética na agricultura é tema de livro', fonte: 'Rural Pecuária', link: 'http://ruralpecuaria.com.br/tecnologia-e-manejo/livros-e-informativos/epigenetica-na-agricultura-e-tema-de-livro.html' },
    { titulo: 'The tragic tale of Nikolai Vavilov', fonte: 'Kew', link: 'https://www.kew.org/read-and-watch/the-tragic-tale-of-nikolai-vavilov' },
    { titulo: 'Opinion: We have been in lockdown, but deforestation has not', fonte: 'PNAS', link: 'https://www.pnas.org/content/early/2020/09/15/2018489117' }
  ],

  /* PARCEIROS */
  parceiros: [
    'John Innes Centre (JIC) — Norwich, UK',
    'Instituto de Bioquímica Vegetal y Fotosíntesis (IBVF) — Sevilla, España',
    'Centro de Tecnologia Canavieira (CTC) — Piracicaba, SP, Brasil'
  ]
};
