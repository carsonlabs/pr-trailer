// Genre definitions — each genre transforms a PR title differently
export interface Genre {
  name: string;
  emoji: string;
  openings: string[];
  middles: string[];
  closings: string[];
  taglines: string[];
  ratings: string[];
}

const ACTION: Genre = {
  name: "ACTION",
  emoji: "💥",
  openings: [
    "In a codebase on the edge of chaos...",
    "When production was on the brink of collapse...",
    "In a world where every deploy could be the last...",
    "From the ashes of a failed sprint...",
    "When the CI pipeline went dark...",
  ],
  middles: [
    "One developer had the courage to push directly to main.",
    "A lone engineer rose from the rubble of tech debt.",
    "Only one pull request stood between order and total annihilation.",
    "The merge conflict to end all merge conflicts had begun.",
    "There was no time for code review. There was only time for action.",
  ],
  closings: [
    "This summer... the diff hits different.",
    "No tests. No staging. No mercy.",
    "Approve... or face the consequences.",
    "The build will break. The team will scatter. But the code... will ship.",
    "Coming soon to a production server near you.",
  ],
  taglines: [
    "ONE COMMIT. ONE CHANCE. ZERO ROLLBACKS.",
    "THE MERGE THAT CHANGED EVERYTHING.",
    "THEY SAID IT COULDN'T BE DEPLOYED. THEY WERE WRONG.",
    "PUSH. PRAY. REPEAT.",
  ],
  ratings: [
    "RATED D for DEPLOYED WITHOUT TESTING",
    "RATED M for MERGE CONFLICT",
    "RATED PR-13 — PARENTAL REVIEW REQUIRED FOR 13+ FILES CHANGED",
  ],
};

const HORROR: Genre = {
  name: "HORROR",
  emoji: "🩸",
  openings: [
    "It started as a simple refactor...",
    "The git blame revealed something... no one was prepared for.",
    "They thought the legacy code was dead. They were wrong.",
    "Late one Friday afternoon, a developer opened a file that hadn't been touched since 2019...",
    "The dependency was deprecated. But it was still... running.",
  ],
  middles: [
    "What they found in the codebase would haunt them forever.",
    "The console errors wouldn't stop. No matter how many times they cleared them.",
    "Every time they fixed one bug, two more appeared in its place.",
    "The PR had been open for 847 days. Nobody remembered who created it.",
    "\"Who wrote this?\" they whispered. git blame returned: *themselves*.",
  ],
  closings: [
    "This October... the code reviews itself.",
    "You can close the PR. But you can't close what it opened.",
    "Some code should never be merged. Some code... merges itself.",
    "The revert is coming from INSIDE THE REPO.",
    "Now streaming on localhost:3000... if you dare.",
  ],
  taglines: [
    "YOU CAN'T `GIT RESET` WHAT YOU'VE SEEN.",
    "THE PR THAT REFUSED TO CLOSE.",
    "SOME BRANCHES SHOULD STAY DEAD.",
    "404: YOUR SANITY NOT FOUND.",
  ],
  ratings: [
    "RATED R for REFACTOR GONE WRONG",
    "RATED X for EXTREME SPAGHETTI CODE",
    "NOT SUITABLE FOR JUNIOR DEVELOPERS",
  ],
};

