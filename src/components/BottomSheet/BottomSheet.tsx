import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import styles from './BottomSheet.module.css';

interface BottomSheetProps {
    title: string;
    trigger: ReactNode;
    triggerClassName?: string;
    closeLabel?: string;
    closeOnMedia?: string;
    children: ReactNode;
}

export function BottomSheet({
    title,
    trigger,
    triggerClassName,
    closeLabel = 'Закрыть',
    closeOnMedia,
    children,
}: BottomSheetProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const titleId = useId();
    const dialogId = useId();

    useEffect(() => {
        if (!isOpen || !closeOnMedia) return;
        const media = window.matchMedia(closeOnMedia);
        const closeIfMatched = () => {
            if (media.matches) dialogRef.current?.close();
        };
        closeIfMatched();
        media.addEventListener('change', closeIfMatched);
        return () => media.removeEventListener('change', closeIfMatched);
    }, [isOpen, closeOnMedia]);

    useEffect(() => {
        if (!isOpen) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen]);

    return (
        <>
            <button
                type="button"
                className={triggerClassName}
                aria-haspopup="dialog"
                aria-expanded={isOpen}
                aria-controls={dialogId}
                onClick={() => {
                    dialogRef.current?.showModal();
                    setIsOpen(true);
                }}
            >
                {trigger}
            </button>
            <dialog
                ref={dialogRef}
                id={dialogId}
                className={styles['bottom-sheet']}
                aria-labelledby={titleId}
                onClose={() => setIsOpen(false)}
                onClick={(event) => {
                    if (event.target !== event.currentTarget) return;
                    const bounds = event.currentTarget.getBoundingClientRect();
                    if (
                        event.clientX < bounds.left ||
                        event.clientX > bounds.right ||
                        event.clientY < bounds.top ||
                        event.clientY > bounds.bottom
                    )
                        dialogRef.current?.close();
                }}
            >
                <div className={styles['bottom-sheet__header']}>
                    <h2 id={titleId} className={styles['bottom-sheet__title']}>
                        {title}
                    </h2>
                    <button
                        type="button"
                        className={styles['bottom-sheet__close']}
                        aria-label={closeLabel}
                        onClick={() => dialogRef.current?.close()}
                        autoFocus
                    >
                        <span aria-hidden="true">×</span>
                    </button>
                </div>
                {isOpen && children}
            </dialog>
        </>
    );
}
