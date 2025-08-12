import { useSelector } from "react-redux"
import type { RootState } from "../../lib"
import ProductView from "../../components/product-view/ProductView"
import BreadCrumbs from "../../components/bread-crumbs/BreadCrumbs"

const Wishlist = () => {
  const wishlist = useSelector((state:RootState)=> state.laylo.data)
  
  return (
    <>
    <BreadCrumbs/>
    <div className="pl-21">
      <ProductView data={wishlist} title="Wishlist page"/>
    </div>
    </>
  )
}

export default Wishlist