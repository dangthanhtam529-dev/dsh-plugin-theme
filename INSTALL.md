# Installing dsh-plugin-theme into upstream deepseek-harness

`ui-theme` is already wired into upstream's `packages/bundle/web-app/cordis.patch.yml` and `tsconfig.*.json`. There is no patch to apply. The only step is to drop the package into the right path.

## 1. Copy the package

From a clean upstream checkout:

```bash
cp -r dsh-plugin-theme/packages/client/ui-theme packages/client/ui-theme
```

If the directory already exists (because upstream has it), diff first and resolve any drift:

```bash
diff -ru packages/client/ui-theme dsh-plugin-theme/packages/client/ui-theme
```

## 2. Install and verify

```bash
pnpm install
pnpm exec tsc -b tsconfig.client.json
```

The theme settings page should appear under the **Settings → Appearance** panel of the web app.

## Updating when upstream moves

```bash
# in upstream harness checkout
git fetch upstream
cp -r packages/client/ui-theme/. /path/to/dsh-plugin-theme/packages/client/ui-theme/
```

If upstream has changed the bundle wiring (rare), the patch hint in `patch/README.md` explains that no patch is expected — `ui-theme` is a first-class citizen.
