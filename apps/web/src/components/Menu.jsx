
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Flame, Leaf, Pizza } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Menu = () => {
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    { id: 'All', icon: null },
    { id: 'Veg Momos', icon: Leaf },
    { id: 'Non-Veg Momos', icon: Flame },
    { id: 'Fried Momos', icon: Flame },
    { id: 'Tandoori Momos', icon: Flame },
    { id: 'Other Items', icon: Pizza }
  ];

  const menuItems = [
    {
      category: 'Veg Momos',
      name: 'Steamed Veg Momos',
      description: 'Soft steamed dumplings filled with fresh vegetables, cabbage, carrots, and secret spices.',
      price: '₹80',
      image: 'https://images.unsplash.com/photo-1681152669275-6b4ea3740d27',
      badge: 'Bestseller'
    },
    {
      category: 'Veg Momos',
      name: 'Paneer Tikka Momos',
      description: 'Delicious momos stuffed with marinated cottage cheese and aromatic Indian herbs.',
      price: '₹100',
      image: 'https://images.unsplash.com/photo-1695175856147-c15efd42afec',
    },
    {
      category: 'Non-Veg Momos',
      name: 'Classic Chicken Momos',
      description: 'Juicy minced chicken mixed with onions, garlic, and traditional spices.',
      price: '₹120',
      image: 'https://images.unsplash.com/photo-1613482084453-3ff54f314d3d',
      badge: 'Must Try'
    },
    {
      category: 'Non-Veg Momos',
      name: 'Mutton Keema Momos',
      description: 'Premium mutton keema momos with rich, robust flavors and a spicy kick.',
      price: '₹150',
      image: 'https://images.unsplash.com/photo-1681152669275-6b4ea3740d27',
    },
    {
      category: 'Fried Momos',
      name: 'Kurkure Veg Momos',
      description: 'Extra crispy, golden-fried vegetable momos coated in a crunchy spiced batter.',
      price: '₹110',
      image: 'https://images.unsplash.com/photo-1595079280936-188aad7fabef',
    },
    {
      category: 'Fried Momos',
      name: 'Pan-Fried Chicken Momos',
      description: 'Chicken momos pan-fried to perfection with a crispy bottom and soft top.',
      price: '₹140',
      image: 'https://images.unsplash.com/photo-1595079280936-188aad7fabef',
    },
    {
      category: 'Tandoori Momos',
      name: 'Afghani Tandoori Veg',
      description: 'Smoky tandoori-style vegetable momos marinated in rich yogurt and spices.',
      price: '₹130',
      image: 'https://images.unsplash.com/photo-1695175856147-c15efd42afec',
      badge: 'Chef Special'
    },
    {
      category: 'Tandoori Momos',
      name: 'Spicy Tandoori Chicken',
      description: 'Charcoal-grilled chicken momos tossed in fiery tandoori masala.',
      price: '₹160',
      image: 'https://images.unsplash.com/photo-1613482084453-3ff54f314d3d',
    },
    {
      category: 'Other Items',
      name: 'Farmhouse Pizza',
      description: 'Loaded with fresh veggies, mozzarella cheese, and our signature tangy tomato sauce.',
      price: '₹199',
      image: 'https://images.unsplash.com/photo-1547072001-869cdd73b989',
    },
    {
      category: 'Other Items',
      name: 'Grilled Cheese Sandwich',
      description: 'Triple-layered grilled sandwich packed with veggies, cheese, and green chutney.',
      price: '₹90',
      image: 'https://images.unsplash.com/photo-1656167684455-6080ce6b9762',
    },
    {
      category: 'Other Items',
      name: 'Peri Peri Fries',
      description: 'Crispy golden french fries generously dusted with spicy peri-peri seasoning.',
      price: '₹80',
      image: 'https://images.unsplash.com/photo-1595079280936-188aad7fabef',
    },
    {
      category: 'Other Items',
      name: 'Chicken Kathi Roll',
      description: 'Spicy chicken chunks wrapped in a flaky paratha with onions and mint sauce.',
      price: '₹130',
      image: 'https://images.unsplash.com/photo-1656167684455-6080ce6b9762',
    },
  ];

  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const handleAddToOrder = (itemName) => {
    toast({
      title: '🚧 Feature Coming Soon!',
      description: `"${itemName}" will be added to your order once the ordering system is implemented. Request this feature in your next prompt! 🚀`,
    });
  };

  return (
    <section id="menu" className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black text-black mb-4 tracking-tight">
            Explore Our Menu
          </h2>
          <div className="w-24 h-1 bg-black mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Handcrafted delicacies prepared fresh every day.</p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-6 py-3 font-bold text-sm uppercase tracking-wider transition-all duration-300 border ${
                  isSelected
                    ? 'bg-black text-white border-black'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-black hover:text-black'
                }`}
              >
                {Icon && <Icon size={16} className={isSelected ? 'text-white' : 'text-gray-500'} />}
                {cat.id}
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={`${item.category}-${item.name}`}
                className="bg-white border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full group"
              >
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden border-b border-gray-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-in-out"
                  />
                  
                  {/* Price Badge */}
                  <div className="absolute top-4 right-4 bg-white text-black border border-black px-4 py-1 font-bold text-sm shadow-sm">
                    {item.price}
                  </div>

                  {/* Optional Badge */}
                  {item.badge && (
                    <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 font-bold text-xs uppercase tracking-wider">
                      {item.badge}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-2">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{item.category}</span>
                  </div>
                  <h3 className="text-xl font-bold text-black mb-3">{item.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{item.description}</p>
                  
                  <button
                    onClick={() => handleAddToOrder(item.name)}
                    className="w-full bg-white hover:bg-black text-black hover:text-white border border-black font-bold py-3 flex items-center justify-center gap-2 transition-colors duration-300"
                  >
                    <Plus size={18} />
                    Add to Order
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;
