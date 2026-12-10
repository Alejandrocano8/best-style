import {
  DEFAULT_LANDING_CONTENT,
  normalizeLandingContent,
  type LandingContent,
} from "@/domain/entities/landing-content";
import type { LandingRepository } from "@/domain/repositories/landing-repository";
import { pool } from "@/infrastructure/db/pg-pool";

type LandingRow = {
  content: unknown;
};

export class PostgresLandingRepository implements LandingRepository {
  async get(): Promise<LandingContent> {
    try {
      const result = await pool.query<LandingRow>(
        "SELECT content FROM landing_content WHERE id = 1",
      );

      if (!result.rows[0]) {
        return structuredClone(DEFAULT_LANDING_CONTENT);
      }

      return normalizeLandingContent(result.rows[0].content);
    } catch (error) {
      if ((error as { code?: string }).code === "42P01") {
        return structuredClone(DEFAULT_LANDING_CONTENT);
      }

      throw error;
    }
  }

  async save(content: LandingContent): Promise<void> {
    await pool.query(
      `INSERT INTO landing_content (id, content, updated_at)
       VALUES (1, $1::jsonb, NOW())
       ON CONFLICT (id) DO UPDATE
       SET content = EXCLUDED.content, updated_at = NOW()`,
      [JSON.stringify(content)],
    );
  }
}
