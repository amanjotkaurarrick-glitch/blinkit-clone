import React from 'react'
import "./Colddrinks.css"
const Colddrinks = () => {
  return (
     <div className='juices'>
        <div className='juices-heading'>
            <h3>Cold Drinks & Juices</h3>
            <p>see all</p>
        </div>
         <div className='juices-products'>
            <div className='juices-card'>
                <img src="https://cdn.grofers.com/da/cms-assets/cms/product/rc-upload-1770356946958-572.jpg" alt="" />
                <p>8 mins</p>
                <h4>Diet Coke Diets & Lights </h4>
                <span>330ml</span>
                <div className='juices-price'>
                    <h5>₹50</h5>
                    <button>ADD</button>
                </div>
            </div>
            
                <div className='juices-card'>
                    <img src="https://cdn.grofers.com/da/cms-assets/cms/product/eca5d609-9622-4537-9f44-c857abd0b748.jpg" alt="" />
                    <p>8 mins</p>
                    <h4>Mother Dairy Probiotic <br/>Tadka Salted Buttermilk</h4>
                    <span>270ml</span>
                    <div className='juices-price'>
                        <h5>₹10</h5>
                        <button>ADD</button>
                    </div>
                </div>
    
                    <div className='juices-card'>
                        <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=1080/da/cms-assets/cms/product/rc-upload-1781516301532-35.png?bg_token=color.background.quaternary" alt="" />
                        <p>8 mins</p>
                        <h4>Bisleri Packaged Water</h4>
                        <span>10 ltr</span>
                        <div className='juices-price'>
                            <h5>₹130</h5>
                            <button>ADD</button>
                        </div>
                    </div>
                    
                        <div className='juices-card'>
                            <img src="https://cdn.grofers.com/da/cms-assets/cms/product/eba99490-2838-4c1a-a1d1-45ee0d2f6158.jpg" alt="" />
                            <p>8 mins</p>
                            <h4>Ice Cubes by Dras Ice</h4>
                            <span>1 kg</span>
                            <div className='juices-price'>
                                <h5>₹75</h5>
                                <button>ADD</button>
                            </div>
                        </div>
                <div className='juices-card'>
                    <img src="https://shop.amul.com/s/62fa94df8c13af2e242eba16/633e4e7c4dc488d88c0ba408/02-fop_amul-lactosefree-milk-tetrapack-250ml-480x480.png" alt="" />
                    <p>8 mins</p>
                    <h4>Amul Lactose Free Milk</h4>
                    <span>250 ml</span>
                    <div className='juices-price'>
                        <h5>₹26</h5>
                        <button>ADD</button>
                    </div>
                </div>
                    </div>
                </div>
            
  )
}

export default Colddrinks
