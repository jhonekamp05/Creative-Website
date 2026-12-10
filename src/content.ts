export const sources = {
  official: 'https://thereefshack.toast.site/',
  menu: 'https://thereefshack.toast.site/order',
  map: 'https://www.google.com/maps/search/?api=1&query=The+Reefshack%2C+257+Reef+Road%2C+Fairfield%2C+CT',
  instagram: 'https://www.instagram.com/reefshackffld/',
  facebook: 'https://www.facebook.com/reefshackffld/',
  tourism: 'https://www.experiencefairfieldct.org/dining-list/reefshack',
};

export const categories = ['All', 'Breakfast', 'Sandwiches', 'Seafood', 'Bowls & salads'] as const;
export type Category = typeof categories[number];

type Dish = {
  name: string;
  category: Exclude<Category, 'All'>;
  description: string;
};

export const dishes: Dish[] = [
  {name: 'The Reefer Cheesesteak', category: 'Sandwiches', description: 'Reef Shack’s namesake cheesesteak.'},
  {name: 'Bacon, Egg & Cheese', category: 'Breakfast', description: 'Eggs, bacon, and American cheese on a baked roll.'},
  {name: 'Lobster Roll', category: 'Seafood', description: 'Hot Maine lobster on buttered, toasted brioche.'},
  {name: 'Tex-Mex Bowl', category: 'Bowls & salads', description: 'Grilled chicken with Spanish rice, cheddar, corn, black beans, avocado, and cilantro.'},
  {name: 'Breakfast Reeferito', category: 'Breakfast', description: 'Scrambled eggs with bacon or sausage, pico, and sour cream in a flour tortilla.'},
  {name: 'Chicken Parmigiana', category: 'Sandwiches', description: 'Fried chicken cutlet, marinara, and mozzarella on a seeded grinder.'},
  {name: 'Gabe’s Fish & Chips', category: 'Seafood', description: 'Breaded New England cod with fries, slaw, tartar sauce, and lemon.'},
  {name: 'Hot Vegan Bowl', category: 'Bowls & salads', description: 'Cauliflower rice and vegetables with garlic, olive oil, and balsamic glaze.'},
];

export const spots = [
  {label: 'A breakfast sandwich', dish: dishes[1]},
  {label: 'A cheesesteak', dish: dishes[0]},
  {label: 'A seafood classic', dish: dishes[2]},
  {label: 'A veggie bowl', dish: dishes[7]},
];
