import HomeIcon from '@mui/icons-material/Home';
import ExploreIcon from '@mui/icons-material/Explore';
import MessageIcon from '@mui/icons-material/Message';
import ControlPointIcon from '@mui/icons-material/ControlPoint';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ListAltIcon from '@mui/icons-material/ListAlt';
import GroupIcon from '@mui/icons-material/Group';

export const navigationMenu = [
    { name: "Home", path: "/", icon: <HomeIcon /> },
    { name: "Reels", path: "/reels", icon: <ExploreIcon /> },
    { name: "Messages", path: "/messages", icon: <MessageIcon /> },
    { name: "Create Reels", path: "/create-reels", icon: <ControlPointIcon /> },
    { name: "Notifications", path: "/", icon: <NotificationsIcon /> },
    { name: "Profile", path: "/profile", icon: <AccountCircleIcon /> },
    { name: "Lists", path: "/", icon: <ListAltIcon /> },
    { name: "Communities", path: "/", icon: <GroupIcon /> }
];