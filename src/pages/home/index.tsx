import { useEffect, useState } from "react"
import type { IProduct } from "../../types"
import { api } from "../../api"
import ProductView from "../../components/product-view/ProductView"
// import Header from "../../components/header/Header"


const Home = () => {
  const [data,setData] = useState<null | IProduct[]>(null)
  useEffect(()=>{
    api
      .get("products")
      .then((res) => setData(res.data?.products))
  }, [])

  return (
    <div style={{paddingLeft:90}}>
      {/* <Header/> */}
      <ProductView title="All products" data={data}/>
    </div>
  )
}

export default Home