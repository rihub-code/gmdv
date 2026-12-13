/* ============================================================
   CONTEÚDO DO SITE GMDV — edite só este arquivo para atualizar.
   Cada texto tem duas versões: pt (português) e en (inglês).
   Textos ficam entre aspas simples ' '. Se precisar de apóstrofo
   dentro do texto, use \' (ex.: 'D\'Ávila').
   Não esqueça a vírgula entre um item e outro.
   ============================================================ */

window.SITE = {

  /* LINHAS DE PESQUISA
     icone: flor, fruto, semente, horm, cana ou rna */
  linhas: [
    { icone: 'flor',
      titulo: { pt: 'Florescimento', en: 'Flowering' },
      texto:  { pt: 'Como a giberelina e os microRNAs miR156 e miR319 coordenam a transição para a fase reprodutiva no tomateiro.',
                en: 'How gibberellin and the microRNAs miR156 and miR319 coordinate the shift to the reproductive phase in tomato.' } },
    { icone: 'fruto',
      titulo: { pt: 'Do ovário ao fruto', en: 'From ovary to fruit' },
      texto:  { pt: 'Vias reguladas por microRNAs que definem o estabelecimento do ovário e o início da frutificação.',
                en: 'MicroRNA-regulated pathways that set up the ovary and trigger fruit set.' } },
    { icone: 'semente',
      titulo: { pt: 'Formação de sementes', en: 'Seed formation' },
      texto:  { pt: 'O papel do miR159 no desenvolvimento dos óvulos — base para os tomates sem sementes obtidos pelo grupo.',
                en: 'The role of miR159 in ovule development — the basis for the seedless tomatoes produced by the group.' } },
    { icone: 'horm',
      titulo: { pt: 'Hormônios e pequenos RNAs', en: 'Hormones and small RNAs' },
      texto:  { pt: 'Interação de giberelina e estrigolactonas com microRNAs no controle da floração e da produção de frutos.',
                en: 'How gibberellin and strigolactones interact with microRNAs to control flowering and fruit yield.' } },
    { icone: 'cana',
      titulo: { pt: 'Arquitetura da cana-de-açúcar', en: 'Sugarcane architecture' },
      texto:  { pt: 'Pequenos RNAs no controle da ramificação (perfilhamento) da cana.',
                en: 'Small RNAs controlling branching (tillering) in sugarcane.' } },
    { icone: 'rna',
      titulo: { pt: 'Peptídeos de microRNAs', en: 'MicroRNA-encoded peptides' },
      texto:  { pt: 'Transcritos primários de microRNAs que codificam peptídeos regulatórios.',
                en: 'Primary microRNA transcripts that encode regulatory peptides.' } }
  ],

  /* NOTÍCIAS (mais recente primeiro)
     data: 'AAAA-MM' (ou '' se não souber)
     tema: um dos filtros — mesmo texto em todas as notícias do tema
     link e fonte: deixe '' se não houver */
  noticias: [
    { data: '2023-11', tema: { pt: 'Fruto', en: 'Fruit' },
      titulo: { pt: 'Estudo revela mecanismos moleculares essenciais para o desenvolvimento do tomate',
                en: 'Study reveals molecular mechanisms essential for tomato development' },
      resumo: { pt: 'Giberelina e microRNAs precisam interagir corretamente para formar o ovário. Publicado na Development.',
                en: 'Gibberellin and microRNAs must interact correctly for the ovary to form. Published in Development.' },
      link: 'https://agencia.fapesp.br/estudo-revela-mecanismos-moleculares-essenciais-para-o-desenvolvimento-do-tomate/50165',
      fonte: 'Agência FAPESP' },
    { data: '', tema: { pt: 'Floração', en: 'Flowering' },
      titulo: { pt: 'Estrigolactonas e microRNAs influenciam florescimento e frutos',
                en: 'Strigolactones and microRNAs shape flowering and fruiting' },
      resumo: { pt: 'Parceria com a Universidade de Turim publicada na PNAS.',
                en: 'Partnership with the University of Turin, published in PNAS.' },
      link: 'https://pointer.esalq.usp.br/print/106808', fonte: 'ESALQ' },
    { data: '2019-06', tema: { pt: 'microRNAs', en: 'microRNAs' },
      titulo: { pt: 'microRNA156 de plantas pode controlar o crescimento intestinal de camundongos',
                en: 'Plant microRNA156 may control intestinal growth in mice' },
      resumo: { pt: '', en: '' }, link: '', fonte: '' },
    { data: '2018-10', tema: { pt: 'Floração', en: 'Flowering' },
      titulo: { pt: 'Controle no florescimento do tomateiro', en: 'Controlling flowering in tomato' },
      resumo: { pt: 'Giberelina e dois microRNAs regulam a floração. Publicado na New Phytologist.',
                en: 'Gibberellin and two microRNAs regulate flowering. Published in New Phytologist.' },
      link: 'https://siarma.esalq.usp.br/print/103902', fonte: 'ESALQ' },
    { data: '2017-08', tema: { pt: 'Fruto', en: 'Fruit' },
      titulo: { pt: 'Desvendado mecanismo molecular de desenvolvimento do tomate',
                en: 'Molecular mechanism of tomato development uncovered' },
      resumo: { pt: 'MicroRNAs regulam a transformação dos ovários e podem gerar frutos sem sementes. Publicado no The Plant Journal.',
                en: 'MicroRNAs regulate ovary transformation and can yield seedless fruit. Published in The Plant Journal.' },
      link: 'https://revistapesquisa.fapesp.br/2017/08/28/desvendado-mecanismo-molecular-de-desenvolvimento-do-tomate/',
      fonte: 'Revista Pesquisa FAPESP' },
    { data: '2017-08', tema: { pt: 'Fruto', en: 'Fruit' },
      titulo: { pt: 'Tomate sem semente', en: 'Seedless tomato' },
      resumo: { pt: 'Pesquisa do grupo na ESALQ chama a atenção de consumidores e da agroindústria.',
                en: 'The group’s research at ESALQ draws the attention of consumers and agribusiness.' },
      link: 'https://listas.esalq.usp.br/print/103151', fonte: 'ESALQ' },
    { data: '2015-08', tema: { pt: 'Fruto', en: 'Fruit' },
      titulo: { pt: 'Alteração genética gera tomates múltiplos', en: 'Genetic change produces multiple tomatoes' },
      resumo: { pt: 'Plantas com produção aumentada de um microRNA geram frutos dos quais brotam outros frutos e estruturas florais.',
                en: 'Plants with higher levels of one microRNA bear fruits that sprout further fruits and floral structures.' },
      link: 'https://revistapesquisa.fapesp.br/alteracao-genetica-gera-tomates-multiplos/', fonte: 'Revista Pesquisa FAPESP' },
    { data: '2015-08', tema: { pt: 'Cana', en: 'Sugarcane' },
      titulo: { pt: 'Ramificação da cana-de-açúcar controlada por pequenos RNAs',
                en: 'Sugarcane branching controlled by small RNAs' },
      resumo: { pt: '', en: '' }, link: '', fonte: '' },
    { data: '2015-08', tema: { pt: 'microRNAs', en: 'microRNAs' },
      titulo: { pt: 'Transcritos primários de microRNAs codificam peptídeos regulatórios',
                en: 'Primary transcripts of microRNAs encode regulatory peptides' },
      resumo: { pt: 'Artigo de referência na área.', en: 'A landmark paper in the field.' },
      link: 'https://pubmed.ncbi.nlm.nih.gov/25807486/', fonte: 'PubMed' }
  ],

  /* EQUIPE — funcao é opcional */
  equipe: [
    { nome: 'Fabio Nogueira',     funcao: { pt: 'coordenador', en: 'principal investigator' } },
    { nome: 'Eder Marques Silva', funcao: { pt: 'pós-doc', en: 'postdoc' } },
    { nome: 'Pollyanna' },
    { nome: 'Gabriel' },
    { nome: 'João' },
    { nome: 'Airton' },
    { nome: 'Carlos' },
    { nome: 'Cristiane' },
    { nome: 'Geraldo Silva' }
  ],

  /* HISTÓRIA */
  historia: [
    { ano: '2011', texto: { pt: 'Em janeiro, o laboratório inicia suas atividades na UNESP, campus de Botucatu (SP).',
                            en: 'In January, the lab starts its work at UNESP, Botucatu campus (São Paulo state).' } },
    { ano: '2014', texto: { pt: 'Em setembro, o grupo e o laboratório se mudam para a ESALQ/USP, em Piracicaba.',
                            en: 'In September, the group and the lab move to ESALQ/USP in Piracicaba.' } },
    { ano: '2015', texto: { pt: 'Primeiros resultados de grande repercussão: tomates múltiplos e ramificação da cana controlada por pequenos RNAs.',
                            en: 'First widely reported results: multiple tomatoes and small-RNA control of sugarcane branching.' } },
    { ano: '2017', texto: { pt: 'Tomates sem sementes e o papel do miR159 no desenvolvimento dos óvulos.',
                            en: 'Seedless tomatoes and the role of miR159 in ovule development.' } },
    { ano: '2018', texto: { pt: 'Giberelina e microRNAs no controle do florescimento do tomateiro.',
                            en: 'Gibberellin and microRNAs in the control of tomato flowering.' } },
    { ano: '2023', texto: { pt: 'Conexão inédita entre as vias de microRNAs e giberelina na formação do ovário e do fruto.',
                            en: 'A first-ever link between microRNA and gibberellin pathways in ovary and fruit formation.' } }
  ]
};
