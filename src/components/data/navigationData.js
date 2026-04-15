//src/app/components/data/navigationData.js

export const navItems = [
  { id: "home", path: "/", label: "Home" },
  { id: "news", path: "/news", label: "News" },
  { id: "events", path: "/events", label: "Events" },
  { id: "chairman", path: "/chairman", label: "Chairman" },
  { id: "welfare", path: "/welfare", label: "Member Welfare" },
];

export const getNavItemById = (id) => 
  navItems.find((item) => item.id === id);

export const getAllPaths = () => 
  navItems.map((item) => item.path);