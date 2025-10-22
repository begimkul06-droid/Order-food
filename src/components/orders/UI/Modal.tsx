import { createPortal } from 'react-dom';

interface ModalProps {
    children: React.ReactNode;
    onClose: () => void;
    isOpen: boolean;
}

function Backdrop({ onClose }: { onClose: () => void }) {
    return <div onClick={onClose} className="fixed inset-0 z-10 bg-black/30" />;
}

function ModalContent({ children }: { children: React.ReactNode }) {
    return (
        <div className="fixed inset-0 z-20 flex items-center justify-center pointer-events-none">
            <div className="bg-white rounded-xl p-6 shadow-lg pointer-events-auto">
                {children}
            </div>
        </div>
    );
}

export default function Modal({ onClose, children, isOpen }: ModalProps) {
    if (!isOpen) return null;

    return createPortal(
        <>
            <Backdrop onClose={onClose} />
            <ModalContent>{children}</ModalContent>
        </>,
        document.getElementById('modal') as HTMLElement
    );
}
