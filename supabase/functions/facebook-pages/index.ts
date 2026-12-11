import { handler } from './pages.mjs';
Deno.serve(handler((k: string) => Deno.env.get(k) ?? ''));
