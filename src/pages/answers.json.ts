import type { APIRoute } from 'astro';
import { answerIndex } from '../lib/answers';

export const GET: APIRoute = async () =>
  new Response(JSON.stringify(await answerIndex()), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
