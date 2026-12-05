import React from "react";
import MainLayout from "../components/layout/MainLayout";
import {
  Home, About, OurProcess, Contact, Services, ServiceDetail, Privacy,
  Blog, BlogPost, OurWork, OurWorkPost,
} from "../pages";

export const publicRoutes = [
  {
    element: <MainLayout />,
    children: [
      { path: "/",               element: <Home /> },
      { path: "/about",          element: <About /> },
      { path: "/our-process",    element: <OurProcess /> },
      { path: "/contact-us",     element: <Contact /> },
      { path: "/services",       element: <Services /> },
      { path: "/services/:slug", element: <ServiceDetail /> },
      { path: "/privacy",        element: <Privacy /> },
      { path: "/blog",           element: <Blog /> },
      { path: "/blog/:slug",     element: <BlogPost /> },
      { path: "/our-work",       element: <OurWork /> },
      { path: "/our-work/:slug", element: <OurWorkPost /> },
    ],
  }
];
