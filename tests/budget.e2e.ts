import assert from 'node:assert/strict';
import { test } from 'e2e';

test('one prose reply on the only allowed model call', async ({ app, agent }) => {
  await app.open();
  // maxModelCalls is 1, so the model should be called once and the step should
  // end without a conclusion.
  const error = await agent.act('Look at the page').then(
    () => undefined,
    (cause: { code?: string; message?: string }) => cause,
  );
  console.log(`  agent.act ended with ${error?.code}: ${error?.message}`);
  assert.equal(error?.code, 'STEP_NO_CONCLUSION');
});
