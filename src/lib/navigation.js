export const APPAREL_VIEWS = {
  apparel: { label: 'All Pieces' },
  void: { label: 'The Void', theme: 'void' },
  feed: { label: 'The Feed', theme: 'feed' },
  band: { label: 'Vintage Band Tees', theme: 'void' },
  meme: { label: 'Brat & Pop Culture', theme: 'feed' },
  ringer: { label: 'Ringer & Baby Tees', theme: 'feed' }
};

export const PAGES = {
  home: 'Home', apparel: 'Apparel', art: 'Art', music: 'Music', manifesto: 'Manifesto'
};

export function parseRoute(hash) {
  const [path, section] = hash.replace(/^#/, '').split('/');
  return {
    view: Object.hasOwn(PAGES, path) || Object.hasOwn(APPAREL_VIEWS, path) ? path : 'home',
    arena: ['next-drop', 'vote-drop'].includes(path) || section === 'next-drop'
  };
}
