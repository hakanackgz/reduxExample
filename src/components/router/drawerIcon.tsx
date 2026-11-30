import React from 'react';
import { DRAWERROUTES } from '../../utils/routes';
import { Edit, AddSquare, Setting2,MessageQuestion } from 'iconsax-react-nativejs';
import APPCOLORS from '../../theme/colors';


const DrawerIcon: React.FC<Props> = ({ name }) => {
  switch (name) {
    case DRAWERROUTES.NOTES:
      return <Edit size="25" color={APPCOLORS.BLACK} />;
    case DRAWERROUTES.CREATENEW:
      return <AddSquare size="25" color={APPCOLORS.BLACK} />;
        case DRAWERROUTES.SETTINGS:
      return <Setting2 size="25" color={APPCOLORS.BLACK} />;
        case DRAWERROUTES.HELP:
      return <MessageQuestion size="25" color={APPCOLORS.BLACK} />;
  }
  
};


export default DrawerIcon;
