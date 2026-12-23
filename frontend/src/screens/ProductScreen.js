import { useParams } from "react-router-dom";
import products from "../products";
import Product from "../components/Product";

const ProductScreen = () => {
  const { id: productId } = useParams();

  const product = products.find((p) => p._id === productId);

  return (
    <>
      <Product product={product} />
    </>
  );
};

export default ProductScreen;