const ROMANCE: Genre = {
  name: "ROMANCE",
  emoji: "💕",
  openings: [
    "Two developers. One repo. A love story written in TypeScript.",
    "They met over a merge conflict... and nothing was ever the same.",
    "In a world of monorepos and microservices, love found a way.",
    "She wrote the frontend. He wrote the backend. Neither wrote tests.",
    "It began with a comment on a pull request...",
  ],
  middles: [
    "Their code styles were incompatible. But their hearts compiled perfectly.",
    "\"Your variable names,\" she whispered, \"are so... descriptive.\"",
    "He added her to CODEOWNERS. She added him to her .gitignore. But fate had other plans.",
    "They pair-programmed through the night, finishing each other's functions.",
    "\"I've never seen anyone handle edge cases like you,\" he said, blushing.",
  ],
  closings: [
    "This Valentine's Day... love gets pushed to production.",
    "Two hearts. One branch. Zero merge conflicts.",
    "A pull request for the heart. No review required.",
    "Sometimes the best code... is written together.",
    "Coming soon to a standup near you.",
  ],
  taglines: [
    "THEY FOUND LOVE IN A HOPELESS CODEBASE.",
    "A ROMANCE THAT PASSED ALL CHECKS.",
    "SHE COMPLETED HIM. HE COMPLETED HER TICKET.",
    "LOVE AT FIRST COMMIT.",
  ],
  ratings: [
    "RATED S for SHIP IT (THE RELATIONSHIP)",
    "RATED PG for PAIR PROGRAMMING GUARANTEED",
    "APPROVED FOR ALL AUDIENCES WHO BELIEVE IN LOVE AND CLEAN CODE",
  ],
};

const DOCUMENTARY: Genre = {
  name: "DOCUMENTARY",
  emoji: "🎬",
  openings: [
    "In 2024, a small team made a decision that would change everything.",
    "This is the untold story of a codebase... and the developers who survived it.",
    "What really happened during that two-week sprint?",
    "For years, the truth was hidden in commit messages no one read.",
    "An award-winning investigation into the PR that broke production for 47 minutes.",
  ],
  middles: [
    "\"We had no idea what we were deploying.\" — Senior Developer, speaking anonymously.",
    "The Jira board told one story. The git log told another.",
    "Interviews with seventeen engineers revealed a pattern no one wanted to acknowledge.",
    "\"The tests were passing,\" they said. But the tests... were lying.",
    "Internal Slack messages, obtained exclusively, paint a very different picture.",
  ],
  closings: [
    "The truth. The code. The cover-up. Streaming now.",
    "A film about the pull request that divided a team.",
    "Some stories need to be told. Some code needs to be shown.",
    "Executive produced by the developer who was on-call that night.",
    "Winner of Best Documentation at the Sundance Developer Conference.",
  ],
  taglines: [
    "THE PR THE COMPANY DIDN'T WANT YOU TO SEE.",
    "BASED ON ACTUAL COMMIT MESSAGES.",
    "A TRUE STORY. AN UNTESTED DEPLOYMENT.",
    "EVERY LINE OF CODE HAS A STORY. THIS ONE HAS A BODY COUNT.",
  ],
  ratings: [
    "RATED T for TOO REAL",
    "RATED NDA — VIEWER DISCRETION ADVISED",
    "CERTIFIED FRESH ON ROTTEN DEPLOYS — 97%",
  ],
};

const THRILLER: Genre = {
  name: "THRILLER",
  emoji: "🔍",
  openings: [
    "The deploy went live at 4:47 PM on a Friday...",
    "Everything was fine. Until someone checked the logs.",
    "The PR looked clean. 3 approvals. All checks passing. But something was off.",
    "A routine dependency update. That's all it was supposed to be.",
    "The monitoring dashboard flatlined. Then the Slack messages started.",
  ],
  middles: [
    "Someone had been committing to the repo. From an account that was deleted six months ago.",
    "The environment variable was changed. But no one on the team had access.",
    "One line of code. Buried in a 2,000-line PR. Waiting to be deployed.",
    "\"Check the audit log,\" she said. But the audit log had been... modified.",
    "The rollback failed. The backup was corrupted. The only way out... was forward.",
  ],
  closings: [
    "Trust no commit. Verify everything.",
    "The code is in production. The truth... is in the diff.",
    "Who do you trust when the CI pipeline lies?",
    "This fall... every review could be your last.",
    "The merge is coming. And no one can stop it.",
  ],
  taglines: [
    "THE CODE DOESN'T LIE. BUT THE DEVELOPER MIGHT.",
    "3 APPROVALS. 0 SURVIVORS.",
    "TRUST THE PROCESS. FEAR THE DEPLOY.",
    "SOMEONE ON THIS TEAM... IS PUSHING TO MAIN.",
  ],
  ratings: [
    "RATED S for SUSPICIOUSLY CLEAN DIFF",
    "RATED F for FRIDAY DEPLOY",
    "VIEWER DISCRETION ADVISED: CONTAINS SCENES OF UNREVIEWED CODE",
  ],
};

