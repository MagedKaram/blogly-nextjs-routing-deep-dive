"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation'
import React from 'react'

export default function ActiveLink({ link }) {
    const path = usePathname();
    const isActive = link.href === "/" ? path === "/" : path.startsWith(link.href);
    return (
        <li >
            <Link href={link.href} className={isActive ? "active" : ""}>{link.label}</Link >
        </li>
    )
}
