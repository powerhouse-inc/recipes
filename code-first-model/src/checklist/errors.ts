/** The errors the checklist operations reject an action with. */
import { ph } from "document-model";

export const DuplicateItem = ph.error("DuplicateItem", {
  description: "An item with the given id is already in the list.",
});

export const MissingItem = ph.error("MissingItem", {
  description: "No item has the given id.",
});
