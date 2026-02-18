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
const PRODUCTS = [
  
  { id: 1, 
    name: "Gaming Mouse Wireless Bluetooth",
    image :'IMG_1883.jpg' , 
    category: "mouse",
    price :8.50 ,
   item : [{ label: "Gaming-Mouse" }]
    
   },
  { id: 2, name: "Ruiyi F61​ Wired Backlit Mechanical Keyboard",
    image:'Ruiyi F61.jpg', 
    category: "keyboard", 
    price : 12.00,
      item: ["Gaming-Keyboard", "មាន ២ ពណ៌"]
    // price:"ឆាប់ៗនេះ !!!" , 

   },
  
  { id: 4, 
    name: "Wireless Mouse Bluetooth Silent Charging",
    image:'Mouse-Office (1).jpg', 
    category: "mouse", 
     item : [{ label: "Office-Mouse" }],
    price: 2.50, 
   },
    { id: 5, 
    name: "AK680 Mechanical Keyboard Gaming",
    image :'AK680.jpg' , 
    category: "keyboard", 
    price : 16.00,
      item : [ "Gaming-Mouse" ,"មាន ២ ពណ៌"]
   },
  // { id: 6, name: "Ruiyi F61 Wired Backlit Mechanical Keyboard",
  //   image:'keyboard.jpg', 
  //   category: "keyboard", 
  //   price: 12.00, 
  //   // item : [{ label: "Large Mouse-Pad" }, { label: "Small Mouse-Pad" }]
  //  },
  {
    id : 7 ,
    name: "Retro Classic Clock",
    image:'clock.jpg',
    item : [{ label: "Display-Clock" }],
    price : 26,
  },
  { id: 8, 
    name: "Valkyrie Vk75 Customized Mechanical Keyboard ",
    image:'Valkary.jpg', 
    category: "keyboard", 
      price: 69.00, 
         item: ["Gaming-Keyboard", "មាន ២ ពណ៌"]
    // price: 17.00, 
   
   },
 { id: 9, 
    name: "Large Mouse-Pad Size (90 x 40 cm) ",
    image:'Mouse-Pad.jpg',  
      price: 8.50, 
         item: ["Large Mouse-Pad", "កម្រាស់ 4 mm " ]
    // price: 17.00, 
   
   },
   { id: 10, 
    name: "Small Mouse-Pad ",
    image:'MousePad Small.jpg',  
      price: 2.50, 
         item: ["Small Mouse-Pad" ]
    // price: 17.00, 
   
   },
    { id: 11, 
    name: "Keyboard Office Wireless Bluetooth",
    image:'Keyboard-office.jpg',  
      price: 2.50, 
      category: "keyboard",
         item: ["Office-Keyboard" ]
    // price: 17.00, 
   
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
        <Products products={PRODUCTS} selectedCategory={selectedCategory} />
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

