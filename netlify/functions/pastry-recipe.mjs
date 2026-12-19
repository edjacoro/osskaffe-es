import { requireSession, response, updateState } from "./_shared.mjs";

export function savePastryRecipe(current, body) {
  const { recipe, expectedVersion, version } = body || {};
  const id = recipe?.id;
  if (typeof id !== "string" || !/^[a-z0-9][a-z0-9-]{0,79}$/.test(id)
      || typeof version !== "string" || !/^[a-z0-9-]{8,80}$/i.test(version)) {
    throw Object.assign(new Error("Identificador de receta inválido."), { status: 400 });
  }
  const recipes = current?.pastryRecipes || {};
  const previous = recipes[id];
  if (previous?.version === version) return current;
  if ((previous?.version || null) !== (expectedVersion || null)) {
    throw Object.assign(new Error("La receta cambió en otra sesión. Cerrá el editor y volvé a abrirla."), { status: 409 });
  }
  const invalid = (message) => { throw Object.assign(new Error(message), { status: 400 }); };
  const field = (value, limit, label, required = true) => {
    if (typeof value !== "string" || value.trim().length > limit || (required && !value.trim())) {
      invalid("Revisá el campo: " + label + ".");
    }
    return value.trim();
  };
  const list = (items, limit, label) => {
    if (!Array.isArray(items) || !items.length || items.length > limit) invalid("Revisá la lista de " + label + ".");
    return items;
  };
  const clean = {
    id, version,
    name: field(recipe.name, 120, "nombre"),
    yieldLabel: field(recipe.yieldLabel, 160, "rendimiento"),
    sourceNote: field(recipe.sourceNote ?? "", 800, "nota", false),
    ingredients: list(recipe.ingredients, 60, "ingredientes").map((item) => {
      const asNeeded = item?.asNeeded === true;
      const quantity = asNeeded ? 0 : item?.quantity;
      const quantityMax = asNeeded ? null : item?.quantityMax ?? null;
      if (!Number.isFinite(quantity) || quantity < 0 ||
          (quantityMax !== null && (!Number.isFinite(quantityMax) || quantityMax < quantity))) {
        invalid("Ingresá cantidades válidas; el máximo debe ser mayor o igual al mínimo.");
      }
      return {
        name: field(item?.name, 120, "ingrediente"),
        unit: field(item?.unit ?? "", 30, "unidad", !asNeeded),
        group: field(item?.group ?? "", 80, "grupo", false),
        quantity, quantityMax, asNeeded,
      };
    }),
    procedures: list(recipe.procedures, 20, "procedimientos").map((section) => ({
      title: field(section?.title, 100, "título del procedimiento"),
      note: field(section?.note ?? "", 800, "nota del procedimiento", false),
      steps: list(section?.steps, 50, "pasos").map((step) => field(step, 800, "paso")),
    })),
  };
  return { ...(current || {}), pastryRecipes: { ...recipes, [id]: clean } };
}

export default async (request) => {
  if (!["POST", "PUT"].includes(request.method)) return response({ ok: false }, 405);
  const session = requireSession(request, request.method === "POST" ? "visitor" : "admin");
  if (session instanceof Response) return session;
  let body;
  try { body = await request.json(); }
  catch { return response({ ok: false, error: "Solicitud inválida." }, 400); }
  try {
    const next = await updateState((current) => {
      if (request.method === "POST") {
        const proposed = savePastryRecipe({}, body).pastryRecipes[body.recipe.id];
        if (current?.pastryRecipes?.[proposed.id]) throw Object.assign(new Error("La receta ya existe."), { status: 409 });
        const proposals = current?.pastryProposals || {};
        if (proposals[proposed.id]) return current;
        if (Object.keys(proposals).length >= 100) throw Object.assign(new Error("Hay demasiadas propuestas pendientes de revisión."), { status: 409 });
        return { ...current, pastryProposals: { ...proposals, [proposed.id]: proposed } };
      }
      const proposalId = body.proposalId;
      const proposals = { ...(current?.pastryProposals || {}) };
      if (body.action === "reject-proposal") {
        delete proposals[proposalId];
        return { ...current, pastryProposals: proposals };
      }
      if (!proposalId) return savePastryRecipe(current, body);
      if (current?.pastryRecipes?.[proposalId]?.version === body.version) return current;
      if (proposalId !== body.recipe?.id || !proposals[proposalId]) {
        throw Object.assign(new Error("La propuesta ya fue revisada."), { status: 409 });
      }
      const saved = savePastryRecipe(current, body);
      delete proposals[proposalId];
      return { ...saved, pastryProposals: proposals };
    });
    if (request.method === "POST") return response({ ok: true, proposed: true });
    return response({ ok: true, recipe: next.pastryRecipes?.[body.recipe?.id], revision: next._meta.revision });
  } catch (error) {
    return response({ ok: false, error: error.status ? error.message : "No se pudo guardar la receta." }, error.status || 503);
  }
};
