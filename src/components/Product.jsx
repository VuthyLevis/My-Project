import { useMemo } from "react";
import { filterProducts } from "@/lib/filterUtils";
import Card from "./card-standard-4.jsx";

const Product = ({ products = [], selectedCategory = "all" }) => {
  // Filter products when category changes
  const filteredProducts = useMemo(() => {
    return filterProducts(products, selectedCategory);
  }, [products, selectedCategory]);

  return (
    <>
      <div className="flex w-full   md:flex-row md:items-end justify-between mb-8  gap-4 border-b border-border pb-4 scroll-mt-28 px-4 md:px-0" style={{ fontFamily: "'Kantumruy Pro', sans-serif" }}>
        <h2 className="text-xl  lg:text-3xl  font-bold text-foreground flex items-center gap-3 ml-3 text-center">លទ្ធផលស្វែងរក</h2>
        <div className="flex items-center gap-4">
          <span className="text-sm font-bold text-muted-foreground text-center mr-3" style={{ fontFamily: "'Kantumruy Pro', sans-serif" }}>
            បង្ហាញ {filteredProducts.length} វត្ថុ
          </span>
        </div>
      </div>
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 pb-20 px-4 md:px-0">
  {filteredProducts.length > 0 ? (
    filteredProducts.map((product) => (
      <Card
        key={product.id}
        name={product.name}
        image={product.image}
        description={product.description}
        price={product.price}
        item={product.item}

      />
    ))
  ) : (
    <div className="col-span-full py-8 text-center">
      <p
        className="text-muted-foreground"
        style={{ fontFamily: "'Kantumruy Pro', sans-serif" }}
      >
        ឆាប់ៗនេះ
      </p>
    </div>
  )}
</div>

    </>
  );
};

export default Product;