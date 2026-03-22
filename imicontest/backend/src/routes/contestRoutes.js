import { Router } from "express";
import { pool } from "../db/pool.js";

const router = Router();

router.get("/", async (_req, res) => {
  const { rows } = await pool.query(
    `SELECT c.id,
            c.title,
            c.starts_at,
            c.ends_at,
            COUNT(cp.problem_id) AS problem_count
     FROM contests c
     LEFT JOIN contest_problems cp ON cp.contest_id = c.id
     GROUP BY c.id
     ORDER BY c.starts_at ASC`
  );

  res.json({ contests: rows });
});

export default router;
