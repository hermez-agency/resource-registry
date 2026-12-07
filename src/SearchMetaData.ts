import { BaseJsonLdItemInterface } from "jsonld-item"
import { getResource, resourceRegistered } from "@/ResourceInterface"

export interface SearchMetaDataOptions {
  /** Only keep candidates whose @type equals the query's @type. */
  strictType?: boolean
}

export function searchMetaData<T = BaseJsonLdItemInterface>(
  query: BaseJsonLdItemInterface & { "@for"?: string[] },
  options: SearchMetaDataOptions = {}
): T | undefined {
  // 1. An exact IRI match wins outright
  const exactMatch = getResource<T>(query)
  if (exactMatch) return exactMatch

  let bestMatch: BaseJsonLdItemInterface | undefined = undefined
  let maxScore = 0

  const candidates = Object.values(resourceRegistered)

  for (const candidate of candidates) {
    // Strict mode: a candidate of another @type is never eligible
    if (
      options.strictType &&
      query["@type"] &&
      candidate["@type"] !== query["@type"]
    ) {
      continue
    }

    let score = 0

    // 2. Strong score for a matching @type
    if (query["@type"] && candidate["@type"] === query["@type"]) {
      score += 20
    }

    // 3. Cumulative score for tags shared through @for
    if (query["@for"] && candidate["@for"]) {
      const intersection = query["@for"].filter((tag) =>
        candidate["@for"]?.includes(tag)
      )
      score += intersection.length * 10
    }

    // Keep the highest-scoring candidate
    if (score > 0 && score > maxScore) {
      maxScore = score
      bestMatch = candidate
    }
  }

  return bestMatch as T | undefined
}
