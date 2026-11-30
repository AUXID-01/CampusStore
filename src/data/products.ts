export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'p1',
    categoryId: '1',
    name: 'Spiral Grid A4 Lecture Notebook',
    price: 149,
    quantity: '200 pages',
    image:
      'https://images.pexels.com/photos/12914430/pexels-photo-12914430.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 'p2',
    categoryId: '1',
    name: 'Smooth Black Gel Ink Pen Set',
    price: 99,
    quantity: 'Pack of 5',
    image:
      'https://images.pexels.com/photos/1509485/pexels-photo-1509485.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 'p3',
    categoryId: '1',
    name: 'Sticky Index Tabs & Highlighter Bundle',
    price: 119,
    quantity: 'Pack of 6',
    image:
      'https://images.pexels.com/photos/8004106/pexels-photo-8004106.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 'p4',
    categoryId: '1',
    name: 'Colored Revision Pencils & Sketch Pad',
    price: 179,
    quantity: '12 pencils + pad',
    image:
      'https://images.pexels.com/photos/15483356/pexels-photo-15483356.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 'p5',
    categoryId: '2',
    name: 'Dark Chocolate Oat Cookies',
    price: 65,
    quantity: 'Pack of 4',
    image:
      'https://images.pexels.com/photos/298485/pexels-photo-298485.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 'p6',
    categoryId: '2',
    name: 'Baked Butter Biscuits Study Tin',
    price: 120,
    quantity: '150 g',
    image:
      'https://images.pexels.com/photos/5985991/pexels-photo-5985991.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 'p7',
    categoryId: '3',
    name: 'Campus Over-Ear Noise-Isolating Study Headphones with Folding Travel Case',
    price: 1299,
    quantity: '1 unit',
    image:
      'https://images.pexels.com/photos/5926388/pexels-photo-5926388.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 'p8',
    categoryId: '3',
    name: 'Hardcover Weekly Exam Planner & Desk Pen Kit',
    price: 249,
    quantity: 'Set of 2',
    image:
      'https://images.pexels.com/photos/2409566/pexels-photo-2409566.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 'p9',
    categoryId: '4',
    name: 'Matte Steel Insulated Vacuum Flask',
    price: 499,
    quantity: '500 ml',
    image:
      'https://images.pexels.com/photos/3737800/pexels-photo-3737800.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 'p10',
    categoryId: '4',
    name: 'Wide-Mouth Campus Hydration Flask',
    price: 399,
    quantity: '750 ml',
    image:
      'https://images.pexels.com/photos/7507939/pexels-photo-7507939.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 'p11',
    categoryId: '5',
    name: 'Adjustable Swing-Arm Dorm Desk Lamp',
    price: 799,
    quantity: '1 lamp',
    image:
      'https://images.pexels.com/photos/4913538/pexels-photo-4913538.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
  {
    id: 'p12',
    categoryId: '5',
    name: 'Warm Bedside Nightstand Study Lamp',
    price: 649,
    quantity: '1 lamp',
    image:
      'https://images.pexels.com/photos/19240055/pexels-photo-19240055.jpeg?auto=compress&cs=tinysrgb&w=400',
  },
];
