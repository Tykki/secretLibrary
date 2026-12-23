import { Outlet, useLocation } from "react-router";
import Header from "../header";
import Footer from "../footer";
import {stories} from '../testStories'
import type { Route } from "./+types/layout";

export async function loader() {
  return  {stories} 
}



export default function SiteLayout({loaderData}: Route.ComponentProps) {
  // console.log('Loader Data: ', JSON.stringify(loaderData))
  return (
      <>
        <Header />
        <Outlet />
        <Footer />
      </>
  );
}
