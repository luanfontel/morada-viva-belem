// Anúncios ILUSTRATIVOS em Belém (PA). Preços, endereços e imóveis são fictícios.
window.MV_BAIRROS = {
  'Cidade Velha': [-1.4600, -48.4985],
  'Batista Campos': [-1.4600, -48.4915],
  'Reduto': [-1.4482, -48.4955],
  'Nazaré': [-1.4535, -48.4840],
  'Umarizal': [-1.4440, -48.4880],
  'Fátima': [-1.4420, -48.4770],
  'São Brás': [-1.4520, -48.4710],
  'Marco': [-1.4350, -48.4640],
  'Pedreira': [-1.4300, -48.4740],
  'Telégrafo': [-1.4310, -48.4850],
  'Jurunas': [-1.4690, -48.4920],
  'Guamá': [-1.4720, -48.4700]
};

// dest:1 = aparece nos Destaques da página inicial
window.MV_IMOVEIS = [
  // ---------- ALUGUEL ----------
  {op:'aluguel', tipo:'Kitnet', dest:1, t:'Kitnet mobiliada perto da Doca', b:'Umarizal', p:1100, c:0, i:0, a:24, q:1, ba:1, v:0, pet:0, mob:1, d:'Kitnet mobiliada com ar-condicionado, cama de casal, frigobar e cooktop. Água e internet inclusas no aluguel. A poucos minutos a pé da Doca de Souza Franco.'},
  {op:'aluguel', tipo:'Kitnet', t:'Kitnet ao lado da universidade', b:'Guamá', p:750, c:0, i:0, a:20, q:1, ba:1, v:0, pet:1, mob:0, d:'Ideal para estudantes. Kitnet térrea com banheiro privativo, pia e espaço para fogão. Portão eletrônico e câmeras.'},
  {op:'aluguel', tipo:'Kitnet', t:'Kitnet com área de serviço', b:'Marco', p:850, c:0, i:0, a:26, q:1, ba:1, v:0, pet:1, mob:0, d:'Kitnet com área de serviço coberta e caixa d’água própria. Rua tranquila, perto de supermercado e linhas de ônibus.'},
  {op:'aluguel', tipo:'Kitnet', t:'Kitnet na Cidade Velha', b:'Cidade Velha', p:900, c:0, i:0, a:22, q:1, ba:1, v:0, pet:0, mob:1, d:'Kitnet mobiliada em casarão adaptado, perto do Ver-o-Peso e da Estação das Docas. Energia individual.'},
  {op:'aluguel', tipo:'Apartamento', t:'Apartamento 2 quartos com varanda', b:'Nazaré', p:2600, c:650, i:90, a:68, q:2, ba:2, v:1, pet:1, mob:0, d:'Apartamento com 1 suíte, varanda, armários planejados na cozinha e nos quartos. Prédio com piscina e portaria 24h.'},
  {op:'aluguel', tipo:'Apartamento', dest:1, t:'Apartamento 3 suítes com vista para a baía', b:'Umarizal', p:5200, c:1300, i:220, a:120, q:3, ba:4, v:2, pet:1, mob:0, d:'Andar alto com vista para a Baía do Guajará. Varanda gourmet, 3 suítes, dependência completa e lazer com academia e salão de festas.'},
  {op:'aluguel', tipo:'Apartamento', t:'Apartamento compacto mobiliado', b:'Batista Campos', p:2200, c:520, i:70, a:45, q:1, ba:1, v:1, pet:0, mob:1, d:'Mobiliado e equipado, pronto para morar. A duas quadras da Praça Batista Campos. Prédio com elevador e vaga coberta.'},
  {op:'aluguel', tipo:'Apartamento', t:'Apartamento 2 quartos perto do Bosque', b:'Marco', p:1800, c:480, i:60, a:58, q:2, ba:1, v:1, pet:1, mob:0, d:'Apartamento ventilado, nascente, com área de serviço separada. Perto do Bosque Rodrigues Alves.'},
  {op:'aluguel', tipo:'Casa', t:'Casa com quintal e 2 vagas', b:'Marco', p:2400, c:0, i:110, a:130, q:3, ba:2, v:2, pet:1, mob:0, d:'Casa térrea com 3 quartos (1 suíte), quintal com mangueira, garagem para 2 carros e área de churrasqueira.'},
  {op:'aluguel', tipo:'Casa', t:'Casa térrea reformada', b:'Pedreira', p:1700, c:0, i:80, a:100, q:2, ba:1, v:1, pet:1, mob:0, d:'Reformada recentemente: piso novo, telhado revisado e pintura. Rua asfaltada e próxima de feira e comércio.'},
  {op:'aluguel', tipo:'Casa', dest:1, t:'Casa com piscina', b:'Telégrafo', p:3800, c:0, i:160, a:180, q:4, ba:3, v:3, pet:1, mob:0, d:'Casa ampla com piscina, varanda e 4 quartos. Portão automático e cerca elétrica.'},
  {op:'aluguel', tipo:'Sobrado', t:'Sobrado em vila fechada', b:'Fátima', p:3000, c:200, i:120, a:150, q:3, ba:3, v:2, pet:1, mob:0, d:'Sobrado em vila com portão e segurança. 3 quartos no andar de cima, sala ampla e cozinha americana.'},
  {op:'aluguel', tipo:'Comercial', t:'Ponto comercial com vitrine', b:'São Brás', p:3500, c:0, i:180, a:60, q:0, ba:1, v:0, pet:0, mob:0, d:'Loja térrea com vitrine para a rua, porta de enrolar e banheiro. Grande fluxo de pedestres, perto do Mercado de São Brás.'},

  // ---------- VENDA ----------
  {op:'venda', tipo:'Apartamento', dest:1, t:'Apartamento alto padrão, 3 suítes', b:'Umarizal', p:1150000, c:1400, i:380, a:135, q:3, ba:4, v:2, pet:1, mob:0, d:'Andar alto, varanda gourmet, 3 suítes e 2 vagas. Condomínio clube com piscina, academia e quadra.'},
  {op:'venda', tipo:'Apartamento', t:'Apartamento 2 quartos com lazer', b:'Marco', p:420000, c:550, i:120, a:64, q:2, ba:2, v:1, pet:1, mob:0, d:'Apartamento com suíte, varanda e lazer completo. Aceita financiamento e FGTS.'},
  {op:'venda', tipo:'Apartamento', t:'Apartamento reformado perto da Praça', b:'Nazaré', p:680000, c:900, i:200, a:95, q:3, ba:2, v:2, pet:1, mob:0, d:'Totalmente reformado, com 3 quartos e cozinha integrada. Perto da Basílica de Nazaré e da Praça da República.'},
  {op:'venda', tipo:'Apartamento', t:'Studio novo com rooftop', b:'Batista Campos', p:365000, c:480, i:95, a:34, q:1, ba:1, v:1, pet:1, mob:1, d:'Studio em prédio novo com rooftop, lavanderia e coworking. Ótimo para morar ou alugar por temporada.'},
  {op:'venda', tipo:'Casa', t:'Casa ampla com garagem', b:'Pedreira', p:480000, c:0, i:140, a:200, q:3, ba:2, v:3, pet:1, mob:0, d:'Casa em terreno de 10x30 com garagem para 3 carros, quintal e espaço para ampliar.'},
  {op:'venda', tipo:'Casa', t:'Casa de esquina', b:'Jurunas', p:320000, c:0, i:90, a:140, q:3, ba:1, v:1, pet:1, mob:0, d:'Casa de esquina com bom potencial comercial. 3 quartos, sala, cozinha e área externa.'},
  {op:'venda', tipo:'Casa', dest:1, t:'Casa histórica restaurada', b:'Cidade Velha', p:850000, c:0, i:240, a:260, q:4, ba:3, v:1, pet:1, mob:0, d:'Casarão com fachada de azulejos restaurada, pé-direito alto e pátio interno. Perto do Forte do Presépio.'},
  {op:'venda', tipo:'Sobrado', dest:1, t:'Sobrado com terraço', b:'São Brás', p:590000, c:0, i:160, a:210, q:4, ba:3, v:2, pet:1, mob:0, d:'Sobrado com terraço no segundo andar, 4 quartos (2 suítes) e garagem coberta.'},
  {op:'venda', tipo:'Kitnet', t:'Kitnet para investir', b:'Guamá', p:150000, c:0, i:40, a:28, q:1, ba:1, v:0, pet:0, mob:0, d:'Kitnet já alugada, com renda de R$ 750 por mês. Perto da universidade, com alta procura.'},
  {op:'venda', tipo:'Terreno', t:'Terreno 10x30 murado', b:'Telégrafo', p:260000, c:0, i:60, a:300, q:0, ba:0, v:0, pet:0, mob:0, d:'Terreno plano e murado, documentação em dia. Bom para casa ou pequeno prédio.'},
  {op:'venda', tipo:'Comercial', t:'Sala comercial em torre', b:'Reduto', p:390000, c:750, i:150, a:42, q:0, ba:1, v:1, pet:0, mob:0, d:'Sala em torre empresarial com recepção, 1 vaga e vista para a cidade. Entregue com piso e forro.'}
];
