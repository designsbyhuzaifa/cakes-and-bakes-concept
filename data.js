// Names, sizes and prices as shown on cakesandbakes.com on 22 December 2026.
const W = p => [['250 g', p[0]], ['Half kg', p[1]], ['1 kg', p[2]]], M = [473, 945, 1890];
export const ITEMS = [
  { id: 'chocolate-bliss', sec: 0, name: 'Chocolate Bliss', full: 'Chocolate Bliss Cake', text: 'Chocolate sponge under chocolate cream, with piped rosettes and cherries.', sizes: [['1 lb', 1200], ['2 lb', 2200]] },
  { id: 'lotus', sec: 0, name: 'Lotus', full: 'Lotus Cake', text: 'White cream, a caramel drip and a thick layer of biscuit crumb.', sizes: [['1 lb', 1800], ['2 lb', 2900]] },
  { id: 'red-velvet', sec: 0, name: 'Red Velvet', full: 'Red Velvet Cake', text: 'Light red sponge with cream cheese frosting and a red crumb edge.', sizes: [['Whole cake', 2400]] },
  { id: 'pineapple', sec: 0, name: 'Pineapple', full: 'Pineapple Cake', text: 'Fresh cream, soft sponge and pineapple all the way round.', sizes: [['1 lb', 1200], ['2 lb', 2000]] },
  { id: 'three-milk', sec: 0, name: 'Three Milk', full: 'Three Milk Cake', text: 'Sponge soaked in three kinds of milk, with a nutty side.', sizes: [['2 lb', 2400]] },
  { id: 'death-by-chocolate', sec: 0, name: 'Death by Chocolate', full: 'Death by Chocolate Cake', text: 'Chocolate cake, ganache and mousse, finished with dark curls.', sizes: [['2 lb', 2700]] },
  { id: 'laddu', sec: 1, name: 'Moti Choor Laddu', text: 'Tiny pearls of gram flour cooked in desi ghee, with melon seeds.', sizes: W(M) },
  { id: 'jaman', sec: 1, name: 'Brown Jaman', text: 'Milk solids and semolina, soaked in syrup with cardamom.', sizes: W(M) },
  { id: 'chum-chum', sec: 1, name: 'White Chum Chum', text: 'Spongy cottage cheese in sugar syrup, rolled in coconut.', sizes: W(M) },
  { id: 'barfi', sec: 1, name: 'Plain Barfi', text: 'Slow-cooked milk, sugar and ghee, cut into squares.', sizes: W(M) },
  { id: 'pistachio', sec: 1, name: 'Pistachio Delight', text: 'Soft green squares with a pistachio top.', sizes: W([598, 1195, 2390]) },
  { id: 'patties', sec: 2, name: 'Chicken Patties', text: 'Flaky pastry with a chicken filling. Best while it is hot.', sizes: [['Small', 100], ['Large', 170]] },
  { id: 'croissant', sec: 2, name: 'Chicken Croissant', text: 'Buttery croissant with shredded chicken tikka and vegetables.', sizes: [['Each', 250]] },
  { id: 'pizza', sec: 2, name: 'Bakery Pizza', full: 'Chicken Bakery Pizza', text: 'Chicken, peppers, olives and cheese on a soft bakery base.', sizes: [['Small', 375], ['Medium', 650], ['Large', 1100]] },
  { id: 'cheese-pie', sec: 2, name: 'Cheese Pie', text: 'A crisp pie with chicken, vegetables and melted cheese.', sizes: [['Each', 180]] },
  { id: 'roll', sec: 2, name: 'Chicken Roll', text: 'Masala chicken and vegetables in a soft, fresh roll.', sizes: [['Each', 120]] },
];
export const SECTIONS = ['Cakes', 'Mithai', 'Hot snacks'];
export const rs = n => 'Rs. ' + n.toLocaleString('en-US');
export const BRANCHES = {
  Lahore: ['Abdali Chowk', 'Adda Plot', 'Airline Society', 'Akbar Chowk', 'Ameer Chowk', 'Bahria Town, Sector A', 'Bahria Town, Sector C', 'Barkat Market', 'Bedian Road', 'Canal City', 'Cavalry Ground', 'Choburji', 'College Road', 'DHA, FF Block', 'DHA, H Block', 'DHA, M Block', 'DHA, Phase 6', 'DHA, XX Block', 'Faisal Town, Block A', 'Faisal Town, Block C', 'Garhi Shahu', 'Ichra', 'Iqbal Town, Hunza Block', 'Iqbal Town, Kashmir Block', 'Iqbal Town, Neelam Block', 'Iqbal Town, Sikandar Block', 'Islampura', 'Izmir Town', 'Johar Town, G1', 'Johar Town, G4', 'Johar Town, H3', 'Lahore Hotel', 'Liaqat Chowk, Sabzazar', 'Litton Road', 'Main Market, Gulberg', 'Mansoora', 'Marghzar', 'Model Town', 'Moon Market', 'Outfall Road', 'PASCO Society', 'Peco Road', 'Pholoon Wala Chowk, Saggian', 'PIA Society', 'Queens Road', 'Raja Market', 'Samanabad', 'Shad Bagh', 'Shadewal', 'Shadman', 'Shalimar Link Road', 'Sham Nagar', 'Singhpura', 'Swami Nagar', 'Taj Bagh', 'Taj Company', 'Tajpura', 'Thokar Niaz Baig', 'Valencia Town', 'Wapda Town, E1', 'Wapda Town, Rehmat Chowk', 'Wassanpura', 'Zarrar Shaheed Road'],
  Rawalpindi: ['PWD Society', 'Bahria Phase 7'], Gujranwala: ['Civil Lines, GT Road'], Gujrat: ['Habib Colony'], Jhelum: ['Jhelum Cantt'], Kharian: ['Dinga Road'], Dina: ['GT Road'], Kasur: ['Shahbaz Khan Road'], Mirpur: ['Sector B-3', 'Main Kotli Road'],
};
