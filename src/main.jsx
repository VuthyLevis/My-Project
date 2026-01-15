import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Logo from '@/components/Logo.jsx'
// import Header from '@/components/Header.jsx';
// import Hero from '@/components/Hero.jsx';
import Marquee from '@/components/Marquee.jsx';
import Products from '@/components/Product.jsx';
import { Meteors } from '@/components/ui/meteors.jsx'
import CategoryCard from '@/components/card.jsx';
import Footer from '@/components/Footer.jsx';

// Sample products data - replace with your actual data source
const SAMPLE_PRODUCTS = [
  
  { id: 1, 
    name: "Gaming Mouse Wireless Bluetooth",
    image :'mouse.jpg' , 
    category: "mouse",
    //  price: 8.00,  
     item : [{ label: "មាន ៣ ពណ៌" }]
    
   },
  { id: 2, name: "Ruiyi F61​ Wired Backlit Mechanical Keyboard",
    image:'Ruiyi F61.jpg', 
    category: "keyboard", 
    // price:"ឆាប់ៗនេះ !!!" , 
   
   },
  
  { id: 4, 
    name: "Wireless Mouse Bluetooth Silent Charging",
    image:'Mouse-Office (1).jpg', 
    category: "mouse", 
    // price: 17.00, 
   },
    { id: 5, 
    name: "Ak680 Mechanical Keyboard Gaming",
    image :'AK680.jpg' , 
    category: "keyboard", 
    // price: 8.00, 
    
   },
  { id: 6, name: "Ruiyi F61 Wired Backlit Mechanical Keyboard",
    image:'keyboard.jpg', 
    category: "keyboard", 
    // price: 17.00, 
    item : [{ label: "Large Mouse-Pad" }, { label: "Small Mouse-Pad" }]
   },
  {
    id : 7 ,
    name: "Retro Classic Clock",
    image:'clock.jpg',

  },
  { id: 8, 
    name: "Valkyrie Vk75 Customized Mechanical Keyboard ",
    image:'Valkary.jpg', 
    category: "keyboard", 
    // price: 17.00, 
    item : [{ label: "Large Mouse-Pad" }, { label: "Small Mouse-Pad" }]
   },
 
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const handleFilterChange = (category) => {
    setSelectedCategory(category);
  };
  return (
    <div className="relative min-h-screen flex flex-col items-center  w-full   justify-center overflow-hidden">
      <Meteors number={30}>
        <Logo />
        <Marquee />
        <CategoryCard onFilterChange={handleFilterChange} selectedCategory={selectedCategory} />
        <Products products={SAMPLE_PRODUCTS} selectedCategory={selectedCategory} />
        <Footer />
      </Meteors>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

