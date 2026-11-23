<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Architecture and build phases live in `docs/ARCHITECTURE.md`; update it when structure changes. Why: the user follows a phase-by-phase plan.
- Landing content (features, resources, sample testimonials) lives in `src/lib/landing-content.ts`; career roadmaps (stages, topics, video classes, projects) live in `src/lib/roadmaps.ts` and feed both the landing cards and `/careers/$slug`. Why: content changes stay in one place.
- Roadmap video classes must be real YouTube IDs verified to exist and allow embedding before adding them. Why: no broken or invented content.
- Roadmap progress is stored in localStorage via `useRoadmapProgress` until accounts exist; move it to the database in the auth phase. Why: learners can track progress before sign-in ships.
- Colors, gradients, shadows and fonts are tokens in `src/styles.css`; components use semantic utilities and button variants (`hero`, `soft`, `inverse`). Why: consistent theming.
- Roles go in a separate `user_roles` table checked via a security-definer `has_role()`; never on profiles. Why: prevents privilege escalation.
- Server logic uses `createServerFn` in `src/server/*.functions.ts` with zod validation; AI calls go through the Lovable AI gateway server-side only. Why: keys stay off the client.
