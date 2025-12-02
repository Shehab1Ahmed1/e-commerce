
import getAllCategories from '@/api/AllCategories.api'
import CategorySwipper from '../CategorySwipper/CategorySwipper'
export default async function CategorySlider() {

    const data = await getAllCategories()

  return (
    <>
        <div className="container w-[90%] mx-auto">
            <h2 className=" text-[18px] my-2 text-slate-500 font-semibold">Shop Popular Categories</h2>
            <CategorySwipper data={data}/>
        </div>

    </>
  )
}
