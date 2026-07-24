import React from 'react'
import "./Snacks.css"
const Snacks = () => {
  return (
    <div className='snack'>
        <div className='snack-heading'>
            <h3>Snacks & Munchies</h3>
            <p>See all</p>
        </div>
      <div className='snack-products'>
        <div className='snack-cards'>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdDS0330XnFUD0RUPA7NwTuzOdIq4JfDkR9Zqc729qUw&s" alt="" />
            <p>8 mins</p>
            <h4>Red Rock Deli Baked <br/> Chips (Risotto) </h4>
            <span>53g</span>
            <div className='snack-price'>
                <h5>₹51</h5>
                <button>ADD</button>
            </div>
        </div>
        <div className='snack-cards'>
            <img src="https://www.bbassets.com/media/uploads/p/l/40309026_1-beanly-choco-hazelnut-dibs-with-breadsticks.jpg" alt="" />
            <p>8 mins</p>
            <h4>Beanly Choco Hazelnut<br/> Spread with Breadsticks</h4>
            <span>52 g</span>
            <div className='snack-price'>
                <h5>₹99</h5>
                <button>ADD</button>
            </div>
        </div>
        <div className='snack-cards'>
            <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/rc-upload-1782107179512-42.png" alt="" />
            <p>8 mins</p>
            <h4>Crax Truffle Fries (Black <br/>Truffle & Parmesan Cheese)</h4>
            <span>55 g</span>
            <div className='snack-price'>
                <h5>₹51</h5>
                <button>ADD</button>
            </div>
        </div>
        <div className='snack-cards'>
            <img src="https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/NI_CATALOG/IMAGES/CIW/2025/11/17/7912fa86-aeba-4919-987d-0f2e6eeb40b5_765437_1.png" alt="" />
            <p>8 mins</p>
            <h4>Lo Foods Gluten Free<br/> Millet Ragi Chips (No Palm Oil)</h4>
            <span>75 g</span>
            <div className='snack-price'>
                <h5>₹99</h5>
                <button>ADD</button>
            </div>
        </div>
        <div className='snack-cards'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0_R90TS2UQqpWBsMz86T3L3mYe4wGi7urxJcKLCz7ZQ&s" alt="" />
            <p>8 mins</p>
            <h4>
Red Rock Deli Kettle Chips (Basil Thai) No Palm Oil Snacks</h4>
<span>58g</span>
<div className='snack-price'>
    <h5>₹51</h5>
    <button>ADD</button>
</div>
        </div>
      </div>
    </div>
  )
}

export default Snacks
