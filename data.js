// Anúncios ILUSTRATIVOS de alto padrão em Belém (PA). Preços, endereços e imóveis são fictícios.
window.MV_BAIRROS = {
  'Umarizal': [-1.4440, -48.4880],
  'Nazaré': [-1.4535, -48.4840],
  'Batista Campos': [-1.4600, -48.4915],
  'Reduto': [-1.4482, -48.4955],
  'Cidade Velha': [-1.4600, -48.4985],
  'Marco': [-1.4350, -48.4640],
  'Fátima': [-1.4420, -48.4770],
  'Pedreira': [-1.4385, -48.4700]
};

// Campos: op (venda/aluguel), tipo, t (título), b (bairro), p (preço), c (condomínio), i (IPTU mensal),
// a (área m²), q (quartos), su (suítes), ba (banheiros), v (vagas), pet, mob (mobiliado), d (descrição)
// real:1 = anúncio real (dados do Instagram da imobiliária); ig = link do post; fotos = [arquivo, legenda] reais; lazer = itens do condomínio; null = a consultar
// dest:1 = aparece nos Destaques da página inicial
window.MV_IMOVEIS = [
  // ---------- VENDA ----------
  {op:'venda', tipo:'Cobertura', dest:1, t:'Cobertura duplex com vista para a baía', b:'Umarizal', p:4800000, c:3200, i:1100, a:420, q:4, su:4, ba:6, v:5, pet:1, mob:0, d:'Duplex no último andar com piscina privativa, deck gourmet e vista aberta para a Baía do Guajará. Living com pé-direito duplo, adega climatizada e automação completa.'},
  {op:'venda', tipo:'Apartamento', dest:1, t:'Apartamento de 4 suítes em andar alto', b:'Umarizal', p:2650000, c:2400, i:700, a:260, q:4, su:4, ba:6, v:4, pet:1, mob:0, d:'Um apartamento por andar, hall privativo e varanda gourmet integrada. Condomínio com piscina com raia, spa, academia e espaço gourmet.'},
  {op:'venda', tipo:'Casa', dest:1, t:'Casa em condomínio fechado com piscina', b:'Marco', p:2300000, c:1200, i:600, a:480, q:5, su:4, ba:6, v:4, pet:1, mob:0, d:'Casa térrea contemporânea em condomínio com segurança 24h. Piscina com prainha, jardim tropical, área gourmet e suíte master com closet duplo.'},
  {op:'venda', tipo:'Casa', dest:1, t:'Casarão histórico restaurado', b:'Cidade Velha', p:2900000, c:0, i:900, a:620, q:6, su:4, ba:7, v:3, pet:1, mob:0, d:'Casarão com fachada de azulejos portugueses restaurada, pé-direito de 5 metros e pátio interno ajardinado. A poucos passos do Forte do Presépio.'},
  {op:'venda', tipo:'Apartamento', dest:1, real:1, t:'Ed. Livello Garden: 2 quartos com suíte', b:'Batista Campos', end:'Av. Conselheiro Furtado', p:850000, c:null, i:null, a:68, q:2, su:1, v:null, pet:1, mob:0, ig:'https://www.instagram.com/p/DXNb4dOifGm/', fotos:[['fotos/livello/1.jpg','Fachada'],['fotos/livello/2.jpg','Sala'],['fotos/livello/3.jpg','Varanda'],['fotos/livello/4.jpg','Quarto'],['fotos/livello/5.jpg','Piscina'],['fotos/livello/6.jpg','Espaço gourmet'],['fotos/livello/7.jpg','Lounge'],['fotos/livello/8.jpg','Academia']], lazer:['Piscina','Churrasqueira','Sauna','Coworking','Espaço gourmet','Salão de festas','Área pet','Academia'], d:'Apartamento de 68 m² com 2 quartos, sendo 1 suíte, no Ed. Livello Garden, na Av. Conselheiro Furtado. Aceita financiamento. Condomínio com lazer completo: piscina, churrasqueira, sauna, coworking, espaço gourmet, salão de festas, área pet e academia. Marque a sua visita!'},
  {op:'venda', tipo:'Cobertura', t:'Cobertura linear com terraço gourmet', b:'Batista Campos', p:2200000, c:2100, i:640, a:280, q:3, su:3, ba:5, v:3, pet:1, mob:0, d:'Cobertura em um só nível com terraço de 90 m², churrasqueira, piscina de borda e jardim suspenso.'},
  {op:'venda', tipo:'Apartamento', t:'Apartamento de 3 suítes com varanda gourmet', b:'Reduto', p:1250000, c:1350, i:380, a:140, q:3, su:3, ba:4, v:2, pet:1, mob:0, d:'Torre recente, perto da Estação das Docas. Varanda gourmet com fechamento em vidro e acabamento em porcelanato de grande formato.'},
  {op:'venda', tipo:'Casa', t:'Casa contemporânea com jardim', b:'Marco', p:1850000, c:0, i:520, a:380, q:4, su:4, ba:5, v:4, pet:1, mob:0, d:'Projeto assinado com grandes vãos de vidro, jardim de paisagismo tropical, piscina aquecida e home office independente.'},
  {op:'venda', tipo:'Apartamento', t:'Apartamento garden com área externa', b:'Nazaré', p:1390000, c:1600, i:400, a:190, q:3, su:3, ba:4, v:3, pet:1, mob:0, d:'Garden com 60 m² de área externa privativa, ideal para quem quer quintal com a segurança de um condomínio.'},
  {op:'venda', tipo:'Apartamento', t:'Apartamento de 3 suítes com vista para o rio', b:'Reduto', p:1680000, c:1500, i:450, a:175, q:3, su:3, ba:4, v:3, pet:1, mob:0, d:'Andar alto com vista para o rio. Entregue com ar-condicionado em todos os ambientes e marcenaria planejada.'},
  {op:'venda', tipo:'Comercial', t:'Sala corporativa em torre empresarial', b:'Umarizal', p:1100000, c:1500, i:380, a:120, q:0, su:0, ba:2, v:3, pet:0, mob:0, d:'Laje corporativa com recepção, 3 vagas e vista panorâmica. Prédio com heliponto, gerador e controle de acesso.'},

  // ---------- ALUGUEL ----------
  {op:'aluguel', tipo:'Apartamento', dest:1, real:1, incl:1, t:'Ed. Residencial Vitória: 3 quartos com suíte', b:'Pedreira', end:'Tv. Humaitá', p:4800, c:0, i:0, a:86, q:3, su:1, ba:2, v:2, pet:0, mob:0, ig:'https://www.instagram.com/meuimovelfenix/reel/DhFmJOTKPDr/', modelo:'modelo-3d-vitoria.html', lazer:['Área de lazer','Academia'], d:'Apartamento de 86 m² no Ed. Residencial Vitória, na Tv. Humaitá, com 3 quartos, sendo 1 suíte, móveis modulados, andar alto, nascente e 2 vagas de garagem. Aluguel de R$ 4.800 com condomínio e IPTU inclusos. Condomínio com área de lazer e academia. Veja o vídeo do imóvel e agende sua visita!'},
  {op:'aluguel', tipo:'Cobertura', dest:1, t:'Cobertura com piscina privativa', b:'Nazaré', p:24000, c:3000, i:900, a:380, q:4, su:4, ba:6, v:4, pet:1, mob:1, d:'Cobertura mobiliada por arquiteto, com piscina privativa, sauna e terraço com vista para a cidade. Pronta para morar.'},
  {op:'aluguel', tipo:'Apartamento', dest:1, t:'Apartamento de 4 suítes mobiliado com vista', b:'Umarizal', p:18000, c:2400, i:700, a:260, q:4, su:4, ba:6, v:4, pet:1, mob:1, d:'Totalmente mobiliado e equipado, com vista para a baía. Condomínio com lazer completo e serviços pay-per-use.'},
  {op:'aluguel', tipo:'Casa', t:'Casa em condomínio com área de lazer', b:'Marco', p:15000, c:1200, i:550, a:420, q:4, su:4, ba:5, v:4, pet:1, mob:0, d:'Casa ampla em condomínio fechado, com piscina, espaço gourmet e jardim. Segurança 24h.'},
  {op:'aluguel', tipo:'Casa', t:'Casa com piscina e jardim', b:'Fátima', p:13000, c:0, i:450, a:350, q:4, su:3, ba:5, v:4, pet:1, mob:0, d:'Casa térrea com piscina, varanda gourmet e jardim com mangueiras centenárias. Portaria remota e cerca elétrica.'},
  {op:'aluguel', tipo:'Apartamento', t:'Apartamento de 3 suítes decorado', b:'Batista Campos', p:11500, c:1800, i:450, a:170, q:3, su:3, ba:4, v:3, pet:1, mob:1, d:'Decorado e mobiliado, com varanda gourmet e vista para a praça. Ideal para executivos e famílias.'},
  {op:'aluguel', tipo:'Apartamento', t:'Apartamento perto da Estação das Docas', b:'Reduto', p:9800, c:1400, i:380, a:145, q:3, su:3, ba:4, v:2, pet:1, mob:0, d:'Torre recente com lazer completo, a poucos minutos a pé da Estação das Docas.'},
  {op:'aluguel', tipo:'Comercial', t:'Sala corporativa mobiliada', b:'Nazaré', p:8500, c:1300, i:350, a:95, q:0, su:0, ba:2, v:2, pet:0, mob:1, d:'Sala mobiliada com sala de reunião, copa e recepção. Pronta para uso, em prédio com auditório.'}
];
