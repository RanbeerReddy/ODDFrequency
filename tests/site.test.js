import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { PRODUCTS } from '../src/data/products.js';
import { ART_PIECES } from '../src/data/art.js';
import { DROP_CONCEPTS } from '../src/data/concepts.js';
import { STATIONS, getTracksByStation } from '../src/data/musicTracks.js';
import { collectionProducts, sortedProducts } from '../src/lib/catalogue.js';
import { parseRoute, APPAREL_VIEWS } from '../src/lib/navigation.js';
import { readIds, saveIds } from '../src/lib/preview.js';
import { shuffleStation, stationPosition, trackLength } from '../src/utils/radio.js';

test('All design IDs are unique and images exist', () => {
  const items = [...PRODUCTS, ...ART_PIECES, ...DROP_CONCEPTS];
  assert.equal(new Set(items.map(item => item.id)).size, items.length);
  for (const item of items) assert.ok(existsSync(new URL('../public/' + item.image, import.meta.url)), item.id);
});

test('Art votes map to the corresponding apparel design', () => {
  for (const art of ART_PIECES) {
    const product = PRODUCTS.find(item => item.id === art.productId);
    assert.equal(product?.image, art.image, art.id);
  }
});

test('Every collection has pieces and every piece belongs to the correct world', () => {
  for (const view of Object.keys(APPAREL_VIEWS)) assert.ok(collectionProducts(PRODUCTS, view).length);
  for (const product of PRODUCTS) {
    assert.ok(product.category && product.tag);
    assert.ok(collectionProducts(PRODUCTS, product.collectionSlug).includes(product));
  }
  const bands = collectionProducts(PRODUCTS, 'band').map(product => product.id);
  assert.ok(bands.includes('OF-ACIDBATH'));
  assert.ok(!bands.includes('OF-BERSERK'));
});

test('Sort and filter keep the original catalogue order intact', () => {
  const original = PRODUCTS.map(item => item.id);
  const sorted = sortedProducts(PRODUCTS, 'All', 'featured', {});
  assert.equal(sorted[PRODUCTS.filter(item => item.isFeatured).length - 1].isFeatured, true);
  assert.equal(sortedProducts(PRODUCTS, 'All', 'voted', { 'OF-SOAD': 55 })[0].id, 'OF-SOAD');
  const ringers = sortedProducts(PRODUCTS, 'Ringer & Baby Tees', 'price-asc', {});
  assert.ok(ringers.every(item => item.styleGroup === 'ringer'));
  assert.ok(ringers[0].price <= ringers[1].price);
  assert.deepEqual(PRODUCTS.map(item => item.id), original);
});

test('Bookmark and legacy arena routes resolve to a valid page', () => {
  assert.deepEqual(parseRoute('#art/next-drop'), { view: 'art', arena: true });
  assert.deepEqual(parseRoute('#vote-drop'), { view: 'home', arena: true });
  assert.deepEqual(parseRoute('#unknown'), { view: 'home', arena: false });
  for (const view of Object.keys(APPAREL_VIEWS)) assert.equal(parseRoute('#' + view).view, view);
});

test('Preview votes ignore malformed storage, duplicates and unknown items', t => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, 'localStorage', previous);
    else delete globalThis.localStorage;
  });
  let value = '{}';
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true, value: { getItem: () => value, setItem: () => { throw new Error('blocked'); } }
  });
  for (value of ['null', '{}', 'invalid']) assert.deepEqual(readIds('test', PRODUCTS), []);
  value = '["OF-BRAT","OF-BRAT","OF-X01",null]';
  assert.deepEqual(readIds('test', PRODUCTS), ['OF-BRAT']);
  assert.equal(saveIds('test', []), false);
});

test('Station navigation and schedule wrap within the chosen station', () => {
  for (const station of STATIONS) {
    const queue = getTracksByStation(station.id);
    assert.ok(queue.length > 1);
    let seconds = 0;
    for (const track of queue) {
      assert.deepEqual(stationPosition(station.id, seconds * 1000), { track, seconds: 0 });
      seconds += trackLength(track);
    }
    assert.deepEqual(stationPosition(station.id, seconds * 1000), { track: queue[0], seconds: 0 });
  }
});

test('shuffle covers a station once and avoids repeating the previous track', () => {
  for (const { id } of STATIONS) {
    const tracks = getTracksByStation(id);
    const queue = shuffleStation(tracks, tracks[0]);
    assert.notEqual(queue[0], tracks[0]);
    assert.deepEqual(new Set(queue), new Set(tracks));
  }
});

test('every shirt costs ₹300–₹350', () => {
  for (const item of [...PRODUCTS, ...DROP_CONCEPTS.filter(item => !item.name.includes('HOODIE'))]) {
    assert.ok(item.price >= 300 && item.price <= 350, item.id);
  }
});
