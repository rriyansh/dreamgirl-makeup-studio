'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { MouseEvent } from 'react';

let fromStudio = false;

export function rememberServiceOrigin(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
      event.altKey || event.ctrlKey || event.shiftKey ||
      (event.currentTarget.target && event.currentTarget.target !== '_self')) return;

  fromStudio = window.location.pathname === '/';
}

export default function ServicesBackLink() {
  const router = useRouter();

  return (
    <Link
      href="/#services"
      onClick={(event) => {
        if (!fromStudio || event.defaultPrevented || event.button !== 0 ||
            event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;

        event.preventDefault();
        router.back();
      }}
    >
      <ArrowLeft size={18} aria-hidden="true" />Back to Dream Girl Studio
    </Link>
  );
}
