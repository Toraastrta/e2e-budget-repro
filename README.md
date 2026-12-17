# e2e repro: one model call past `maxModelCalls`

`maxModelCalls` is 1, and the model answers that one call in prose while a tool call is forced. `agent.act` then calls the model a second time with `auto`, and the step is blocked with `STEP_BUDGET_EXHAUSTED`.

The model in `e2e.config.ts` is a stand-in, so no API key is needed. It answers in prose whenever a tool call is forced, and calls `complete_step` when the choice is `auto`. It logs every call it gets.

## Run

```sh
npm install
npx e2e run
```

## Expected

One model call. The step ends with `STEP_NO_CONCLUSION`, and the test passes.

## Actual (e2e 0.26.1)

```text
  model call 1, tool choice tool:complete_step: answers in prose
  model call 2, tool choice auto: calls complete_step
   × one prose reply on the only allowed model call > agent.act "Look at the page" · 2 model calls blocked
  agent.act ended with STEP_BUDGET_EXHAUSTED: agent.act blocked: agent.act exhausted its model-call budget of 1
```

## Versions

e2e 0.26.1, @e2e-dev/web 0.17.2, ai 7.1.1, Node.js 24.22.3, macOS.
