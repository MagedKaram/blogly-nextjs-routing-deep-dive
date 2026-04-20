import Link from "next/link";
import React, { use } from "react";
import ActiveLink from "./ActiveLink";

const dummyLinks = [
  {
    href: "/",
    label: "Home",
  },
  {
    href: "/news",
    label: "News",
  },
  {
    href: "/archive",
    label: "Archive",
  }
];

function MainHeader() {


  return (
    <div className="navcontainer">
      <nav id="main-header">
        <div id="logo">
          <Link href="/">blogly</Link>
        </div>

        <ul>
          {dummyLinks.map((link) => (
            <ActiveLink key={link.href} link={link} />
          ))}
        </ul>
      </nav>
    </div>
  );
}

export default MainHeader;
