import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import styles from "./ErrorPage.module.css"; // Add CSS file for styling

export function Component(): JSX.Element {
    const { t } = useTranslation();
    const navigate = useNavigate();

    return (
        <div className={styles.container}>
            <Helmet>
                <title>{t("Error")}</title>
            </Helmet>
            <div className={styles.errorBox}>
                <h1 className={styles.errorTitle}>Error</h1>
                <p className={styles.errorMessage}>Access Denied. You do not have permission to view this page. Contact Admin!</p>
            </div>
        </div>
    );
}

Component.displayName = "ErrorPage";

export default Component;