export const GENRES: Genre[] = [ACTION, HORROR, ROMANCE, DOCUMENTARY, THRILLER];

export function getGenre(name?: string): Genre {
  if (name) {
    const found = GENRES.find(
      (g) => g.name.toLowerCase() === name.toLowerCase()
    );
    if (found) return found;
  }
  return GENRES[Math.floor(Math.random() * GENRES.length)];
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function dramatize(title: string): string {
  // Make the PR title sound more dramatic
  const replacements: [RegExp, string][] = [
    [/^fix[:\s]+/i, "THE CRITICAL RESTORATION OF "],
    [/^feat[:\s]+/i, "THE UNPRECEDENTED ADDITION OF "],
    [/^refactor[:\s]+/i, "THE GREAT RESTRUCTURING: "],
    [/^chore[:\s]+/i, "THE THANKLESS MISSION: "],
    [/^docs[:\s]+/i, "THE SACRED TEXTS: "],
    [/^test[:\s]+/i, "THE TRIAL BY FIRE: "],
    [/^ci[:\s]+/i, "OPERATION PIPELINE: "],
    [/^style[:\s]+/i, "THE AESTHETIC REVOLUTION: "],
    [/^perf[:\s]+/i, "THE NEED FOR SPEED: "],
    [/^revert[:\s]+/i, "THE GREAT UNDOING: "],
    [/^hotfix[:\s]+/i, "EMERGENCY PROTOCOL: "],
    [/^bump[:\s]+/i, "THE ELEVATION: "],
    [/^add[:\s]+/i, "THE ARRIVAL OF "],
    [/^remove[:\s]+/i, "THE PURGE: "],
    [/^update[:\s]+/i, "THE EVOLUTION OF "],
    [/^migrate[:\s]+/i, "THE GREAT MIGRATION: "],
    [/^delete[:\s]+/i, "THE EXTINCTION EVENT: "],
    [/^rename[:\s]+/i, "THE IDENTITY CRISIS: "],
    [/^merge[:\s]+/i, "THE CONVERGENCE: "],
    [/^init[:\s]+/i, "GENESIS: "],
    [/^wip[:\s]+/i, "THE UNFINISHED SYMPHONY: "],
  ];

  let result = title;
  for (const [pattern, replacement] of replacements) {
    if (pattern.test(result)) {
      result = result.replace(pattern, replacement);
      return result.toUpperCase();
    }
  }

  return result.toUpperCase();
}

export function generateTrailer(prTitle: string, genre?: Genre): string {
  const g = genre || getGenre();
  const dramaticTitle = dramatize(prTitle);

  const lines = [
    "",
    `  ${g.emoji}  [ ${g.name} ]`,
    "",
    `  ${pick(g.openings)}`,
    "",
    `  ${pick(g.middles)}`,
    "",
    `  ┌${"─".repeat(dramaticTitle.length + 4)}┐`,
    `  │  ${dramaticTitle}  │`,
    `  └${"─".repeat(dramaticTitle.length + 4)}┘`,
    "",
    `  ${pick(g.closings)}`,
    "",
    `  ★ "${pick(g.taglines)}" ★`,
    "",
    `  ${pick(g.ratings)}`,
    "",
  ];

  return lines.join("\n");
}

export function generateFromGitLog(
  log: string,
  genre?: Genre
): { title: string; trailer: string }[] {
  const lines = log
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  return lines.map((title) => ({
    title,
    trailer: generateTrailer(title, genre),
  }));
}
