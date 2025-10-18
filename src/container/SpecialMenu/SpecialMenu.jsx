import React from 'react' ;
import { images,data } from '../../constants';
import { SubHeading, Menuitems } from '../../components';
import './SpecialMenu.css' ;


const SpecialMenu = () => {
  return (
    <div className='app__specialmenu flex__center section__padding'>
        <div className="menu__title">
            <SubHeading title={'Menu That Fits Your Palatte'}/>
            <h1 className="headtext__cormorant">Today's Special</h1>
        </div>

        <div className="menu-content">
            <div className="wine__menu">
                <div className="wine--heading">
                    <p className="app__specialMenu-menu_heading">Wine & Beer</p>
                    <div className="menu-items">
                        {data.wines.map((wine,index)=>(
                            <Menuitems key={wine.title + index} title={wine.title} price={wine.price} tags={wine.tags} /> 
                        ))}
                    </div>
                </div>
            </div>

            <div className="specialmenu-img">
                <img src={images.cocktails} alt="cocktail" />
            </div>

            <div className="wine__menu">
                <div className="wine--heading">
                    <p className="app__specialMenu-menu_heading">Cocktail</p>
                    <div className="menu-items">
                           {data.cocktails.map((cocktails, index) => (
                            <Menuitems key={cocktails.title + index} title={cocktails.title} price={cocktails.price} tags={cocktails.tags} />
                        ))}
                    </div>
                </div>
            </div>
        </div>

        <div style={{ marginTop: '15px' }}>
           <button type="button" className="custom__button">View More</button>
         </div>
        
     </div>
    
  );
}

export default SpecialMenu ;
