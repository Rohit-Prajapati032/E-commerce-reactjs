import React, { useEffect } from 'react'
import Carousel from '../components/Carosal'
import { getProducts } from '../../products/services/product-service'
import Products from '../../products/components/Products'

const HomePage = () => {
useEffect(() => {
  const fetchProducts = async () => {
    const result  = await getProducts();
    // console.log(result);
  }
  fetchProducts();
}, []);

    const slides = [
  { image: "https://img.pikbest.com/origin/10/01/82/867pIkbEsTAIq.png!w700wp", alt: "Slide 1" },
  { image: "https://static.vecteezy.com/system/resources/previews/004/707/502/non_2x/online-shopping-on-phone-buy-sell-business-digital-web-banner-application-money-advertising-payment-ecommerce-illustration-search-vector.jpg", alt: "Slide 2" },
  { image: "https://www.shutterstock.com/image-vector/shopping-online-concept-website-mobile-260nw-1707040123.jpg", alt: "Slide 3" },
];
  return (
   <>
    <main>
      <Carousel slides={slides} autoPlay={true} autoPlayTime={4000} />

        {/* Other homepage content can go here */}

        <section>
          <Products />

        </section>
    </main>
    {/* <Footer /> */}
   </>
  )
}

export default HomePage