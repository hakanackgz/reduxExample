import { ADDCART } from '../types/eccomerceTypes';

const initialState = {
  products: [
    {
      id:1,
      title:"Defacto Kız Bebek 2'li Takım Çiçekli Kısa Kollu Brode Elbise Külot E8361A525SM",
      desc:"Çiçekli desenleri ve zarif brode detayıyla süslenmiş kısa kollu elbise, minik prenseslere şıklık katarken, rahat külotu ile tam uyum sağlar.",
      amount:"413,71 TL",
      image:"https://cdn.dsmcdn.com/mnresize/400/-/ty1808/prod/QC_ENRICHMENT/20260108/13/818602f4-8a05-3535-9411-183f44739604/1_org_zoom.jpg"
    },
    {
      id:2,
      title:"Mini Ropa My First Ramadan Siyah Body Şapka Takımı İlk Ramazanım Temalı Bebek Takımı",
      desc:"",
      amount:"299,99 TL",
      image:"https://cdn.dsmcdn.com/mnresize/400/-/ty1809/prod/QC_PREP/20260112/13/5d257c91-b12f-3f37-b099-e4b4778f4ad5/1_org_zoom.jpg"
    }
  ],
  cart: [],
};

const eccomerceReducer = (state = initialState, action:any) => {
  switch (action.type) {
    case ADDCART:
      return {
        ...state,
        cart: [...state.cart, action.payload],
      };

    default:
      return {
        ...state,
      };
  }
};

export default eccomerceReducer;
