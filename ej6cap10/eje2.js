function getSecondCard(deck) {
  if (!Array.isArray(deck) || deck.length < 2) {
    return undefined;
  }
  const [first, second] = deck;
  return second;
}