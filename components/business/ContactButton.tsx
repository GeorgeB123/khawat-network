'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import { ContactModal } from './ContactModal';
import { Business } from '@/lib/types';

interface ContactButtonProps {
  business: Business;
}

export function ContactButton({ business }: ContactButtonProps): React.ReactElement {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Button onClick={() => setShowModal(true)} size="lg">
        Contact Business
      </Button>

      {showModal && (
        <ContactModal business={business} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
