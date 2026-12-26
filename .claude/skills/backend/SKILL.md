---
name: backend
description: How apps/backend is structured — Express + Postgres + Redis, organised as hexagonal (ports & adapters) feature modules. Use when adding or changing anything under apps/backend/src (a new feature, endpoint, use case, repository or shared piece).
---

# Backend architecture

Hexagonal feature modules: `infrastructure` → `application` → `domain`, never the other way. Use cases depend on ports; only the container knows concrete classes. Code used by 2+ features goes in `shared/`.

## Example: `GET /api/teams/:id`

```
src/teams/
├── domain/team.ts
├── application/
│   ├── ports/teams.repository.port.ts
│   └── get-team.usecase.ts
├── infrastructure/
│   ├── postgres-teams.repository.ts
│   └── http/
│       ├── team-params.schema.ts
│       └── teams.router.ts
└── composition-root/teams.container.ts
```

**`domain/team.ts`** — pure TS, no I/O

```ts
export interface TeamProperties {
  readonly id: string;
  readonly name: string;
}

export class Team {
  readonly id: string;
  readonly name: string;

  private constructor(properties: TeamProperties) {
    this.id = properties.id;
    this.name = properties.name;
  }

  static fromPersistence(properties: TeamProperties): Team {
    return new Team(properties);
  }
}
```

**`application/ports/teams.repository.port.ts`**

```ts
export interface TeamsRepositoryPort {
  findTeamById(id: string): Promise<Team | null>;
}
```

**`application/get-team.usecase.ts`** — one class, one `execute`

```ts
export interface GetTeamInput {
  readonly id: string;
}

export class GetTeamUseCase {
  constructor(private readonly teamsRepository: TeamsRepositoryPort) {}

  execute({ id }: GetTeamInput): Promise<Team | null> {
    return this.teamsRepository.findTeamById(id);
  }
}
```

**`infrastructure/postgres-teams.repository.ts`** — implements the port

```ts
const FIND_TEAM_BY_ID = `SELECT id, name FROM teams WHERE id = $1`;

export class PostgresTeamsRepository implements TeamsRepositoryPort {
  constructor(private readonly pool: Pool) {}

  async findTeamById(id: string): Promise<Team | null> {
    const { rows } = await this.pool.query(FIND_TEAM_BY_ID, [id]);
    return rows[0] ? Team.fromPersistence(rows[0]) : null;
  }
}
```

**`composition-root/teams.container.ts`** — lazy singleton, wires adapters → use cases

```ts
export interface TeamsContainer {
  getTeamUseCase: GetTeamUseCase;
}

let teamsContainer: TeamsContainer | null = null;

export function getTeamsContainer(): TeamsContainer {
  if (!teamsContainer) {
    const repository = new PostgresTeamsRepository(getPool(envService));
    teamsContainer = { getTeamUseCase: new GetTeamUseCase(repository) };
  }
  return teamsContainer;
}
```

**`infrastructure/http/team-params.schema.ts`**

```ts
export const TeamParamsSchema = z.object({ id: z.uuid() });
```

**`infrastructure/http/teams.router.ts`** — validate → use case → `success`/`error`

```ts
import { error, success } from '../../../shared/domain/http-response/response.js';
import { setCacheControl } from '../../../shared/infrastructure/http/cache-control.js';
import { handleRouteError } from '../../../shared/infrastructure/http/route-error.js';
import { describeValidationFailure } from '../../../shared/infrastructure/http/validation-error.js';

const router = Router();

// GET /api/teams/:id — one team.
router.get('/:id', async (req, res) => {
  try {
    const params = TeamParamsSchema.safeParse(req.params);
    if (!params.success) {
      res.status(400).json(error(describeValidationFailure(params.error)));
      return;
    }

    const team = await getTeamsContainer().getTeamUseCase.execute(params.data);
    if (!team) {
      res.status(404).json(error('Team not found'));
      return;
    }

    setCacheControl(res, 'public');
    res.json(success(team));
  } catch (routeError) {
    handleRouteError(res, routeError, 'Failed to load the team');
  }
});

export default router;
```

**`app.ts`** — mount it

```ts
app.use('/api/teams', teamsRouter);
```

## Naming

| Piece | File | Export |
| --- | --- | --- |
| Entity | `<thing>.ts` | `Thing`, `ThingProperties` |
| Port | `<things>.repository.port.ts` | `ThingsRepositoryPort` |
| Use case | `<verb>-<thing>.usecase.ts` | `VerbThingUseCase`, `VerbThingInput` |
| Adapter | `postgres-<things>.repository.ts` | `PostgresThingsRepository` |
| Cache decorator | `cached-<things>.repository.ts` | `CachedThingsRepository` (wraps the Postgres one in the container) |
| Container | `<feature>.container.ts` | `get<Feature>Container()`, `<Feature>Container` |
| Router | `<feature>.router.ts` | default `router` |
| Zod schema | `<thing>-params\|query\|body.schema.ts` | `ThingParamsSchema` |

Relative imports always end in `.js` (ESM).
