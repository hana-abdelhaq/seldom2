export const DEMO = true; // true = order ready in ~40s. false = real prep times (minutes)

export type Item = { id: string; n: string; p: number; e: string; d?: boolean };

export const MENU: Item[] = [
  { id: "latte", n: "Seldom Latte", p: 80, e: "☕", d: true },
  { id: "iced", n: "Iced Caramel", p: 90, e: "🥤", d: true },
  { id: "brownie", n: "Brownies", p: 60, e: "🍫" },
  { id: "cookie", n: "Warm Cookie", p: 45, e: "🍪" },
  { id: "cinn", n: "Cinnabon", p: 70, e: "🥐" },
  { id: "cake", n: "Cookies Cake", p: 65, e: "🍰" },
  { id: "tart", n: "Cookies Tart", p: 75, e: "🥧" },
  { id: "cone", n: "Cone", p: 85, e: "🍦" },
];

export const BRANCHES = [1, 2, 3, 4].map((i) => ({ n: `Branch ${i}`, a: "Add address here" }));

export const PAY = [
  ["cod", "Cash on delivery"],
  ["visa", "Visa / Mastercard"],
  ["insta", "InstaPay"],
  ["wal", "Mobile wallet (Vodafone Cash, etc.)"],
  ["cash", "Pay at the cashier"],
] as const;

export const MODES = [
  ["cafe", "I am at the cafe"],
  ["pick", "I will pick it up"],
  ["del", "Deliver to me"],
] as const;

export const READY_MSG: Record<string, string> = {
  cafe: "we are bringing it to your table",
  pick: "collect it at the counter",
  del: "your rider is on the way",
};

export const item = (id: string) => MENU.find((m) => m.id === id)!;
export const egp = (n: number) => "EGP " + n;
