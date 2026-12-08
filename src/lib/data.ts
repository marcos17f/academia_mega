// PLACEHOLDER = dado não confirmado no Instagram; trocar antes de publicar.
export const WA = "5589981311203";
export const waLink = (msg = "Olá! Quero agendar uma aula experimental na Mega Forma.") =>
  `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
export const INSTAGRAM = "https://www.instagram.com/formaacademiamega/";
export const FONE = "(89) 98131-1203";
export const ENDERECO = "Curimatá — PI (endereço completo: PLACEHOLDER)";

export const modalidades = [
  { n: "01", nome: "MUSCULAÇÃO", titulo: "Musculação com professor no salão", txt: "Salão equipado com estações de força, barras livres e acompanhamento do professor em cada série.", itens: ["Avaliação física", "Ficha individual", "Máquinas articuladas", "Professor no salão"] },
  { n: "02", nome: "FUNCIONAL", titulo: "Funcional em grupo", txt: "Treino funcional em grupo: circuitos, corda naval e movimento livre. Terças e quintas.", itens: ["Turmas em grupo", "Corda naval", "Circuitos", "Terça e quinta"] },
  { n: "03", nome: "AERÓBICO", titulo: "Cardio sem monotonia", txt: "Esteiras, bikes e elípticos para queimar caloria e ganhar fôlego com o ar-condicionado ligado.", itens: ["Esteiras", "Bikes", "Elípticos", "Condicionamento"] },
  { n: "04", nome: "AVALIAÇÃO", titulo: "Avaliação que mede evolução", txt: "Bioimpedância e composição corporal para você acompanhar a evolução com número, não com achismo.", itens: ["Bioimpedância", "Composição corporal", "Controle de medidas", "Acompanhamento"] },
];

// PLACEHOLDER: valores fictícios
export const planos = [
  { nome: "MENSAL", preco: "00", per: "/mês", itens: ["Musculação livre", "Avaliação física", "Sem fidelidade"], destaque: false },
  { nome: "TRIMESTRAL", preco: "00", per: "/mês", itens: ["Tudo do Mensal", "Funcional incluso", "Avaliação a cada 3 meses", "Convide um amigo por mês"], destaque: true },
  { nome: "ANUAL", preco: "00", per: "/mês", itens: ["Tudo do Trimestral", "Melhor preço", "Camiseta da casa"], destaque: false },
];

// PLACEHOLDER: horários fictícios
export const horarios = {
  semana: "Seg a sex · 05h às 22h",
  fim: "Sáb · 08h às 12h",
};

export const faq = [
  { q: "Como funciona a aula experimental?", a: "Você chama no WhatsApp, a gente confirma o horário e você treina com um professor acompanhando. Sem compromisso." },
  { q: "Tem taxa de matrícula ou fidelidade?", a: "Confirmar com a academia (PLACEHOLDER)." },
  { q: "Nunca treinei. Posso começar?", a: "Pode. Começamos com avaliação física e uma ficha feita para o seu nível e seu objetivo." },
  { q: "Tem avaliação física?", a: "Sim, com bioimpedância e composição corporal, para acompanhar sua evolução." },
];

export const fotos = ["f2", "f3", "f4", "f5", "f6", "f1"];
export const reel = ["v0", "v1", "v2", "v3", "v4", "v5"];

export const manifesto =
  "A Mega Forma é uma academia de Curimatá montada pra treinar: salão de musculação completo, funcional em grupo e avaliação física com bioimpedância. Aqui ninguém treina sozinho, e a primeira aula é por nossa conta.";

export const dias = ["SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
// PLACEHOLDER: grade de exemplo, confirmar com a academia
const base = [
  { h: "06:00", n: "Musculação", p: "Salão completo", d: "livre" },
  { h: "12:00", n: "Aeróbico", p: "Esteiras e bikes", d: "livre" },
  { h: "18:30", n: "Funcional", p: "Treino em grupo", d: "60 min" },
];
export const agenda = [base, base, base, base, base, [base[0], base[1]]];
