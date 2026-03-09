import { asc } from "drizzle-orm";
import { db } from "../db";
import { movies } from "./schema";

export async function listMovies() {
  return db
    .select()
    .from(movies)
    .orderBy(asc(movies.id));
}

listMovies().then(console.log)
