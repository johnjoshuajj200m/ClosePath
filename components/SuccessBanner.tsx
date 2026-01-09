'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

export function SuccessBanner() {
  const searchParams = useSearchParams();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (searchParams.get('success') === 'true') {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  if (!show) return null;

  return (
    <div className="mb-6 p-4 bg-accent/10 border border-accent/50 rounded-lg text-accent">
      <p className="font-medium">✓ Submission saved successfully!</p>
    </div>
  );
}

