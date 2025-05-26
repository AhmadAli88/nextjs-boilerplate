import { 
  FiHome,
  FiUser,
  FiFolder,
  FiUsers,
  FiFileText,
  FiSettings
} from "react-icons/fi";
import { 
  BsFolder,
  BsPerson,
  BsBarChart,
  BsPeople,
  BsGear,
  BsClipboardData
} from "react-icons/bs";
import { ROUTES } from "@/lib/config";

export const SidebarData = [
  {
    title: "Dashboard",
    icon: <FiHome />,
    path: ROUTES.DASHBOARD,
    pathList: [ROUTES.DASHBOARD, ROUTES.USER_DASHBOARD, ROUTES.ADMIN_DASHBOARD, ROUTES.MANAGER_DASHBOARD],
  },
  {
    title: "Profile",
    icon: <FiUser />,
    path: ROUTES.PROFILE,
    pathList: [ROUTES.PROFILE],
  },
  {
    title: "Projects",
    icon: <FiFolder />,
    path: ROUTES.PROJECTS,
    pathList: [ROUTES.PROJECTS],
    subNav: [
      {
        title: "All Projects",
        path: "/projects/all",
        pathList: ["/projects/all"],
        icon: <BsFolder />,
      },
      {
        title: "My Projects",
        path: "/projects/my",
        pathList: ["/projects/my"],
        icon: <BsPerson />,
      },
    ],
  },
  {
    title: "Analytics",
    icon: <BsPerson />,
    path: ROUTES.ANALYTICS,
    pathList: [ROUTES.ANALYTICS],
    subNav: [
      {
        title: "Overview",
        path: "/analytics/overview",
        pathList: ["/analytics/overview"],
        icon: <BsBarChart />,
      },
      {
        title: "Reports",
        path: "/analytics/reports",
        pathList: ["/analytics/reports"],
        icon: <BsClipboardData />,
      },
    ],
  },
  {
    title: "Team",
    icon: <FiUsers />,
    path: ROUTES.TEAM,
    pathList: [ROUTES.TEAM],
    subNav: [
      {
        title: "Members",
        path: "/team/members",
        pathList: ["/team/members"],
        icon: <BsPeople />,
      },
      {
        title: "Roles",
        path: "/team/roles",
        pathList: ["/team/roles"],
        icon: <BsGear />,
      },
    ],
  },
  {
    title: "Documents",
    icon: <FiFileText />,
    path: ROUTES.DOCUMENTS,
    pathList: [ROUTES.DOCUMENTS],
  },
  {
    title: "Settings",
    icon: <FiSettings />,
    subNav: [
      {
        title: "General",
        path: "/settings/general",
        pathList: ["/settings/general"],
        icon: <BsGear />,
      },
      {
        title: "Security",
        path: "/settings/security",
        pathList: ["/settings/security"],
        icon: <BsGear />,
      },
      {
        title: "Notifications",
        path: "/settings/notifications",
        pathList: ["/settings/notifications"],
        icon: <BsGear />,
      },
    ],
  },
];