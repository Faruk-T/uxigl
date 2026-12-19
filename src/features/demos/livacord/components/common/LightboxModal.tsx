import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '../../../../../components/primitives';

interface LightboxModalProps {
  isOpen: boolean;
  title: string;
  imageSrc: string;
  onClose: () => void;
}

export function LightboxModal({ isOpen, title, imageSrc, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="lightbox-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
        <div className="lightbox-bar">
          <strong style={{ fontSize: 14 }}>{title}</strong>
          <Button variant="glass" size="sm" pill iconOnly onClick={onClose} aria-label="Close">
            <X size={16} />
          </Button>
        </div>
        <img src={imageSrc} alt={title} style={{ width: '100%' }} />
      </div>
    </div>
  );
}
