/**
 * The errors the checklist operations throw. Each one's code comes from its
 * name: `DuplicateItem` has the code `DUPLICATE_ITEM`.
 */
import { ph } from "document-model";

export const DuplicateItem = ph.error("DuplicateItem", {
  description: "The list already has an item with this id.",
});

export const MissingItem = ph.error("MissingItem", {
  description: "No item has the given id.",
});
