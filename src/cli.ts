import { program } from "commander";
import chalk from "chalk";
import ora from "ora";
import { execSync } from "child_process";
import { generateTrailer, generateFromGitLog, getGenre, GENRES } from "./trailers.js";

const BANNER = `
  ╔═══════════════════════════════════════════════╗
  ║                                               ║
  ║   🎬  P R — T R A I L E R  🎬                ║
  ║                                               ║
  ║   Turn your PR titles into epic               ║
  ║   movie trailer voiceovers.                   ║
  ║                                               ║
  ║   Because every merge deserves                ║
  ║   a cinematic moment.                         ║
  ║                                               ║
  ╚═══════════════════════════════════════════════╝
`;

program
  .name("pr-trailer")
  .version("1.0.0")
  .description(
    "Turn your boring PR titles into EPIC movie trailer voiceovers 🎬"
  )
  .addHelpText(
    "after",
    `
  Genres: ${GENRES.map((g) => `${g.emoji} ${g.name.toLowerCase()}`).join(", ")}

  Examples:
    $ pr-trailer "fix: resolve auth token expiry"
    $ pr-trailer --genre horror "refactor: database layer"
    $ pr-trailer --git                     # trailerize your last 5 PRs/commits
    $ pr-trailer --git --count 10          # last 10
    $ pr-trailer --git --genre romance     # love story edition

  Pro tip: pipe git log into it!
    $ git log --oneline -5 | pr-trailer --stdin
  `
  );

program
  .argument("[title]", "A PR title or commit message to trailerize")
  .option(
    "-g, --genre <genre>",
    "Choose a genre: action, horror, romance, documentary, thriller"
  )
  .option("--git", "Read recent commit messages from the current git repo")
  .option(
    "-n, --count <number>",
    "Number of commits to read with --git",
    "5"
  )
  .option("--stdin", "Read PR titles from stdin (one per line)")
  .option("--all", "Generate ALL genres for a single PR title")
  .action(async (title: string | undefined, opts: Record<string, string | boolean | undefined>) => {
    console.log(chalk.red.bold(BANNER));

    const genre = opts.genre ? getGenre(opts.genre as string) : undefined;

    // Mode: --stdin (piped input)
    if (opts.stdin) {
      const input = await readStdin();
      if (!input.trim()) {
        console.log(chalk.yellow("  No input received on stdin. Pipe some PR titles in!"));
        process.exit(1);
      }
      const results = generateFromGitLog(input, genre);
      for (const r of results) {
        printTrailer(r.title, r.trailer);
      }
      return;
    }

    // Mode: --git (read from repo)
    if (opts.git) {
      const spinner = ora({
        text: chalk.dim("  Reading your commit history..."),
        spinner: "dots",
      }).start();

      let log: string;
      try {
        const count = parseInt(opts.count as string) || 5;
        log = execSync(`git log --oneline -${count} --format=%s`, {
          encoding: "utf-8",
          timeout: 5000,
        });
      } catch {
        spinner.fail(chalk.red("  Not a git repository, or git is not installed."));
        process.exit(1);
      }

      spinner.succeed(chalk.green("  Commit history acquired. Generating trailers...\n"));

      await sleep(500);

      const results = generateFromGitLog(log, genre);
      for (const r of results) {
        printTrailer(r.title, r.trailer);
        await sleep(300);
      }
      return;
    }

    // Mode: --all (every genre for one title)
    if (opts.all && title) {
      console.log(
        chalk.dim(`  Generating ALL genres for: "${title}"\n`)
      );
      for (const g of GENRES) {
        const trailer = generateTrailer(title, g);
        printTrailer(title, trailer);
        await sleep(300);
      }
      return;
    }

    // Mode: single title
    if (title) {
      const spinner = ora({
        text: chalk.dim("  The studio is reviewing your PR..."),
        spinner: "dots",
      }).start();
      await sleep(1000);
      spinner.succeed(chalk.green("  GREENLIT. Generating trailer...\n"));
      await sleep(300);

      const trailer = generateTrailer(title, genre);
      printTrailer(title, trailer);
      return;
    }

    // No input — show help
    console.log(
      chalk.yellow(
        '  Pass a PR title, use --git to read your repo, or pipe with --stdin.\n'
      )
    );
    console.log(
      chalk.dim('  Example: pr-trailer "fix: resolve auth token expiry"\n')
    );
    program.help();
  });

function printTrailer(originalTitle: string, trailer: string) {
  console.log(chalk.dim(`  ─── Original: "${originalTitle}" ───`));
  // Colorize the trailer
  const lines = trailer.split("\n");
  for (const line of lines) {
    if (line.includes("[ ")) {
      console.log(chalk.bold.magenta(line));
    } else if (line.includes("┌") || line.includes("└") || line.includes("│")) {
      console.log(chalk.bold.white(line));
    } else if (line.includes("★")) {
      console.log(chalk.bold.yellow(line));
    } else if (line.includes("RATED")) {
      console.log(chalk.dim.red(line));
    } else {
      console.log(chalk.white(line));
    }
  }
  console.log("");
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readStdin(): Promise<string> {
  return new Promise((resolve) => {
    let data = "";
    process.stdin.setEncoding("utf-8");
    process.stdin.on("data", (chunk) => (data += chunk));
    process.stdin.on("end", () => resolve(data));
    // If stdin is a TTY (no pipe), resolve immediately
    if (process.stdin.isTTY) {
      resolve("");
    }
  });
}

program.parse();
