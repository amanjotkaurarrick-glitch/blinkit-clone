import React from 'react'
import "./Dairy.css"
const Dairy = () => {
  return (
    <div className='dairy'>
        <div className='dairy-heading'>
            <h3>Dairy, Bread & Eggs</h3>
            <p>see all</p>
        </div>
        <div className='dairy-products'>
            <div className='card'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSTrQey8ogeLpHJif06Nf3UnG2Cpn9bRBA0mLdyIjYtw&s=10" alt="" />
                <p>8 mins</p>
                <h4> Amul Gold Full Cream <br/> Milk</h4>
                <span>500ml</span>
                <div className='price'>
                    <h5>₹36</h5>
                    <button>ADD</button>
                </div>
            </div>
      
      
            <div className='card'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXDKhFNJPqiMRJvov_yNn44eeasU-pSro2-nC9kU37NA&s=10" alt="" />
                <p>8 mins</p>
                <h4>Amul Taaza Toned Milk</h4>
                <span>500ml</span>
                <div className='price'>
                    <h5>₹30</h5>
                    <button>ADD</button>
                </div>
             </div>

             <div className='card'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSotcC1P922P_TveJGg1Kdq7cpExxMC6Z28O8DiJGTu8A&s" alt="" />
                <p>11 mins</p>
                <h4>Amul Salted Butter</h4>
                <span>100g</span>
                <div className='price'>
                    <h5>₹63</h5>
                    <button>ADD</button>
                </div>
              </div>

              <div className='card'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtDHIMaISnJ_KDmhKbPSlR2yUzeJH0qFLgzHLxuQDA_w&s=10" alt="" />
                <p>8 mins</p>
                <h4>Harvest Gold Atta <br/> Whole Wheat Bread</h4>
                <span>450g</span>
                <div className='price'>
                    <h5>₹65</h5>
                    <button>ADD</button>
                </div>
              </div>
              <div className='card'>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR76KevLFzaC00ZWEzC-hKeGPEXF1FfWvAei0Sy9zARyw&s=10" alt="" />
                <p>8 mins</p>
                <h4>Mother Dairy Classic <br/> Pouch Curd</h4>
                <span>390g</span>
                <div className='price'>
                    <h5>₹35</h5>
                    <button>ADD</button>
                </div>
              </div>
              
               </div>
        </div>
      
    
  )
}

export default Dairy
