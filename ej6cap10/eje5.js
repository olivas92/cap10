function pickNamedPile(piles) {
  if (typeof piles !== 'object' || piles === null || !('chosen' in piles)) {
    return undefined;
  }
  const newDeck = piles;
  return newDeck.chosen;
}