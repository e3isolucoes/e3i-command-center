import assert from 'node:assert/strict';
import test from 'node:test';
import {
  addRelationship,
  getDemandRelationships,
  isDemandBlocked,
  relationshipSummary,
  removeRelationship,
} from '../src/relationships.js';

test('creates unique outbound and inbound relationship views', () => {
  let relationships = [];
  relationships = addRelationship(relationships, {
    sourceId: 'DM-101',
    targetId: 'DM-102',
    type: 'depends_on',
  });
  relationships = addRelationship(relationships, {
    sourceId: 'DM-103',
    targetId: 'DM-101',
    type: 'blocks',
  });

  const demand101 = getDemandRelationships('DM-101', relationships);
  assert.equal(demand101.outbound.length, 1);
  assert.equal(demand101.inbound.length, 1);
  assert.equal(isDemandBlocked('DM-101', relationships), true);
});

test('does not duplicate an existing relationship and can remove it', () => {
  const input = { sourceId: 'DM-101', targetId: 'DM-102', type: 'blocks' };
  let relationships = addRelationship([], input);
  relationships = addRelationship(relationships, input);
  assert.equal(relationships.length, 1);

  relationships = removeRelationship(relationships, 'DM-101-blocks-DM-102');
  assert.deepEqual(relationships, []);
});

test('summarizes inbound, outbound, and blocker counts', () => {
  const relationships = [
    { id: 'a', sourceId: 'DM-102', targetId: 'DM-101', type: 'blocks' },
    { id: 'b', sourceId: 'DM-101', targetId: 'DM-103', type: 'evolves_to' },
  ];

  assert.deepEqual(relationshipSummary('DM-101', relationships), {
    inboundCount: 1,
    outboundCount: 1,
    blockers: 1,
    total: 2,
  });
});
