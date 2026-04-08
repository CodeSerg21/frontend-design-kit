// DockersFooter
// Source: https://www.dockers.com/
// Category: footers
// Style: Minimal single-line copyright bar, light gray background
// Tailwind-native — copy-paste ready

export function DockersFooter() {
  return (
    <footer className="bg-[#f4f4f4] py-4 px-6 text-center text-sm text-gray-600">
      &copy; {new Date().getFullYear()} Levi Strauss &amp; Co
    </footer>
  )
}