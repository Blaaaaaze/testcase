import styles from './Header.module.css';

export function Header() {
    return (
        <header className={styles['header']}>
            <div className={styles['header__inner']}>
                <a className={styles['header__brand']} href="#main-content">
                    Кабинет покупателя
                </a>
            </div>
        </header>
    );
}
