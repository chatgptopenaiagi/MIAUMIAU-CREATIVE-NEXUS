# How the planner knows which nodes it can use

**Design proposal.** Before suggesting a workflow, the planner needs to know which node classes the selected ComfyUI server advertises, which sockets connect, and which implementations the operator has reviewed. These are three separate checks. For example, a mask can be a valid input for a preview node even when the installed version of that node has no approval to execute.

## Discover and normalize

The broker would read `GET /object_info` for the node catalog or `GET /object_info/{node_class}` for one definition. Index by the workflow's `class_type`; display names are for the artist. Cache the relevant definitions with a server/build identity, acquisition time and schema digest. Refresh after an installation change. Mark stale or incomplete definitions explicitly. Schema inspection uses the broker's metadata route and requires no host-side import of a node package. [ComfyUI server routes](https://docs.comfy.org/development/comfyui-server/comms_routes)

| Declaration | What the adapter should preserve |
|---|---|
| V1 | A provider's `NODE_CLASS_MAPPINGS` supplies class IDs. Optional `NODE_DISPLAY_NAME_MAPPINGS` supplies labels. `INPUT_TYPES`, `RETURN_TYPES` and `RETURN_NAMES` describe ports. `FUNCTION` selects execution. Preserve category and output-node flags when advertised. |
| V3 | `comfy_entrypoint` supplies a `ComfyExtension`. Its `get_node_list` identifies `io.ComfyNode` classes. Each class uses `define_schema` for its ID and typed ports, and `execute` for work. Extensions may perform initialization in `on_load`. |

Both styles appear through the catalog API. Normalize the fields the selected build actually exposes. Keep version-specific constraints and flag unrecognized constructs. An extension's presence makes it discoverable. Review its identity and capabilities separately before admitting a graph that uses it. [V1 and V3 migration guide](https://docs.comfy.org/custom-nodes/v3_migration)

## Validate inputs before presenting a plan

| Input family | Validation rule for Creative Nexus |
|---|---|
| Integer, float, string, Boolean, combo | Check the named input, scalar type, advertised bounds and option membership. Preserve defaults, step and presentation hints such as multiline. An absent optional value is distinct from zero or an empty string. |
| Image, mask, latent, conditioning | Validate connected output types. Images and masks can have different tensor layouts. Latents typically contain a sample tensor. Preserve typed references in the plan and keep large data out of receipts. |
| Model, VAE, CLIP and custom types | Preserve the advertised type ID and reviewed asset or output reference. A text label or filename alone cannot establish compatibility. |
| Optional, lazy, advanced and socket/widget flags | Preserve requiredness and lazy evaluation. Use tooltips and advanced flags for display. Honor widget-only and forced-connection constraints where defined. |
| MatchType, Autogrow and DynamicCombo | Resolve linked type choices, repeated inputs and option-dependent fields using the selected schema. An unresolved dependency leaves validation incomplete. |

[ComfyUI datatypes](https://docs.comfy.org/custom-nodes/backend/datatypes) · [V3 input declarations](https://docs.comfy.org/custom-nodes/v3_migration)

**MultiType example.** Suppose a preview socket accepts `IMAGE` or `MASK`. Either matching edge is eligible. A `LATENT` edge is invalid. If the catalog encodes alternatives in a comma-separated type field, normalize them to distinct identifiers. A V3 declaration may also supply a typed widget fallback. Validate that fallback only for an unconnected input and only if the schema advertises one. A union of 3D asset types and a string, for example, still requires project-scoped path validation for a literal file reference. Tensor rank and port display names are insufficient evidence of the selected type. [V3 MultiType](https://docs.comfy.org/custom-nodes/v3_migration#multitype-inputs)

**Proposed acceptance fixture.** Use two example definitions, one V1 and one V3, for a graph with a required image, optional mask, bounded strength and blend-mode choice. Cover a legal union edge, wrong edge type, invalid blend mode, out-of-range strength, absent required input, and valid widget fallback. Then change a node's implementation identity without changing its ports. The graph can remain structurally valid while execution approval expires. All cases stop at validation in MCN-000.
