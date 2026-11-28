# vue-vapor-sfc-type-repro

Minimal reproduction: a Vapor SFC (`<script setup vapor>`) passed to `createVaporApp` type-checks with vue-tsc, but fails with Vize.

## Code

`src/App.vue`

```vue
<script setup lang="ts" vapor>
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <button type="button">{{ count }}</button>
</template>
```

`src/vapor.ts`

```ts
import { createVaporApp } from "vue";
import App from "./App.vue";

createVaporApp(App).mount("#app");
```

## Run

```bash
pnpm install
pnpm run check:vue-tsc
pnpm run check:vize
pnpm run check:tsrs
```

## Result

| Script | Checker | Result |
| --- | --- | --- |
| `check:vue-tsc` | vue-tsc 3.3.14 (TypeScript 6.0.3) | pass |
| `check:vize` | `vize check` 0.811.0 (TypeScript 7.1.0-beta) | TS2345 |
| `check:tsrs` | tsrs 7.1.0-beta.tsrs5 with the Vize content mapper | TS2345 |

Vue is 3.6.0-rc.17.

## Error

```text
src/vapor.ts(5,16): error TS2345: Argument of type 'AppComponent' is not assignable to parameter of type 'VaporComponent'.
  Type 'AppComponent' is not assignable to type 'DefineVaporComponent<{}, string, {}, {}, string, StaticSlots, Record<string, any>, Block, {}, true, VaporPublicProps, {}, {}>'.
    Type 'AppComponent' is not assignable to type 'VaporComponentInstanceConstructor<VaporComponentInstance<{} & ReservedProps & AllowedComponentProps & ComponentCustomProps, {}, StaticSlots, Record<string, any>, Block, ...>>'.
      Type '$ComponentInstance' is missing the following properties from type 'VaporComponentInstance<{} & ReservedProps & AllowedComponentProps & ComponentCustomProps, {}, StaticSlots, Record<string, any>, Block, ...>': vapor, propsValues, rawValues, hasDynamicProps, and 35 more.
```

## Expected

The default export of a Vapor SFC is assignable to `VaporComponent`, as it is with vue-tsc.

## Note on vue-tsc

vue-tsc only types the SFC as a Vapor component when the `vapor` attribute is present. Removing the attribute and setting `"vueCompilerOptions": { "vapor": true }` in `tsconfig.json` instead makes vue-tsc fail with the same TS2345 (the export is typed as `DefineComponent`).
