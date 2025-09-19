function getFirstCard(deck) {
  if (!Array.isArray(deck) || deck.length === 0) {
    return undefined;
  }
  const [first] = deck;
  return first;
}