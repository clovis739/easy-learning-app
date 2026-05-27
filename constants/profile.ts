export const profileUser = {
  name: 'John Doe',
  email: 'johndoe3@gmail.com',
  avatar: require('@/assets/images/slide2.png'),
  inviteCode: '4854WAF',
};

export const profileMenuItems = [
  { id: 'edit-profile', title: 'Edit Profile', icon: 'user-o', route: '/edit-profile' },
  { id: 'account-security', title: 'Account & Security', icon: 'shield', route: '/account-security' },
  { id: 'notifications', title: 'Notifications', icon: 'bell-o', route: '/notification-settings' },
  { id: 'language', title: 'Languages', icon: 'globe', value: 'English', route: '/app-language' },
  { id: 'contact-us', title: 'Contact Us', icon: 'headphones', route: '/contact-us' },
  { id: 'invite-friends', title: 'Invite Your friends', icon: 'gift', route: '/invite-friends' },
  { id: 'rate-us', title: 'Rate Us', icon: 'star-o', route: '/rate-us' },
  { id: 'settings', title: 'Settings', icon: 'gear', route: '/profile-settings' },
] as const;

export const contactOptions = [
  { id: 'customer-service', label: 'Customer Services', icon: 'headphones' },
  { id: 'website', label: 'Website', icon: 'globe' },
  { id: 'whatsapp', label: 'Whatsapp', icon: 'whatsapp' },
  { id: 'facebook', label: 'Facebook', icon: 'facebook' },
  { id: 'x', label: 'X', icon: 'twitter' },
  { id: 'instagram', label: 'Instagram', icon: 'instagram' },
  { id: 'linkedin', label: 'Linkedin', icon: 'linkedin' },
] as const;

export const helpOptions = ['FAQ', 'About Us', 'Privacy policies', 'Contact Us', 'Terms & Conditions'] as const;
