// controllers/affirmationController.js
// Returns a random positive affirmation

// List of affirmations stored directly in backend
const affirmations = [
  "You are enough, just as you are.",
  "Every day is a fresh start. You've got this.",
  "Your feelings are valid and you deserve support.",
  "You are stronger than you think.",
  "It's okay to take things one step at a time.",
  "You deserve kindness — especially from yourself.",
  "Progress, not perfection. You're doing great.",
  "Your presence in this world matters.",
  "Difficult roads often lead to beautiful destinations.",
  "Healing is not linear, and that's completely okay.",
  "You have survived every difficult day so far.",
  "Be gentle with yourself — you're learning and growing.",
  "Small steps still move you forward.",
  "You are worthy of love and connection.",
  "Today, choose peace over worry.",
  "Breathe. You are exactly where you need to be.",
  "Your mental health matters. Prioritise it.",
  "You are not alone in this journey.",
  "Every small act of self-care counts.",
  "You have the courage to face today.",
  "This too shall pass. Hang in there.",
  "You are braver than you believe.",
  "The best thing you can do today is be kind to yourself.",
  "You are allowed to rest and recharge.",
  "Your story isn't over — keep going."
];

// ── GET RANDOM AFFIRMATION ────────────────────────────────────────────────────
// GET /api/affirmation
const getAffirmation = (req, res) => {
  // Pick a random index
  const randomIndex = Math.floor(Math.random() * affirmations.length);
  const affirmation = affirmations[randomIndex];

  res.json({ affirmation });
};

module.exports = { getAffirmation };
