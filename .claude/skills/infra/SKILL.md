---
name: infra
description: How infrastructure is structured in this repo — Terraform code run with OpenTofu under IaC/, split into reusable modules and per-environment root modules. Use when adding or changing anything under IaC/ (a new module, a new environment, a new resource or variable).
---

# Infra structure

All infrastructure is Terraform code (HCL) run with **OpenTofu**, under `IaC/`, split into two kinds of directory:

```
IaC/
├── modules/
│   └── <module-name>/        WHAT a thing is — described once, creates nothing on its own
│       ├── main.tf             resources
│       ├── variables.tf        inputs (+ validation)
│       ├── outputs.tf          values handed back to the caller
│       └── versions.tf         required_version + required_providers only
│
└── environments/
    └── <environment>/        WHICH things exist, and with what values — Terraform runs here
        ├── main.tf             provider config + one `module` call per instance
        ├── variables.tf        input declarations
        ├── terraform.tfvars    actual non-secret values (committed)
        ├── outputs.tf          values other systems need (e.g. IDs)
        ├── versions.tf         version pins + the `cloud {}` backend
        └── .terraform.lock.hcl provider lockfile (generated, committed)
```

## Where does a change go?

- Changing the **shape** of a kind of thing (affects every caller) → `modules/<module-name>/`
- Adding an **instance**, or changing its **values** → `environments/<environment>/`
- A new **environment** → a new directory beside the existing ones, with its own state workspace

## Rules

**Modules**
- No `provider` block and no `backend`/`cloud` block — providers are configured and state is owned by the root module.
- `versions.tf` declares only `required_version` and `required_providers`.
- Called by relative path (`source = "../../modules/<module-name>"`), never published or versioned separately.
- Guard dangerous inputs with `validation` blocks so mistakes fail at plan time.
- Resource label is `this` when the module manages one of that type.

**Environments (root modules)**
- The only place with a `provider` block, a `cloud {}` backend, and state.
- `cloud {}` stays empty; the organization and workspace come from CI env vars.
- `terraform.tfvars` is committed and holds **non-secret values only**.
- Secrets never go through module inputs — module input values end up in state.

**Everywhere**
- Describe only what you need. Terraform leaves alone anything it doesn't describe, so leaving something out is safe; describing it wrong is what breaks things. Add one thing at a time.
- Each file starts with a header comment explaining **why** it is the way it is.
- One file per concern, as in the tree above; don't invent new file names.
- Renaming or moving a resource changes its address: add a `moved` block in the same PR, then remove it in a follow-up PR. Adopt existing resources with an `import` block, and remove that the same way.

## Workflow

- No local applies. CI (`.github/workflows/terraform.yml`) runs `plan` on PRs and applies the saved plan on merge to `main`.
- Use `tofu`, never `terraform`. State lives in Scalr, which rejects state written by Terraform above 1.5.7 or by an OpenTofu newer than it supports. The apply still changes real infra and then fails to save state, so the next plan starts from empty. Bump the OpenTofu version in CI only to one Scalr lists.
- Reading the plan on the PR *is* the review. Anything `to destroy`, or an unexpected `to add`, means stop and don't merge.
- Adding an environment also means updating that workflow (its working directory and workspace).

Check locally before opening a PR:

```bash
cd IaC && tofu fmt -check -recursive       # run from IaC/ so it covers modules/ too
cd environments/<environment>
# The empty cloud {} block needs these set even without a backend; any value works
export TF_CLOUD_ORGANIZATION=dummy TF_WORKSPACE=dummy
tofu init -backend=false && tofu validate
```

See `IaC/README.md` for the full walkthrough.
