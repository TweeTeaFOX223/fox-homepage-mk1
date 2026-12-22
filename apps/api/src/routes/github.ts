import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import * as z from "zod";
import { GitHubService } from "../services/github-service";

type Bindings = {
  GITHUB_TOKEN?: string;
};

// GitHubリポジトリ一覧取得
const github = new Hono<{ Bindings: Bindings }>().get(
  "/repositories/:username",
  zValidator(
    "param",
    z.object({
      // "../user" のようなパス操作で別のAPIを呼ばせない
      username: z.string().min(1).max(39).regex(/^[A-Za-z0-9_-]+$/),
    })
  ),
  zValidator(
    "query",
    z.object({
      per_page: z.coerce.number().min(1).max(100).optional().default(100),
    })
  ),
  async (c) => {
    const { username } = c.req.valid("param");
    const { per_page } = c.req.valid("query");

    try {
      const service = new GitHubService(c.env);
      const repositories = await service.getUserRepositories(username, per_page);

      return c.json({ repositories });
    } catch (error) {
      console.error("GitHub route error:", error);
      return c.json({ error: "Failed to fetch GitHub repositories" }, 500);
    }
  }
);

export default github;
