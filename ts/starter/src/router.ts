import type { IncomingMessage, ServerResponse } from "node:http";
import type { Pool } from "pg";
import type { MovieRepository } from "./Infrastructure/MovieRepository.js";
import type { ScreeningRepository } from "./Infrastructure/ScreeningRepository.js";
import { z } from "zod";
import { isEveningScreening } from "./Domain/ScreeningService.js";

type RouterDeps = {
  pool: Pool;
  movies: MovieRepository;
  screenings: ScreeningRepository;
};

function sendJson(res: ServerResponse, status: number, data: unknown): void {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

function sendError(res: ServerResponse, status: number, message: string): void {
  sendJson(res, status, { ok: false, error: message });
}

const MovieIdSchema = z.coerce.number().int().positive();

export async function router(
  req: IncomingMessage,
  res: ServerResponse,
  deps: RouterDeps
): Promise<void> {
  const method = req.method ?? "GET";
  const path = (req.url ?? "/").split("?")[0]!;
  const segments = path.split("/").filter(Boolean);

  if (method === "GET" && path === "/health") {
    return sendJson(res, 200, { ok: true });
  }

  if (method === "GET" && path === "/movies") {
    try {
      const items = await deps.movies.list();
      return sendJson(res, 200, { ok: true, items });
    } catch (error) {
      console.error(error);
      return sendError(res, 500, "Internal server error");
    }
  }

  if (method === "GET" && segments.length === 3 && segments[0] === "movies" && segments[2] === "screenings") {
    const parsedMovieId = MovieIdSchema.safeParse(segments[1]);
    if (!parsedMovieId.success) {
      return sendError(res, 400, "Invalid movie id");
    }
    const movieId = parsedMovieId.data;
    try {
      const items = await deps.screenings.listByMovieId(movieId);
      const enrichedItems = items.map((item) => ({
        ...item,
        isEvening: isEveningScreening(item),
      }));
      return sendJson(res, 200, { ok: true, items: enrichedItems });
    } catch (error) {
      console.error(error);
      return sendError(res, 500, "Internal server error");
    }
  }

  return sendError(res, 404, "Not found");
}