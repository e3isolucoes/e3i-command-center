export const RELATIONSHIP_TYPES = [
  'depends_on',
  'blocks',
  'complements',
  'duplicates',
  'originates',
  'part_of',
  'evolves_to',
];

export const RELATIONSHIP_LABELS = {
  depends_on: 'Depends on',
  blocks: 'Blocks',
  complements: 'Complements',
  duplicates: 'Duplicates',
  originates: 'Originates',
  part_of: 'Part of',
  evolves_to: 'Evolves to',
};

export function createRelationship({ sourceId, targetId, type }) {
  if (!sourceId || !targetId) {
    throw new Error('Both source and target demands are required.');
  }

  if (sourceId === targetId) {
    throw new Error('A demand cannot be related to itself.');
  }

  if (!RELATIONSHIP_TYPES.includes(type)) {
    throw new Error(`Unsupported relationship type: ${type}`);
  }

  return {
    id: `${sourceId}-${type}-${targetId}`,
    sourceId,
    targetId,
    type,
    createdAt: new Date().toISOString(),
  };
}

export function addRelationship(relationships, relationshipInput) {
  const relationship = createRelationship(relationshipInput);
  const exists = relationships.some((item) => item.id === relationship.id);
  return exists ? relationships : [...relationships, relationship];
}

export function removeRelationship(relationships, relationshipId) {
  return relationships.filter((relationship) => relationship.id !== relationshipId);
}

export function getDemandRelationships(demandId, relationships) {
  return {
    outbound: relationships.filter((relationship) => relationship.sourceId === demandId),
    inbound: relationships.filter((relationship) => relationship.targetId === demandId),
  };
}

export function isDemandBlocked(demandId, relationships) {
  return relationships.some(
    (relationship) => relationship.type === 'blocks' && relationship.targetId === demandId,
  );
}

export function relationshipSummary(demandId, relationships) {
  const { inbound, outbound } = getDemandRelationships(demandId, relationships);
  const blockers = inbound.filter((relationship) => relationship.type === 'blocks').length;
  return {
    inboundCount: inbound.length,
    outboundCount: outbound.length,
    blockers,
    total: inbound.length + outbound.length,
  };
}
