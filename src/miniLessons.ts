export interface MiniLesson {
  title: string;
  explanation: string;
  exampleTitle: string;
  example: string;
  question: string;
  answer: string;
}

export const cryptoMiniLesson: MiniLesson = {
  title: "What does a crypto wallet hold?",
  explanation:
    "A blockchain is a shared record of transactions. A wallet you control holds the keys that let you move your crypto. It uses the record to show your balance.",
  exampleTitle: "Getting crypto from a friend",
  example:
    "Share your receiving address. Check that your friend is sending the right coin on the same network shown in your wallet.",
  question: "Someone asks for your recovery phrase to send you crypto. What should you share?",
  answer:
    "A sender only needs your receiving address on the right network. Keep your recovery phrase private. Anyone with it can take control of your wallet.",
};

export const chartMiniLesson: MiniLesson = {
  title: "Where has the price stopped falling before?",
  explanation:
    "Look for a range where the price has stopped falling and gone back up before. Traders call this a support zone. It gives you a range to watch next time.",
  exampleTitle: "A support zone from $98 to $100",
  example:
    "Imagine the price falls to $98 and bounces back. Later it falls to $100 and bounces again. Mark $98 to $100 as the range to watch.",
  question: "If the price falls to $99 next time, is it inside or below the zone?",
  answer:
    "Inside. $99 is between $98 and $100. The price could bounce again or keep falling.",
};

export const futuresMiniLesson: MiniLesson = {
  title: "What does 5× leverage mean?",
  explanation:
    "Leverage lets you open a bigger trade with less money up front. The money you put up is called margin. Gains and losses depend on the full size of the trade.",
  exampleTitle: "$100 up front for a $500 trade",
  example:
    "You put up $100 and use 5× leverage, so your trade is worth $500. If you’re trading for a rise and the price drops by 2%, you lose $10 before trading costs. That’s 10% of what you put up.",
  question: "How much would a 1% drop cost on the same $500 trade?",
  answer:
    "You’d lose $5 before trading costs. Work it out from the full $500 trade size.",
};

export const optionsMiniLesson: MiniLesson = {
  title: "Can the price go up and you still lose money?",
  explanation:
    "A call option gives you the right to buy at a set price. You pay a fee up front for that right. Traders call the fee the premium.",
  exampleTitle: "Paying $3 for the right to buy at $100",
  example:
    "You pay $3 per unit. When the option ends, the asset is worth $102. Your right to buy at $100 is worth $2 per unit. You paid $3 for that $2 of value, so you lose $1 per unit before trading fees.",
  question: "What if the asset is worth $103 when the option ends?",
  answer:
    "You break even before trading fees. The option is worth $3 per unit, which covers the $3 you paid.",
};
