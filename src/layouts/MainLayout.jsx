function MainLayout({ children }) {
  return (
    <main
      className="
        bg-[var(--bg-primary)]
        text-[var(--text)]
        min-h-screen
        overflow-x-hidden
      "
    >
      {children}
    </main>
  );
}

export default MainLayout;