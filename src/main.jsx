import { createRoot } from "react-dom/client";
import { createBrowserRouter, Navigate, Outlet, RouterProvider, ScrollRestoration } from "react-router-dom";
import { AdminAuthProvider, useAdminAuth } from "@/lib/admin-auth";
import PageMetadata from "@/components/common/PageMetadata";
import NewsProvider from "@/components/news/NewsProvider";
import NewsLoading from "@/components/news/NewsLoading";
import NewsState from "@/components/news/NewsState";
import Home from "@/pages/Home";
import Article from "@/pages/Article";
import Category from "@/pages/Category";
import Archive from "@/pages/Archive";
import ArchiveCalendar from "@/pages/ArchiveCalendar";
import PhotoGallery from "@/pages/PhotoGallery";
import VideoGallery from "@/pages/VideoGallery";
import English from "@/pages/English";
import PrintEdition from "@/pages/PrintEdition";
import Info from "@/pages/Info";
import NotFound from "@/pages/NotFound";
import "@/styles/globals.css";
import "@/styles/news.css";

const adminPages = [
  ["dashboard", () => import("@/pages/admin/dashboard/page")],
  ["articles", () => import("@/pages/admin/articles/page")],
  ["articles/new", () => import("@/pages/admin/articles/new/page")],
  ["articles/pending", () => import("@/pages/admin/articles/pending/page")],
  ["articles/:slug/edit", () => import("@/pages/admin/articles/[slug]/edit/page")],
  ["categories", () => import("@/pages/admin/categories/page")],
  ["users", () => import("@/pages/admin/users/page")],
  ["editorial-board", () => import("@/pages/admin/editorial-board/page")],
  ["ads", () => import("@/pages/admin/ads/page")],
  ["facebook", () => import("@/pages/admin/facebook/page")],
  ["analytics", () => import("@/pages/admin/analytics/page")],
  ["analytics/articles", () => import("@/pages/admin/analytics/articles/page")],
  ["analytics/categories", () => import("@/pages/admin/analytics/categories/page")],
  ["analytics/referrers", () => import("@/pages/admin/analytics/referrers/page")],
  ["analytics/reporters", () => import("@/pages/admin/analytics/reporters/page")],
];

function RequireAdmin() {
  const { user, loading } = useAdminAuth();
  if (loading) return <NewsLoading />;
  return user ? <Outlet /> : <Navigate replace to="/admin/login" />;
}

function lazyPage(load) {
  return async () => ({ Component: (await load()).default });
}

const router = createBrowserRouter([
  {
    element: <><Outlet /><ScrollRestoration /></>,
    hydrateFallbackElement: <NewsLoading />,
    errorElement: <main className="mx-auto max-w-3xl px-4"><NewsState error /></main>,
    children: [
      {
        path: "admin",
        element: (
          <AdminAuthProvider>
            <PageMetadata title="TPB News Admin" robots="noindex" />
            <Outlet />
          </AdminAuthProvider>
        ),
        children: [
          { index: true, element: <Navigate replace to="/admin/dashboard" /> },
          { path: "login", lazy: lazyPage(() => import("@/pages/admin/login/page")) },
          { path: "signup", lazy: lazyPage(() => import("@/pages/admin/signup/page")) },
          { path: "verify-otp", lazy: lazyPage(() => import("@/pages/admin/verify-otp/page")) },
          {
            Component: RequireAdmin,
            children: adminPages.map(([path, load]) => ({ path, lazy: lazyPage(load) })),
          },
        ],
      },
      {
        element: <NewsProvider><Outlet /></NewsProvider>,
        children: [
          { index: true, Component: Home },
          { path: "news/:id", Component: Article },
          { path: "article/:id", Component: Article },
          { path: "category/:slug", Component: Category },
          { path: "archive", Component: Archive },
          { path: "search", Component: Archive },
          { path: "newstoday", element: <Archive todayOnly /> },
          { path: "archive-calendar", Component: ArchiveCalendar },
          { path: "photostory", Component: PhotoGallery },
          { path: "tube", Component: VideoGallery },
          { path: "videos", Component: VideoGallery },
          { path: "en", Component: English },
          { path: "print", Component: PrintEdition },
          { path: ":section", Component: Info },
          { path: "*", Component: NotFound },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(<RouterProvider router={router} />);
