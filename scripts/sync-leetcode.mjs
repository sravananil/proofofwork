import { writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const USERNAME = process.env.LEETCODE_USERNAME || "CAnilkumar";
const OUTPUT_PATH = resolve(dirname(fileURLToPath(import.meta.url)), "../assets/leetcode.json");

const QUERY = `
  query userProfile($username: String!) {
    allQuestionsCount { difficulty count }
    matchedUser(username: $username) {
      username
      profile { ranking }
      submitStatsGlobal {
        acSubmissionNum { difficulty count }
      }
      userCalendar {
        streak
        totalActiveDays
        submissionCalendar
      }
    }
    recentAcSubmissionList(username: $username, limit: 6) {
      title
      titleSlug
      timestamp
    }
    userContestRanking(username: $username) {
      attendedContestsCount
      rating
      globalRanking
      topPercentage
    }
  }
`;

async function syncLeetCode() {
  const response = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "Mozilla/5.0",
      Referer: `https://leetcode.com/u/${USERNAME}/`,
    },
    body: JSON.stringify({ query: QUERY, variables: { username: USERNAME } }),
  });

  if (!response.ok) {
    throw new Error(`LeetCode GraphQL returned HTTP ${response.status}`);
  }

  const payload = await response.json();
  const data = payload?.data;
  if (!data?.matchedUser) {
    throw new Error(`User "${USERNAME}" not found in LeetCode response`);
  }

  const countByDiff = (list, diff) => list?.find((item) => item.difficulty === diff)?.count ?? 0;
  const totals = data.allQuestionsCount;
  const solved = data.matchedUser.submitStatsGlobal?.acSubmissionNum;
  const calendar = data.matchedUser.userCalendar || {};
  const contest = data.userContestRanking;

  let parsedCalendar = {};
  if (typeof calendar.submissionCalendar === "string") {
    try {
      parsedCalendar = JSON.parse(calendar.submissionCalendar);
    } catch {
      parsedCalendar = {};
    }
  }

  const result = {
    username: data.matchedUser.username,
    profileUrl: `https://leetcode.com/u/${data.matchedUser.username}/`,
    updatedAt: new Date().toISOString(),
    totalSolved: countByDiff(solved, "All"),
    totalQuestions: countByDiff(totals, "All"),
    easySolved: countByDiff(solved, "Easy"),
    easyTotal: countByDiff(totals, "Easy"),
    mediumSolved: countByDiff(solved, "Medium"),
    mediumTotal: countByDiff(totals, "Medium"),
    hardSolved: countByDiff(solved, "Hard"),
    hardTotal: countByDiff(totals, "Hard"),
    ranking: data.matchedUser.profile?.ranking ?? 0,
    streak: calendar.streak ?? 0,
    totalActiveDays: calendar.totalActiveDays ?? 0,
    contest: contest
      ? {
          attended: contest.attendedContestsCount ?? 0,
          rating: Math.round(contest.rating ?? 0),
          globalRanking: contest.globalRanking ?? 0,
          topPercentage: contest.topPercentage ?? 0,
        }
      : null,
    submissionCalendar: parsedCalendar,
    recentSubmissions: (data.recentAcSubmissionList || []).map((item) => ({
      title: item.title,
      titleSlug: item.titleSlug,
      timestamp: String(item.timestamp),
    })),
  };

  writeFileSync(OUTPUT_PATH, `${JSON.stringify(result, null, 2)}\n`, "utf8");
  console.log(`Synced LeetCode stats for ${result.username}: ${result.totalSolved} solved.`);
}

syncLeetCode().catch((err) => {
  console.error("Failed to sync LeetCode stats:", err);
  process.exit(1);
});
