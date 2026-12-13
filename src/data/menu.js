export const categories = ['Breakfast', 'Starters', 'Main Course', 'Pizza & Pasta', 'Desserts', 'Coffee & Beverages']

const item = (category, name, description, price, veg, image, bestseller = false) =>
  ({ category, name, description, price, veg, image, bestseller })

const [B, S, M, P, D, C] = categories

export const menu = [
  item(B, 'Sunrise Waffle Board', 'Crisp waffles with eggs, seasonal fruit and fresh orange juice.', 420, false, '1504754524776-8f4f37790ca0', true),
  item(B, 'Blueberry French Toast', 'Thick-cut brioche, blueberries and a light dusting of sugar.', 340, true, '1484723091739-30a097e8f929'),
  item(B, 'Fried Egg Tartine', 'Sourdough, blistered tomato and a soft-yolk fried egg.', 310, false, '1533089860892-a7c6f0a88666'),
  item(B, 'Orchard Oat Bowls', 'Slow-cooked oats with fresh fruit and honey.', 280, true, '1497888329096-51c27beff665'),

  item(S, 'Tomato Basil Bruschetta', 'Charred bread, ripe tomatoes, garlic and garden herbs.', 290, true, '1761315412730-a6f67208b78d', true),
  item(S, 'Garden Toasts', 'Three toasts topped with sprouts and edible flowers.', 320, true, '1774806266956-dda4457a9b91'),
  item(S, 'Buttermilk Fried Chicken', 'Crackling crust, chilli honey and house pickles.', 380, false, '1548340748-6d2b7d7da280'),
  item(S, 'Farmhouse Salad', 'Crisp vegetables and leaves in a lemon dressing.', 260, true, '1541014741259-de529411b96a'),

  item(M, 'Pan-Seared Salmon', 'Crisp-skinned salmon with a bright salsa.', 780, false, '1467003909585-2f8a72700288', true),
  item(M, 'Fire-Grilled Meats', 'Charred cuts with roasted potatoes and salad.', 690, false, '1761315414500-a72142016572'),
  item(M, 'Paneer Tikka', 'Tandoor-charred paneer with mint and pickled onion.', 460, true, '1757715376287-90f24dac4593', true),
  item(M, 'Charred Octopus', 'Tender grilled octopus with fresh herbs.', 850, false, '1764397514690-e175292f252e'),

  item(P, 'Wood-Fired Margherita', 'Slow-proved dough, tomato, mozzarella and basil.', 450, true, '1568135012847-ce2c8d92a2a7', true),
  item(P, 'Trattoria Table', 'A bowl of pasta and a whole pizza, made for sharing.', 820, false, '1707870678076-40ba56a65ece'),
  item(P, 'Spaghetti Primavera', 'Spaghetti with green and red market vegetables.', 420, true, '1593253787226-567eda4ad32d'),
  item(P, 'Smoked Bacon Spaghetti', 'Silky egg sauce, crisp bacon and black pepper.', 480, false, '1633337474564-1d9478ca4e2e'),

  item(D, 'Black Forest Cake', 'Dark chocolate layers, cream and sour cherries.', 320, false, '1606890737304-57a1ca8a5b62', true),
  item(D, 'Molten Fudge Brownie', 'Eggless warm brownie under a pour of dark chocolate.', 290, true, '1606313564200-e75d5e30476c'),
  item(D, 'Berry Layer Slice', 'Soft sponge, cream and the day’s berries.', 310, false, '1761637604927-e3656dc81383'),
  item(D, 'Parisian Macarons', 'A box of six in the flavours of the week.', 360, false, '1558326567-98ae2405596b'),

  item(C, 'Saffron Hem Flat White', 'Our house blend with finely textured milk.', 220, true, '1509042239860-f550ce710b93', true),
  item(C, 'Iced Latte', 'Double espresso over cold milk and ice.', 240, true, '1461023058943-07fcbe16d735'),
  item(C, 'Heart Cappuccino', 'Espresso, deep foam and a little latte art.', 210, true, '1512568400610-62da28bc8a13'),
  item(C, 'Single-Origin Pour', 'Black coffee, brewed to order.', 190, true, '1514432324607-a09d9b4aefdd'),
]

export const specials = ['Pan-Seared Salmon', 'Paneer Tikka', 'Wood-Fired Margherita', 'Black Forest Cake']
  .map((name) => menu.find((dish) => dish.name === name))
