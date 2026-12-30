import { blocksClient } from "./client";

/** A record as Blocks returns it: its id is `ItemId`. */
export type BlocksRecord = { ItemId: string; CreatedBy?: string; CreatedDate?: string };

export type RecordQuery = {
  /** `{ status: "waiting" }`, or with an operator: `{ day: { $gte: "2026-12-26T00:00:00.000Z" } }`. */
  filter?: Record<string, unknown>;
  sort?: Record<string, 1 | -1>;
  pageNo?: number;
  pageSize?: number;
};

const MOST_PER_PAGE = 100;

/**
 * The records of one type: `const slots = records<Slot>("Slot", ["name", "bikesFit", "isOpen"]);`
 *
 * Blocks returns the fields named here and `ItemId`, no others. Every call throws, with the reason, when Blocks refuses it.
 */
export function records<T extends object>(type: string, fields: (keyof T & string)[], client = blocksClient) {
  const collection = client.data.collection<Record<string, unknown>>(type, { fields: [...fields, "CreatedBy", "CreatedDate"] });

  async function list(query: RecordQuery = {}): Promise<{ items: (T & BlocksRecord)[]; total: number; more: boolean }> {
    const page = answerOf(await collection.list(query), `get${type}s`);
    return { items: (page.items ?? []) as (T & BlocksRecord)[], total: Number(page.totalCount ?? 0), more: page.hasNextPage === true };
  }

  return {
    list,

    /** Every record that matches, page after page: for a count, a board or a picker. */
    async all(query: Pick<RecordQuery, "filter" | "sort"> = {}): Promise<(T & BlocksRecord)[]> {
      const found: (T & BlocksRecord)[] = [];
      for (let pageNo = 1; ; pageNo++) {
        const page = await list({ ...query, pageNo, pageSize: MOST_PER_PAGE });
        found.push(...page.items);
        if (!page.more) return found;
      }
    },

    async get(id: string): Promise<(T & BlocksRecord) | undefined> {
      const page = answerOf(await collection.get(id), `get${type}s`);
      return (page.items as (T & BlocksRecord)[] | undefined)?.[0];
    },

    /** Returns the new record's id. */
    async create(values: Partial<T>): Promise<string> {
      return String(answerOf(await collection.create(values as Record<string, unknown>), `insert${type}`).itemId ?? "");
    },

    async update(id: string, values: Partial<T>): Promise<void> {
      answerOf(await collection.update(id, values as Record<string, unknown>), `update${type}`);
    },

    async remove(id: string): Promise<void> {
      answerOf(await collection.delete(id), `delete${type}`);
    },
  };
}

/** What Blocks answered to one call. A refusal comes back as a success with the reason in `errors`. */
function answerOf(response: unknown, call: string): Record<string, unknown> {
  const { data, errors } = (response ?? {}) as { data?: Record<string, Record<string, unknown> | null>; errors?: { message?: string }[] };
  const answer = data?.[call];
  if (errors?.length || !answer || answer.acknowledged === false) {
    throw new Error(errors?.[0]?.message ?? (typeof answer?.message === "string" && answer.message ? answer.message : "Blocks didn't accept this."));
  }
  return answer;
}
