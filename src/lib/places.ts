// Turns what someone typed for "town or area" into a Nigerian state, in their own browser.
// Only the state is ever sent to analytics. The words they typed are not.
const states: Record<string, string[]> = {
  Abia: ["umuahia", "aba", "ohafia", "arochukwu"],
  Adamawa: ["yola", "mubi", "numan"],
  "Akwa Ibom": ["uyo", "eket", "ikot ekpene", "oron"],
  Anambra: ["awka", "onitsha", "nnewi", "ekwulobia", "ihiala"],
  Bauchi: ["azare", "misau"],
  Bayelsa: ["yenagoa", "brass", "ogbia"],
  Benue: ["makurdi", "gboko", "otukpo", "katsina ala"],
  Borno: ["maiduguri", "biu"],
  "Cross River": ["calabar", "ikom", "ogoja", "obudu"],
  Delta: ["asaba", "warri", "sapele", "ughelli", "agbor", "effurun"],
  Ebonyi: ["abakaliki", "afikpo"],
  Edo: ["benin", "benin city", "auchi", "ekpoma", "uromi"],
  Ekiti: ["ado ekiti", "ikere ekiti", "ikole"],
  Enugu: ["nsukka", "oji river", "udi"],
  FCT: ["abuja", "gwagwalada", "kubwa", "wuse", "garki", "maitama", "asokoro", "gwarinpa", "lugbe", "nyanya", "jabi", "utako", "apo", "lokogoma", "bwari", "kuje"],
  Gombe: ["kaltungo"],
  Imo: ["owerri", "orlu", "okigwe", "oguta"],
  Jigawa: ["dutse", "hadejia", "gumel"],
  Kaduna: ["zaria", "kafanchan"],
  Kano: ["wudil", "gaya"],
  Katsina: ["daura", "funtua", "malumfashi"],
  Kebbi: ["birnin kebbi", "argungu", "yauri"],
  Kogi: ["lokoja", "okene", "kabba", "idah", "anyigba"],
  Kwara: ["ilorin", "offa", "omu aran"],
  Lagos: ["ikeja", "lekki", "ajah", "surulere", "yaba", "ikorodu", "badagry", "epe", "victoria island", "ikoyi", "festac", "ojo", "agege", "mushin", "oshodi", "isolo", "ikotun", "egbeda", "ipaja", "alimosho", "maryland", "gbagada", "magodo", "ojodu", "ogba", "ketu", "apapa", "amuwo odofin", "iyana ipaja", "ogudu", "somolu", "shomolu", "bariga", "ebute metta", "sangotedo", "ibeju lekki", "okota", "ejigbo", "satellite town"],
  Nasarawa: ["lafia", "keffi", "mararaba", "akwanga", "karu"],
  Niger: ["minna", "suleja", "bida", "kontagora"],
  Ogun: ["abeokuta", "ijebu ode", "sagamu", "shagamu", "ota", "sango ota", "mowe", "ibafo", "ifo", "ilaro", "arepo", "magboro"],
  Ondo: ["akure", "owo", "ikare", "ore"],
  Osun: ["osogbo", "oshogbo", "ile ife", "ife", "ilesa", "ilesha", "ede", "iwo"],
  Oyo: ["ibadan", "ogbomoso", "ogbomosho", "iseyin", "saki"],
  Plateau: ["jos", "bukuru", "pankshin"],
  Rivers: ["port harcourt", "portharcourt", "ph city", "phc", "obio akpor", "bonny", "eleme", "oyigbo"],
  Sokoto: ["wurno", "tambuwal"],
  Taraba: ["jalingo", "wukari", "takum"],
  Yobe: ["damaturu", "potiskum", "gashua", "nguru"],
  Zamfara: ["gusau", "kaura namoda"],
};

export function stateFrom(typed: string) {
  const text = ` ${typed.toLowerCase().replace(/[^a-z]+/g, " ").trim()} `;
  if (text.trim() === "") return "not given";
  const has = (place: string) => text.includes(` ${place} `);
  // A state named outright wins over a town. People write the state last, so "Ogun Road, Lagos" is Lagos.
  const named = Object.keys(states)
    .filter((s) => has(s.toLowerCase()))
    .sort((a, b) => text.lastIndexOf(` ${b.toLowerCase()} `) - text.lastIndexOf(` ${a.toLowerCase()} `));
  if (named.length) return named[0];
  return Object.keys(states).find((s) => states[s].some(has)) ?? "not recognised";
}
