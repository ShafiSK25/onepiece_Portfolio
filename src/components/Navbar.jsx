export default function Navbar() {
  const links = [
    { href: '#voyage', label: 'The Voyage' },
    { href: '#about', label: 'The Captain' },
    { href: '#skills', label: 'Devil Fruits' },
    { href: '#projects', label: 'Bounty Board' },
    { href: '#education', label: 'Marina' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <nav className="navbar">
      <a href="#top" className="nav-brand">
        <img className="nav-logo" src="/videos/logo.webp" alt="" aria-hidden="true" />
        <span>Straw Hat Pirates</span>
      </a>
      <ul className="nav-links">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
