/** Openings that say nothing about a question's topic. */
const FILLER =
  /^(?:(?:hi|hey|hello|please|so|ok|okay)\b[,!]?\s*|(?:can|could|would|will) you\s+|(?:help me(?: to)?|tell me|explain|summari[sz]e|understand|describe)\s+|(?:what|who|how|why) (?:is|are|was|were|do|does|did|would|should)\s+|(?:about|the|a|an)\s+)/i;

/** A short tab name taken from a chat's first question. */
export function chatTitle(question: string): string {
  const original = question.trim().replace(/\s+/g, ' ');
  let topic = original;
  while (FILLER.test(topic)) topic = topic.replace(FILLER, '');
  topic = (topic || original).replace(/[?.!]+$/, '');
  const words = topic.split(' ');
  const short = words.slice(0, 5).join(' ') + (words.length > 5 ? '…' : '');
  return short.charAt(0).toUpperCase() + short.slice(1);
}
