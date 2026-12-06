/* Content registry: data files call AIF.addQuestions / addCards / addSections. */
(function (root) {
  const AIF = root.AIF || { questions: [], cards: [], sections: [] };
  AIF.addQuestions = arr => { AIF.questions.push(...arr); };
  AIF.addCards = arr => { AIF.cards.push(...arr); };
  AIF.addSections = arr => { AIF.sections.push(...arr); };
  root.AIF = AIF;
})(typeof window !== 'undefined' ? window : globalThis);
