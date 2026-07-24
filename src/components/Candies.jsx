import React from 'react'
import "./Candies.css"
const Candies = () => {
  return (
    <div className='candies'>
        <div className='candies-heading'>
            <h3>Candies & Gums</h3>
            <p>see all</p>
        </div>
      <div className='candies-products'>
        <div className='candies-card'>
            <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=1080/da/cms-assets/cms/product/rc-upload-1770962690276-73.png?bg_token=color.background.quaternary" alt="" />
             <p>8 mins</p>
                <h4>Parle Melody Bigger<br/> Chocolaty Toffee </h4>
                <span>138 g</span>
                <div className='candies-price'>
                    <h5>₹50</h5>
                    <button>ADD</button>
                </div>
        </div>
        <div className='candies-card'>
            <img src="https://cdn.grofers.com/da/cms-assets/cms/product/rc-upload-1775188419700-154.jpg" alt="" />
            <p>8 mins</p>
            <h4>Orbit Mixed Fruit<br/> Flavour Chewing Gum (Sugar Free)</h4>
            <span>19.8 g</span>
            <div className='candies-price'>
                <h5>₹50</h5>
                <button>ADD</button>
            </div>
        </div>
        <div className='candies-card'>
            <img src="https://cdn.grofers.com/da/cms-assets/cms/product/dba9adfc-db77-4844-be49-345ee5331000.jpg" alt="" />
            <p>8 mins</p>
            <h4>Pulse Kachcha Aam / <br/> Mango Candy</h4>
            <span>202.5 g</span>
            <div className='candies-price'>
                <h5>₹56</h5>
                <button>ADD</button>
            </div>
        </div>
        <div className='candies-card'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSubDZrGMUGeUK7jhUHAp_5NoJPboZAeztnM6UfeJil_g&s" alt="" />
            <p>8 mins</p>
            <h4>Chupa Chups Sour Bites<br/> Mixed Fruit Sour Candy</h4>
            <span>61.6 g</span>
            <div className='candies-price'>
                <h5>₹35</h5>
                <button>ADD</button>
            </div>
        </div>
        <div className='candies-card'>
            <img src="https://cdn.grofers.com/da/cms-assets/cms/product/b514bc8f-91ad-43d0-8eef-68aca089cf10.jpg" alt="" />
            <p>8mins</p>
            <h4>Cadbury Choclairs Gold<br/> Eclair</h4>
            <span>140 g</span>
            <div className='candies-price'>
                <h5>₹50</h5>
                <button>ADD</button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Candies
