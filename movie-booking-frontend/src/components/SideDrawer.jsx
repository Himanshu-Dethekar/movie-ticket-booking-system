import { Drawer, Box, Typography, Button, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";

import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import SettingsIcon from '@mui/icons-material/Settings';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import PublicIcon from '@mui/icons-material/Public';
import LogoutIcon from '@mui/icons-material/Logout';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

export default function SideDrawer({ drawerOpen, setDrawerOpen }) {
  const { mode } = useContext(ThemeContext);
  const { user, logoutContext } = useContext(AuthContext);
  const navigate = useNavigate();

  const isDark = mode === 'dark';

  const handleClose = () => {
    setDrawerOpen(false);
  };

  const handleLogout = () => {
    logoutContext();
    handleClose();
    navigate("/");
  };

  const handleNavigation = (path) => {
    navigate(path);
    handleClose();
  };

  const menuItems = [
    { text: 'Notifications', icon: <NotificationsNoneIcon />, action: () => alert("Notifications feature coming soon!") },
    { text: 'My Bookings', icon: <ConfirmationNumberIcon />, action: () => handleNavigation('/my-bookings') },
    { text: 'Stream Library', icon: <LiveTvIcon />, action: null, placeholder: true },
    { text: 'Play Credit Card', icon: <CreditCardIcon />, action: null, placeholder: true },
    { text: 'Help & Support', icon: <HelpOutlineIcon />, action: () => alert("Help center coming soon!") },
    { text: 'Accounts & Settings', icon: <SettingsIcon />, action: () => alert("Settings coming soon!") },
    { text: 'Rewards', icon: <CardGiftcardIcon />, action: () => alert("Rewards coming soon!") },
    { text: 'BookAChange', icon: <PublicIcon />, action: () => alert("BookAChange coming soon!") },
  ];

  return (
    <Drawer
      anchor="right"
      open={drawerOpen}
      onClose={handleClose}
      PaperProps={{
        sx: {
          width: { xs: '80vw', sm: 360 },
          bgcolor: isDark ? '#111827' : '#ffffff',
          color: isDark ? '#f9fafb' : '#111827',
          borderLeft: isDark ? '1px solid rgba(255,255,255,0.05)' : 'none',
        }
      }}
    >
      {/* Header Section */}
      <Box sx={{ p: 3, pt: 4, bgcolor: isDark ? '#1f2937' : '#f3f4f6', borderBottom: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)' }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
          Hey{user ? `, ${user.first_name || user.username}` : '!'}
        </Typography>

        {user ? (
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <AccountCircleIcon sx={{ mr: 1, color: isDark ? '#9ca3af' : '#6b7280' }} />
            <Typography variant="body2" sx={{ color: isDark ? '#d1d5db' : '#4b5563' }}>
              {user.email || 'Welcome back to MovieDekho'}
            </Typography>
          </Box>
        ) : (
          <>
             <Box sx={{ 
                p: 2, 
                mt: 1,
                mb: 2,
                borderRadius: '8px', 
                bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'white',
                border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)',
                boxShadow: isDark ? 'none' : '0 2px 8px rgba(0,0,0,0.05)'
             }}>
                <Typography variant="body2" sx={{ color: isDark ? '#d1d5db' : '#4b5563' }}>
                  Unlock special offers & great benefits
                </Typography>
             </Box>
             <Button 
                variant="outlined" 
                onClick={() => handleNavigation('/login')}
                sx={{ 
                  color: '#f43f5e', 
                  borderColor: '#f43f5e',
                  fontWeight: 'bold',
                  textTransform: 'none',
                  '&:hover': {
                    borderColor: '#f43f5e',
                    bgcolor: 'rgba(244, 63, 94, 0.1)'
                  }
                }}
             >
                Login / Register
             </Button>
          </>
        )}
      </Box>

      {/* Menu List */}
      <List sx={{ px: 1, py: 2 }}>
        {menuItems.map((item, index) => (
          <ListItem key={index} disablePadding>
            <ListItemButton 
              disabled={item.placeholder}
              onClick={item.action}
              sx={{ 
                borderRadius: '8px', 
                mb: 0.5,
                '&:hover': {
                  bgcolor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)'
                }
              }}
            >
              <ListItemIcon sx={{ color: isDark ? '#9ca3af' : '#6b7280', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text} 
                primaryTypographyProps={{ 
                  fontWeight: 500,
                  color: isDark ? '#e5e7eb' : '#374151'
                }} 
              />
            </ListItemButton>
          </ListItem>
        ))}
        
        {user && (
           <>
             <Divider sx={{ my: 1, borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' }} />
             <ListItem disablePadding>
               <ListItemButton 
                 onClick={handleLogout}
                 sx={{ 
                   borderRadius: '8px',
                   color: '#f43f5e',
                   '&:hover': {
                     bgcolor: 'rgba(244, 63, 94, 0.1)'
                   }
                 }}
               >
                 <ListItemIcon sx={{ color: '#f43f5e', minWidth: 40 }}>
                   <LogoutIcon />
                 </ListItemIcon>
                 <ListItemText 
                   primary="Logout" 
                   primaryTypographyProps={{ fontWeight: 'bold' }} 
                 />
               </ListItemButton>
             </ListItem>
           </>
        )}
      </List>
    </Drawer>
  );
}
