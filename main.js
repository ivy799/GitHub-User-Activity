import { Command } from "commander";
import fs from "fs"

const program = new Command();

const fetchGithubActivity = async (username) => {
    try {
        const fetchGithubActivity = await fetch(`https://api.github.com/users/${username}/events`)
        const response = await fetchGithubActivity.json()
        console.log("Output:");
        response.forEach((event) => {
            const repoName = event.repo?.name || "unknown repo";

            switch (event.type) {
                case "PushEvent":
                    const commitCount = event.payload?.commits?.length || 0;
                    console.log(`- Pushed ${commitCount} commit${commitCount > 1 ? "s" : ""} to ${repoName}`);
                    break;
                case "IssuesEvent":
                    const action = event.payload?.action || "did something";
                    console.log(`- ${action.charAt(0).toUpperCase() + action.slice(1)} a new issue in ${repoName}`);
                    break;
                case "PullRequestEvent":
                    const prAction = event.payload?.action || "did something";
                    console.log(`- ${prAction.charAt(0).toUpperCase() + prAction.slice(1)} a pull request in ${repoName}`);
                    break;
                case "WatchEvent":
                    console.log(`- Starred ${repoName}`);
                    break;
                default:
                    console.log(`- ${event.type} in ${repoName}`);
            }
        });
    } catch (error) {
        console.log(error)
    }
}

program
    .command("github-activity")
    .argument("<username>", "your username")
    .action((username) => {
        fetchGithubActivity(username)
    });

program.parse();