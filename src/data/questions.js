// Dati fittizi (placeholder) per le 10 domande del simulatore AI-Index.
// Sostituire liberamente testi e valori. Ogni opzione ha un "value" in centesimi.
// Il punteggio finale = somma dei value (progettato per restare in 40..100).
//
// Logica di bilanciamento:
//  - Ogni domanda contribuisce da 4 a 10 punti (min 4 => 40, max 10 => 100)
//  - value più BASSO = situazione meno efficiente (più inefficienza)
//  - value più ALTO  = processo già ottimizzato / gestito

export const questions = [
  {
    id: 1,
    title: 'Come gestisci attualmente le email e le comunicazioni con i clienti?',
    options: [
      { label: 'Rispondo manualmente, una per una', value: 4 },
      { label: 'Uso template/firme predefinite', value: 6 },
      { label: 'Ho regole e automazioni di base', value: 8 },
      { label: 'Uso un sistema di AI/automazione integrato', value: 10 },
    ],
  },
  {
    id: 2,
    title: 'Come raccogli e organizzi i lead commerciali?',
    options: [
      { label: 'Fogli Excel o carta', value: 4 },
      { label: 'Un CRM gratuito o base', value: 6 },
      { label: 'CRM strutturato con pipeline', value: 8 },
      { label: 'CRM integrato con automazioni AI', value: 10 },
    ],
  },
  {
    id: 3,
    title: 'Quanto tempo al giorno dedichi a compiti ripetitivi?',
    options: [
      { label: 'Più di 4 ore', value: 4 },
      { label: 'Tra 2 e 4 ore', value: 6 },
      { label: 'Tra 1 e 2 ore', value: 8 },
      { label: 'Meno di 1 ora', value: 10 },
    ],
  },
  {
    id: 4,
    title: 'Come gestisci preventivi e documenti commerciali?',
    options: [
      { label: 'Tutto manuale, caso per caso', value: 4 },
      { label: 'Modelli Word/PDF riutilizzati', value: 6 },
      { label: 'Software dedicato con template', value: 8 },
      { label: 'Generazione automatica guidata da AI', value: 10 },
    ],
  },
  {
    id: 5,
    title: 'Il tuo team condivide conoscenza e procedure in modo strutturato?',
    options: [
      { label: 'No, ognuno lavora a modo suo', value: 4 },
      { label: 'Abbiamo alcuni documenti sparsi', value: 6 },
      { label: 'Abbiamo una wiki/drive organizzato', value: 8 },
      { label: 'Knowledge base centrale interrogabile con AI', value: 10 },
    ],
  },
  {
    id: 6,
    title: 'Come analizzi i dati di vendita e le performance aziendali?',
    options: [
      { label: 'A occhio, senza report', value: 4 },
      { label: 'Excel manuale a fine mese', value: 6 },
      { label: 'Dashboard con report periodici', value: 8 },
      { label: 'Dashboard real-time con insight AI', value: 10 },
    ],
  },
  {
    id: 7,
    title: 'Come gestisci l\u2019assistenza clienti e le richieste ricorrenti?',
    options: [
      { label: 'Telefono ed email, senza tracciamento', value: 4 },
      { label: 'Email e ticket su foglio Excel', value: 6 },
      { label: 'Software di ticketing dedicato', value: 8 },
      { label: 'Chatbot/assistente AI + ticket system', value: 10 },
    ],
  },
  {
    id: 8,
    title: 'Quanto \u00e8 automatizzato il tuo processo di marketing?',
    options: [
      { label: 'Nessuna automazione', value: 4 },
      { label: 'Qualche newsletter manuale', value: 6 },
      { label: 'Funnel email automatizzati', value: 8 },
      { label: 'Marketing automation + contenuti AI', value: 10 },
    ],
  },
  {
    id: 9,
    title: 'I tuoi strumenti digitali (gestionale, CRM, email, ecc.) sono integrati tra loro?',
    options: [
      { label: 'Per niente, sono tutti separati', value: 4 },
      { label: 'Alcuni comunicano tramite export manuali', value: 6 },
      { label: 'Integrazioni parziali tramite connettori', value: 8 },
      { label: 'Ecosistema integrato end-to-end', value: 10 },
    ],
  },
  {
    id: 10,
    title: 'Quanto sei aggiornato su AI e automazione per la tua azienda?',
    options: [
      { label: 'Ne sento parlare ma non ho una strategia', value: 4 },
      { label: 'Ho fatto qualche test personale', value: 6 },
      { label: 'Stiamo implementando alcuni tool', value: 8 },
      { label: 'Abbiamo una roadmap AI chiara e attiva', value: 10 },
    ],
  },
];

export const MIN_SCORE = 40;
export const MAX_SCORE = 100;
