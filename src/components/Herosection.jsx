import React from 'react'
import "./Herosection.css"
import {Link} from 'react-router-dom'
const Herosection = () => {
  return (
    <div className='hero'>
        <div className='hero-banner'>
       <Link to='/vegetable'>   <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=2700/layout-engine/2026-01/Frame-1437256605-2-2.jpg" alt="" /></Link>
        </div>
      <div className='offer-row'>
        <div className='offer-card'>
        <Link to='/health'>  <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2023-07/pharmacy-WEB.jpg" alt="" /></Link>
        </div>
        <div className='offer-card'>
         <Link to='/petcare'> <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2026-01/pet_crystal_WEB-1.png" alt="" /></Link>
        </div>
        <div className='offer-card'>
         <Link to='/babycare'> <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2026-01/baby_crystal_WEB-1.png" alt="" /></Link>
        </div>
      </div>
      <div className='categories'>
        <div className='category'>
          <img src="https://www.shutterstock.com/image-photo/bottle-milk-eggs-bread-on-260nw-1120225910.jpg" alt="" />
          <p>Dairy, Bread and Egg</p>
        </div>
        <div className='category'>
        <Link to='/vegetable'>  <img src="https://centerforfamilymedicine.com/wp-content/uploads/2020/06/Center-for-family-medicine-The-Health-Benefits-of-Eating-10-Servings-Of-Fruits-_-Veggies-Per-Day.jpg" alt="" /></Link>
        <p>Fruits and Vegetables</p>
        </div>
        <div className='category'>
          <img src="https://i-media.vyaparify.com/vcards/blogs/79136/soft-drinks.jpg" alt="" />
          <p>Cold drinks and Juices</p>
        </div>
        <div className='category'>
          <img src="https://platform.vox.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/13073991/snacksofourlives.0.0.1514259001.jpg?quality=90&strip=all&crop=0,2.072849269111,100,95.854301461778" alt="" />
          <p>Snacks and Munchies</p>
        </div>
        <div className='category'>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT5hMQ7gYSn1rhKSnKQ6VxRoGQV0vPAyceafmMuFEVRg&s=10" alt="" />
          <p>Breakfast and Instant food</p>
        </div>
        <div className='category'>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF6XSFAlRjmuA9TKgUpg8qXpixHg9aWdCwUDruJgjWBQ&s=10" alt="" />
          <p>Sweet Tooth</p>
        </div>
        <div className='category'>
          <img src="https://image-cdn.ubuy.com/biscuits-all-collections/400_400_100/66aa0e184dc59773dc631866.jpg" alt="" />
          <p>Bakery and Biscuits </p>
                 </div>
                 <div className='category'>
                  <img src="https://www.bayat.in/cdn/shop/collections/10.png?v=1769407259" alt="" />
                  <p>Tea, Coffee and Milk drinks</p>
                 </div>
                 <div className='category'>
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2gAh_zcek4GjBUxqRd32Gq_6wutO-zQNOwaJONPnkEg&s=10" alt="" />
                  <p>Atta, Rice and Dal</p>
                 </div>
                 <div className='category'>
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQaBbHmFe6RXBlbVfxBH2T0bPtXHDnJAMHYWMdYZUp6w&s=10" alt="" />
                  <p>Mouth Freshner</p>
                 </div>
                       </div>
    <div className='categories'>
      <div className='category'>
                          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkxFQ6Dj_63U6rNg_EM4UG5NBx0oXQTIFFciUAd6Lhpg&s=10" alt="" />
                          <p>Masala, Oil and More</p>
                        </div>
                        <div className='category'>
                          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI1qqP5fVwHNATOUUpIivYXu_E_eShuP--IIgLY0nmlg&s=10" alt="" />
                          <p>Sauces and Spreads</p>
                        </div>
                        <div className='category'>
                          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3XHOrsG4aQ-Edg7SNYxO5ASxjhPdTJLqrLME0y6itsA&s=10" alt="" />
                          <p>Chicken, Meat and Fish</p>
                        </div>
                        <div className='category'>
                          <img src="https://www.consciousfood.com/cdn/shop/files/what_s_new_limited_edition_website_tile_1800x_crop_center.jpg?v=1766393484" alt="" />
                          <p>Organic and Healthy Living</p>
                        </div>
                        <div className='category'>
                          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkOuA9j1RK63jP1LelP5HdTwFkhtJGeMxunD3_QXps4A&s=10" alt="" />
                          <p>Baby Care</p>
                        </div>
                        <div className='category'>
                          <img src="https://media.licdn.com/dms/image/v2/C5612AQFoSSK1rf8uHA/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1520060261696?e=2147483647&v=beta&t=yce2Zw-gBPgv-RrRZG8_2jYgzEIjT6Uw5fX6FV5npaM" alt="" />
                          <p>Pharma and Wellness</p>
                        </div>
                        <div className='category'>
                          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIdYKoExa9iBmgsJeYC8DMl64InYwB6kGZ5Zw8rwvarA&s=10" alt="" />
                          <p>Cleaning Essentials</p>
                        </div>
                        <div className='category'>
                          <img src="https://m.media-amazon.com/images/I/71E-XjqxqSL.jpg" alt="" />
                          <p>Home and Office</p>
                        </div>
                        <div className='category'>
                          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlYF9hhwgg_gP7re_KDRxXc88FeB5oPYaEK6k-N5OrHQ&s=10" alt="" />
                          <p>Personal Care</p>
                        </div>
                        <div className='category'>
                          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoeahYIYt9vdlmdJVBiIXe3cNjIy_f0Km4Y-grB5rNgw&s=10" alt="" />
                          <p>Pet Care</p>
                        </div>
                       </div>

    </div>
  )
}

export default Herosection
