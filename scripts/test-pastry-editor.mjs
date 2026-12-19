import assert from "node:assert/strict";
import endpoint, { savePastryRecipe } from "../netlify/functions/pastry-recipe.mjs";
import { createSessionCookie, mergeAdminState, visitorState } from "../netlify/functions/_shared.mjs";
const recipe = {
  id: "banana-bread", name: "Banana Bread", yieldLabel: "1 budín",
  ingredients: [{ name: "Banana", unit: "g", quantity: 450, quantityMax: 500 }],
  procedures: [{ title: "Preparación", steps: ["Mezclar", "Hornear"] }],
};
const body = { recipe, expectedVersion: null, version: "test-version-one" };
let state = savePastryRecipe({ sales: [{ id: "sale" }] }, body);
assert.equal(state.pastryRecipes[recipe.id].ingredients[0].quantity, 450);
assert.equal(savePastryRecipe(state, body), state);
assert.throws(() => savePastryRecipe(state, { ...body, version: "test-version-two" }), { status: 409 });
state = savePastryRecipe(state, { ...body, expectedVersion: body.version, version: "test-version-two",
  recipe: { ...recipe, ingredients: [{ name: "Ralladura", asNeeded: true }] } });
assert.equal(state.pastryRecipes[recipe.id].ingredients[0].asNeeded, true);
assert.deepEqual(state.sales, [{ id: "sale" }]);
const added = savePastryRecipe(state, { ...body, recipe: { ...recipe, id: "nueva-receta" } });
assert.equal(Object.keys(added.pastryRecipes).length, 2);
assert.equal(mergeAdminState(added, { pastryRecipes: {} }).pastryRecipes, added.pastryRecipes);
assert.equal(visitorState(added).pastryRecipes, added.pastryRecipes);
assert.throws(() => savePastryRecipe({}, { ...body, recipe: { ...recipe, ingredients: [] } }), { status: 400 });
const req = new Request("https://example.test/api/pastry-recipe", {
  method: "PUT", headers: { cookie: createSessionCookie("employee", "a").split(";")[0] },
});
assert.equal((await endpoint(req)).status, 401);
console.log("OK: alta y edición de recetas, control de versiones, respaldo y permisos.");
