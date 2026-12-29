import type { Product } from "../products";

type Props = { product: Product };

const AddToCartButton = ({ product }: Props) => {
  const handleClick = () => {
    console.log(product.name);
  };

  return <button onClick={handleClick}>Add to Cart</button>;
};

export default AddToCartButton;