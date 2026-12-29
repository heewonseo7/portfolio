type MenuItem = {
  title: string;
  ingredients: string;
};

export type Dish = MenuItem & {
  caption: string;
  image: string;
  alt: string;
};

export type DinnerMenu = {
  date: string;
  artwork: { image: string } | { printedDate: string };
  courses: {
    name: string;
    dishes: MenuItem[];
  }[];
};

export const plates: Dish[] = [
  {
    title: 'Ceviche',
    caption: 'Ceviche',
    ingredients:
      'white fish • onion • cilantro • lime •\nsweet potato • oyster mushroom',
    image: '/media/personal/ceviche.webp',
    alt: 'White fish and slices of green chile in a pool of lime juice.',
  },
  {
    title: 'Perilla Grilled Mackerel',
    caption: 'Perilla grilled mackerel',
    ingredients:
      'atlantic mackerel • perilla leaf seed\nand oil • barley • potato',
    image: '/media/personal/mackerel.webp',
    alt: 'A crisp, skin-on mackerel fillet resting on perilla leaves.',
  },
  {
    title: 'Fried Octopus with Gochujang Aioli',
    caption: 'Fried octopus with gochujang aioli',
    ingredients: 'octopus • tarragon • parsley',
    image: '/media/personal/octopus.webp',
    alt: 'A curled octopus tentacle with fresh herbs over orange gochujang aioli.',
  },
];

export const menus: DinnerMenu[] = [
  {
    date: 'October 16, 2026',
    artwork: { printedDate: '10.16.26' },
    courses: [
      { name: 'Appetizers', dishes: plates.slice(0, 2) },
      { name: 'Main', dishes: [plates[2]] },
      {
        name: 'Dessert',
        dishes: [
          {
            title: 'Thai Tea Suspiro de Limeño',
            ingredients: 'milk • eggs • cinnamon • thai tea',
          },
          {
            title: 'Banh Flan with Vietnamese Coffee',
            ingredients: 'caramel • milk • eggs • coffee',
          },
        ],
      },
    ],
  },
  {
    date: 'November 20, 2026',
    artwork: { image: '/media/personal/menu-november.webp' },
    courses: [
      {
        name: 'Entrée',
        dishes: [
          {
            title: 'Salade de pamplemousse',
            ingredients:
              'pomelo • onion • cilantro • mint • shallot • fish sauce • lime • thai chili',
          },
          {
            title: 'Steak tartare a la laab',
            ingredients:
              'beef • lime • cilantro • mint • shallot • fish sauce • thai chili • sticky rice',
          },
        ],
      },
      {
        name: 'Plat principal',
        dishes: [
          {
            title: 'Canard a l’orange de Pekin',
            ingredients: 'duck • orange • sauce bigarade',
          },
          {
            title: 'Velouté de butternut au yuzu kosho',
            ingredients:
              'butternut squash • yuzu kosho • carrot • leek • onion',
          },
        ],
      },
      {
        name: 'Dessert',
        dishes: [
          { title: 'Tarte au citron', ingredients: 'lemon sabayon • pine nut' },
          {
            title: 'Pamplemousse crème brûlée',
            ingredients: 'grapefruit • cream • egg • sugar',
          },
        ],
      },
    ],
  },
];
