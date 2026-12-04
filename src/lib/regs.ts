export type J = { id: string; name: string; law: string };
export const JURIS: J[] = [
  { id: "eu", name: "European Union", law: "GDPR" },
  { id: "us-ca", name: "California", law: "CCPA/CPRA" },
  { id: "cn", name: "China", law: "PIPL" },
  { id: "in", name: "India", law: "DPDP Act 2023" },
  { id: "br", name: "Brazil", law: "LGPD" },
];
export type Rule = { text: string; strictness: number };
export type Topic = { id: string; name: string; rules: Record<string, Rule> };
export const TOPICS: Topic[] = [
  { id: "breach", name: "Breach notification", rules: {
    eu: { text: "Notify authority within 72 hours.", strictness: 4 },
    "us-ca": { text: "Notify residents in the most expedient time possible.", strictness: 2 },
    cn: { text: "Notify immediately; remedial measures required.", strictness: 5 },
    in: { text: "Notify Board and each affected person; 72h per draft rules.", strictness: 4 },
    br: { text: "Notify ANPD within 3 working days.", strictness: 3 } } },
  { id: "transfer", name: "Cross-border transfer", rules: {
    eu: { text: "Adequacy decision, SCCs or BCRs required.", strictness: 4 },
    "us-ca": { text: "No transfer restriction; contractual terms for service providers.", strictness: 1 },
    cn: { text: "Security assessment, certification or standard contract; localization for CIIOs.", strictness: 5 },
    in: { text: "Permitted except to countries blacklisted by government.", strictness: 2 },
    br: { text: "Adequacy, standard clauses or specific consent.", strictness: 4 } } },
  { id: "consent", name: "Legal basis / consent", rules: {
    eu: { text: "Six lawful bases; consent must be explicit for sensitive data.", strictness: 4 },
    "us-ca": { text: "Opt-out model; opt-in only for minors under 16.", strictness: 2 },
    cn: { text: "Consent default; separate consent for sensitive data & transfers.", strictness: 5 },
    in: { text: "Consent or legitimate uses; notice in clear language.", strictness: 4 },
    br: { text: "Ten legal bases, including consent and legitimate interest.", strictness: 3 } } },
  { id: "dpo", name: "Data protection officer", rules: {
    eu: { text: "Mandatory for large-scale monitoring or sensitive processing.", strictness: 3 },
    "us-ca": { text: "No DPO requirement.", strictness: 1 },
    cn: { text: "Required above volume thresholds; local representative for foreign processors.", strictness: 4 },
    in: { text: "Required for Significant Data Fiduciaries, India-based.", strictness: 3 },
    br: { text: "Controller must appoint an encarregado.", strictness: 4 } } },
];
export function analyze(topic: Topic, ids: string[]) {
  const rs = ids.map((id) => ({ j: JURIS.find((x) => x.id === id)!, r: topic.rules[id]! }));
  const max = Math.max(...rs.map((x) => x.r.strictness));
  const min = Math.min(...rs.map((x) => x.r.strictness));
  const level = ids.length < 2 ? "none" : max - min >= 3 ? "high" : max - min >= 1 ? "medium" : "none";
  const winner = rs.find((x) => x.r.strictness === max);
  return { rs, level, winner };
}
