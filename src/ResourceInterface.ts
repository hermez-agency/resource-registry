import {
  BaseJsonLdItemInterface,
  getLdIri,
  JsonLdIri,
  JsonLdIriAble,
  JsonLdIriContainerInterface,
} from "jsonld-item"
import { warnOnDuplicateCopy } from "@/duplicateCopy"

// Runs here, beside the singleton it guards, so that `sideEffects: false`
// never lets a bundler drop it while the registry is in use.
warnOnDuplicateCopy()

// No prototype: an IRI such as "__proto__" or "constructor" coming from an
// API must stay a plain key, never reach Object.prototype.
export const resourceRegistered: JsonLdIriContainerInterface<BaseJsonLdItemInterface> =
  Object.create(null)

const addResource = (metaData: BaseJsonLdItemInterface) => {
  resourceRegistered[metaData["@id"]] = metaData
}

export function getResource<T = BaseJsonLdItemInterface>(
  jsonLdIriAble: JsonLdIriAble
): T | undefined {
  const id = getLdIri(jsonLdIriAble)
  if (id && resourceRegistered[id]) return resourceRegistered[id] as T

  return undefined
}

export interface CreateResourceOptions {
  /** Replace an existing entry on purpose: no development warning. */
  replace?: boolean
}

export function createResource<
  T extends BaseJsonLdItemInterface = BaseJsonLdItemInterface,
>(id: JsonLdIri, resource: Omit<T, "@id">, options: CreateResourceOptions = {}): T {
  if (
    process.env.NODE_ENV !== "production" &&
    !options.replace &&
    id in resourceRegistered
  ) {
    console.warn(
      `[resource-registry] The IRI "${id}" is already registered: the previous resource is replaced. ` +
        "Pass { replace: true } as third argument to replace it on purpose."
    )
  }

  const built = { ...resource, "@id": id } as T

  addResource(built)

  return built
}
