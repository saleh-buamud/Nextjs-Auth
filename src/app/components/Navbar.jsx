export default function Navbar() {
    const styles = {
        navbar: {
            backgroundColor: "#1E3A8A",
            padding: "1rem",
            color: "white",
        },
        container: {
            maxWidth: "1200px",
            margin: "0 auto",
        },
        title: {
            fontSize: "1.25rem", // text-lg
            fontWeight: "600",   // font-semibold
        },
    };

    return (
        <nav style={styles.navbar}>
            <div style={styles.container}>
                <h1 style={styles.title}>My Auth App</h1>
            </div>
        </nav>
    );
}
