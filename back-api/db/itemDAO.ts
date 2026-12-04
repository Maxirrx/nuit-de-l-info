import { db } from "../src/prisma/db.ts";

export async function getItems(page_id: number) {
  const query = db.sql.public.items
    .select((f, fns) => ({
      "name" : f.name,
      "description": f.description,
      "position_x": f.position_x,
      "position_y": f.position_y,
      "page_id": f.page_id
    }))
    .where((f,fns) => fns.eq(f.page_id, page_id))
    .build();

  const rows = await db.query(query);
  return rows;
}
