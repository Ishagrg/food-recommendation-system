import { photoCredits } from './photoCredits.js';

// The taste scores (0 to 5) are our own estimates for a typical version of each dish.
// The ingredients are typical ones too. A restaurant may cook the dish differently.

// [file name, name, cuisine, [spicy, sweet, salty, sour], typical ingredients, vegetarian, Google search phrase]
const list = [
  ['momo', 'Momo', 'Nepali', [3, 1, 3, 2], ['flour', 'minced meat', 'onion', 'ginger', 'garlic', 'tomato chutney'], false, 'momo restaurant'],
  ['dal-bhat', 'Dal bhat', 'Nepali', [2, 1, 3, 1], ['rice', 'lentils', 'seasonal vegetables', 'pickle', 'ghee'], true, 'dal bhat thakali restaurant'],
  ['thukpa', 'Thukpa', 'Tibetan', [3, 1, 3, 1], ['noodles', 'broth', 'vegetables', 'meat', 'ginger', 'chilli'], false, 'thukpa restaurant'],
  ['chatamari', 'Chatamari', 'Newari', [2, 1, 3, 0], ['rice flour', 'minced meat', 'egg', 'onion', 'coriander'], false, 'chatamari newari restaurant'],
  ['sel-roti', 'Sel roti', 'Nepali', [0, 4, 0, 0], ['rice flour', 'sugar', 'ghee', 'milk', 'cardamom'], true, 'sel roti'],
  ['sekuwa', 'Sekuwa', 'Nepali', [4, 0, 4, 1], ['meat', 'garlic', 'ginger', 'cumin', 'chilli'], false, 'sekuwa restaurant'],
  ['juju-dhau', 'Juju dhau', 'Newari', [0, 4, 0, 2], ['buffalo milk', 'sugar', 'yoghurt culture', 'cardamom'], true, 'juju dhau king curd'],
  ['butter-chicken', 'Butter chicken', 'Indian', [2, 3, 3, 1], ['chicken', 'tomato', 'butter', 'cream', 'garam masala'], false, 'butter chicken indian restaurant'],
  ['chicken-biryani', 'Chicken biryani', 'Indian', [4, 1, 3, 1], ['basmati rice', 'chicken', 'yoghurt', 'fried onion', 'saffron', 'spices'], false, 'biryani restaurant'],
  ['masala-dosa', 'Masala dosa', 'Indian', [3, 0, 3, 2], ['rice', 'lentils', 'potato', 'onion', 'mustard seeds', 'curry leaves'], true, 'masala dosa restaurant'],
  ['samosa', 'Samosa', 'Indian', [3, 1, 3, 1], ['flour', 'potato', 'peas', 'cumin', 'chilli'], true, 'samosa'],
  ['pani-puri', 'Pani puri', 'Indian', [4, 1, 3, 4], ['crisp puri', 'potato', 'chickpeas', 'tamarind', 'mint', 'chilli'], true, 'pani puri'],
  ['palak-paneer', 'Palak paneer', 'Indian', [2, 1, 3, 0], ['spinach', 'paneer', 'onion', 'garlic', 'cream'], true, 'palak paneer indian restaurant'],
  ['tandoori-chicken', 'Tandoori chicken', 'Indian', [4, 0, 3, 2], ['chicken', 'yoghurt', 'lemon', 'garlic', 'chilli', 'garam masala'], false, 'tandoori chicken restaurant'],
  ['gulab-jamun', 'Gulab jamun', 'Indian', [0, 5, 0, 0], ['milk solids', 'flour', 'sugar syrup', 'cardamom', 'rose water'], true, 'gulab jamun sweets'],
  ['chow-mein', 'Chow mein', 'Chinese', [2, 1, 4, 1], ['noodles', 'chicken or prawns', 'cabbage', 'soy sauce', 'spring onion'], false, 'chow mein restaurant'],
  ['mapo-tofu', 'Mapo tofu', 'Chinese', [5, 0, 4, 0], ['tofu', 'minced pork', 'chilli bean paste', 'Sichuan pepper', 'garlic'], false, 'mapo tofu sichuan restaurant'],
  ['sweet-and-sour-pork', 'Sweet and sour pork', 'Chinese', [0, 4, 2, 4], ['pork', 'pepper', 'pineapple', 'vinegar', 'sugar', 'ketchup'], false, 'sweet and sour pork chinese restaurant'],
  ['hot-and-sour-soup', 'Hot and sour soup', 'Chinese', [3, 0, 3, 4], ['tofu', 'mushrooms', 'bamboo shoots', 'egg', 'vinegar', 'white pepper'], false, 'hot and sour soup chinese restaurant'],
  ['fried-rice', 'Fried rice', 'Chinese', [1, 1, 4, 0], ['rice', 'egg', 'ham', 'soy sauce', 'spring onion'], false, 'fried rice restaurant'],
  ['sushi', 'Sushi', 'Japanese', [1, 1, 3, 2], ['vinegared rice', 'raw fish', 'seaweed', 'soy sauce', 'wasabi'], false, 'sushi restaurant'],
  ['ramen', 'Ramen', 'Japanese', [1, 1, 5, 0], ['wheat noodles', 'broth', 'pork', 'egg', 'seaweed', 'spring onion'], false, 'ramen restaurant'],
  ['bibimbap', 'Bibimbap', 'Korean', [3, 2, 3, 1], ['rice', 'vegetables', 'beef', 'egg', 'chilli paste', 'sesame oil'], false, 'bibimbap korean restaurant'],
  ['kimchi-jjigae', 'Kimchi stew', 'Korean', [4, 0, 4, 3], ['kimchi', 'pork', 'tofu', 'spring onion', 'chilli flakes'], false, 'kimchi jjigae korean restaurant'],
  ['pad-thai', 'Pad thai', 'Thai', [2, 3, 3, 3], ['rice noodles', 'prawns', 'egg', 'tamarind', 'peanuts', 'fish sauce'], false, 'pad thai restaurant'],
  ['tom-yum', 'Tom yum', 'Thai', [4, 1, 3, 5], ['prawns', 'lemongrass', 'lime', 'mushrooms', 'chilli', 'fish sauce'], false, 'tom yum thai restaurant'],
  ['green-curry', 'Green curry', 'Thai', [4, 2, 3, 1], ['coconut milk', 'green curry paste', 'chicken', 'aubergine', 'Thai basil'], false, 'thai green curry restaurant'],
  ['som-tam', 'Papaya salad', 'Thai', [4, 2, 3, 4], ['green papaya', 'lime', 'chilli', 'peanuts', 'tomato', 'fish sauce'], false, 'papaya salad thai restaurant'],
  ['pho', 'Pho', 'Vietnamese', [1, 1, 3, 1], ['rice noodles', 'beef broth', 'beef', 'herbs', 'lime'], false, 'pho vietnamese restaurant'],
  ['margherita-pizza', 'Margherita pizza', 'Italian', [0, 1, 3, 1], ['pizza dough', 'tomato', 'mozzarella', 'basil', 'olive oil'], true, 'margherita pizza restaurant'],
  ['spaghetti-carbonara', 'Spaghetti carbonara', 'Italian', [1, 0, 4, 0], ['spaghetti', 'egg', 'cured pork', 'hard cheese', 'black pepper'], false, 'carbonara italian restaurant'],
  ['lasagne', 'Lasagne', 'Italian', [0, 1, 4, 1], ['pasta sheets', 'minced beef', 'tomato', 'white sauce', 'cheese'], false, 'lasagne italian restaurant'],
  ['tiramisu', 'Tiramisu', 'Italian', [0, 4, 0, 0], ['mascarpone', 'coffee', 'sponge fingers', 'egg', 'sugar', 'cocoa'], true, 'tiramisu cafe'],
  ['cheeseburger', 'Cheeseburger', 'American', [1, 1, 4, 1], ['bun', 'beef patty', 'cheese', 'lettuce', 'tomato', 'pickles'], false, 'burger restaurant'],
  ['french-fries', 'French fries', 'Belgian', [0, 0, 4, 0], ['potatoes', 'oil', 'salt'], true, 'french fries'],
  ['pancakes', 'Pancakes', 'American', [0, 5, 1, 0], ['flour', 'milk', 'egg', 'butter', 'maple syrup'], true, 'pancakes breakfast cafe'],
  ['cheesecake', 'Cheesecake', 'American', [0, 4, 1, 1], ['cream cheese', 'biscuits', 'sugar', 'egg', 'butter'], true, 'cheesecake cafe'],
  ['tacos', 'Tacos', 'Mexican', [3, 1, 3, 3], ['corn tortillas', 'meat', 'onion', 'coriander', 'lime', 'salsa'], false, 'tacos mexican restaurant'],
  ['falafel', 'Falafel', 'Middle Eastern', [1, 0, 3, 1], ['chickpeas', 'parsley', 'garlic', 'cumin', 'tahini'], true, 'falafel restaurant'],
  ['greek-salad', 'Greek salad', 'Greek', [0, 1, 3, 3], ['tomato', 'cucumber', 'olives', 'feta', 'red onion', 'olive oil'], true, 'greek salad restaurant'],
];

export const dishes = list.map(
  ([file, name, cuisine, [spicy, sweet, salty, sour], ingredients, vegetarian, searchPhrase]) => ({
    name,
    cuisine,
    // We found no free photo of juju dhau, so the app shows its taste shape instead.
    image: photoCredits[file] && `/dishes/${file}.jpg`,
    imageCredit: photoCredits[file],
    tastes: { spicy, sweet, salty, sour },
    ingredients,
    vegetarian,
    searchPhrase,
  }),
);
