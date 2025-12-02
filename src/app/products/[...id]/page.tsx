import getRelatedProducts from "@/api/ProductCategoryAction/relatedProducts.action";
import SelectedProduct from "@/api/SelectedProduct.api";
import Details from "@/app/_components/Details/Details";
import SingleProduct from "@/app/_components/SingleProduct/SingleProduct";
import { ProductType } from "@/types/product.type";
import { redirect } from "next/navigation";


export default async function page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  let { id } = await params;
  if(id.length > 1){
     id=id[1];
     redirect(`/products/${id}`);
  }else{
    id=id[0];
  }
  const data = await SelectedProduct(id);
  if (!data) return <h1>No Products Here</h1>;
  const relatedProducts = await getRelatedProducts(data.category._id);
  return (
    <>
      <Details data={data} />
      <div className="container w-[90%] mx-auto my-12">
        <div className="flex flex-wrap">
          {relatedProducts.data.map((currentProduct: ProductType) => (
            <SingleProduct key={currentProduct.id} product={currentProduct} />
          ))}
        </div>
      </div>
    </>
  );
}
