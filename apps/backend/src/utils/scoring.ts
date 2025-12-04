export function scoreProposal(proposal: any) {
  // Example scoring heuristic:
  // - price: lower price increases score
  // - completeness: presence of content
  // - random baseline
  let score = 0
  if (proposal.price) {
    // normalize price - this is naive, adapt to your scale
    score += Math.max(0, 50 - (proposal.price / 1000))
  }
  if (proposal.content && proposal.content.length > 200) score += 30
  if (proposal.createdAt) score += 10
  return Math.round(score)
}
